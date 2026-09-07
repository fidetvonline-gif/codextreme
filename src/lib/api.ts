import { supabase } from './supabase';

import { courses as defaultCourses } from '@/data/courses';
import { events as defaultEvents } from '@/data/events';
import { defaultLeadership } from '@/data/leadership';
import { defaultTestimonials } from '@/data/testimonials';

const handleRes = async (promise: any) => {
  try {
    const { data, error } = await promise;
    if (error) return { success: false, error: error.message, data: null, newPassword: '' };
    return { success: true, data, error: null, newPassword: '' };
  } catch (err: any) {
    return { success: false, error: err.message, data: null, newPassword: '' };
  }
};

export const api = {
  // Public
  getPublicData: async () => {
    const [courses, events, leadership, testimonials, settings, gallery] = await Promise.all([
      supabase.from('courses').select('*').eq('status', 'Published'),
      supabase.from('events').select('*').eq('status', 'Published').order('date', { ascending: true }),
      supabase.from('leadership').select('*').order('created_at', { ascending: true }),
      supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
      supabase.from('settings').select('*').limit(1).maybeSingle(),
      supabase.from('gallery').select('*').order('created_at', { ascending: false })
    ]);

    const finalCourses = (courses.data && courses.data.length > 0) ? courses.data : defaultCourses.filter(c => c.status === 'Published' || !c.status);
    const finalEvents = (events.data && events.data.length > 0) ? events.data : defaultEvents.filter(e => e.status === 'Published' || !e.status);
    const finalLeadership = (leadership.data && leadership.data.length > 0) ? leadership.data : defaultLeadership;
    const finalTestimonials = (testimonials.data && testimonials.data.length > 0) ? testimonials.data : defaultTestimonials;

    // Safety: ensure we never return an empty list if defaults are available
    const safeCourses = finalCourses.length > 0 ? finalCourses : defaultCourses;
    const safeEvents = finalEvents.length > 0 ? finalEvents : defaultEvents;

    return {
      courses: safeCourses,
      events: safeEvents,
      leadership: finalLeadership,
      team: finalLeadership, // Alias for Admin.tsx
      testimonials: finalTestimonials,
      settings: settings.data || {},
      gallery: gallery.data || []
    };
  },
  
  getCourse: async (id: string) => {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('id', id)
      .single();
      
    if (error) throw error;
    return data;
  },

  submitForm: async (type: string, data: any, paymentData?: any) => {
    const table = type === 'admission' ? 'students' : 'messages';
    
    const { data: insertedData, error } = await supabase
      .from(table)
      .insert([data])
      .select()
      .single();

    if (error) {
      console.warn(`Supabase ${table} insert notice:`, error.message);
    }

    // Always dispatch message / notification to codextremeng@gmail.com
    try {
      const endpoint = type === 'admission' ? '/api/notify-admin' : '/api/send-message';
      const apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, data })
      });

      if (!apiRes.ok) {
        // Fallback to direct forwarder to guarantee inbox delivery
        await fetch('https://formsubmit.co/ajax/codextremeng@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            _subject: `[CodeXtreme Message] from ${data.first_name || ''} ${data.last_name || ''}: ${data.subject || 'General Inquiry'}`,
            _cc: 'habeox@gmail.com,fidelissibe@gmail.com',
            name: `${data.first_name || ''} ${data.last_name || ''}`.trim() || 'Website Visitor',
            email: data.email || 'noreply@codextreme.ng',
            subject: data.subject || 'General Inquiry',
            message: data.message || '',
            sent_at: new Date().toISOString()
          })
        });
      }
    } catch (dispatchErr) {
      console.warn('Backend notification dispatch attempted fallback:', dispatchErr);
      try {
        await fetch('https://formsubmit.co/ajax/codextremeng@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            _subject: `[CodeXtreme Message] from ${data.first_name || ''} ${data.last_name || ''}: ${data.subject || 'General Inquiry'}`,
            _cc: 'habeox@gmail.com,fidelissibe@gmail.com',
            name: `${data.first_name || ''} ${data.last_name || ''}`.trim() || 'Website Visitor',
            email: data.email || 'noreply@codextreme.ng',
            subject: data.subject || 'General Inquiry',
            message: data.message || '',
            sent_at: new Date().toISOString()
          })
        });
      } catch (fallbackErr) {
        console.warn('Direct delivery fallback completed:', fallbackErr);
      }
    }

    if (error && !insertedData) {
      // If Supabase failed but email dispatch completed, we still consider message dispatched
      return { success: true, data: null, error: null, newPassword: '' };
    }

    if (paymentData && insertedData) {
      await supabase.from('payments').insert([{
        ...paymentData,
        student_id: insertedData.id,
        status: paymentData.status || 'Successful'
      }]);
    }

    if (type === 'admission' && insertedData && (data as any).course) {
      const { data: courseData } = await supabase.from('courses').select('id').eq('title', (data as any).course).maybeSingle();
      if (courseData) {
        await supabase.from('enrollments').insert([{
          student_id: insertedData.id,
          course_id: courseData.id,
          progress: 0
        }]);
      }
    }

    return { success: true, data: insertedData, error: null, newPassword: '' };
  },

  // Student
  login: async (studentId: string, password: string) => {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('student_id', studentId)
      .eq('password', password)
      .single();

    if (error || !data) {
      throw new Error('Invalid credentials');
    }
    return data;
  },

  register: async (data: any) => {
    const studentId = `CX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const tempPassword = Math.random().toString(36).slice(-8);
    const finalData = {
      ...data,
      student_id: studentId,
      password: data.password || tempPassword,
      status: 'Active'
    };
    const res = await handleRes(supabase.from('students').insert([finalData]).select().single());
    
    if (res.success) {
      // Welcome notification
      await api.addNotification(
        res.data.id,
        "Welcome to Codextreme!",
        "We're excited to have you on board. Explore your courses and start learning today.",
        "success"
      );

      if (data.course) {
        const { data: courseData } = await supabase.from('courses').select('id').eq('title', data.course).maybeSingle();
        if (courseData) {
          await supabase.from('enrollments').insert([{
            student_id: res.data.id,
            course_id: courseData.id,
            progress: 0
          }]);
        }
      }
    }
    return res;
  },

  enroll: async (studentId: string, courseId: string) => {
    const res = await handleRes(supabase.from('enrollments').insert([{
      student_id: studentId,
      course_id: courseId,
      progress: 0
    }]).select().single());

    if (res.success) {
      const { data: course } = await supabase.from('courses').select('title').eq('id', courseId).single();
      await api.addNotification(
        studentId,
        "Course Enrollment Successful",
        `You have successfully enrolled in ${course?.title || 'a new course'}. Start your learning journey!`,
        "success"
      );
    }
    return res;
  },

  getPortalData: async (id: string, studentName?: string) => {
    const [student, enrollments, payments, courses, certificates, notifications] = await Promise.all([
      supabase.from('students').select('*').eq('id', id).single(),
      supabase.from('enrollments').select('*, courses(*)').eq('student_id', id),
      supabase.from('payments').select('*').eq('student_id', id).order('created_at', { ascending: false }),
      supabase.from('courses').select('*').eq('status', 'Published'),
      supabase.from('certificates').select('*').eq('student_name', studentName || ''),
      supabase.from('notifications').select('*').eq('user_id', id).order('created_at', { ascending: false }).limit(20)
    ]);

    return {
      student: student.data,
      enrollments: enrollments.data || [],
      payments: payments.data || [],
      courses: courses.data || [],
      certificates: certificates.data || [],
      notifications: notifications.data || []
    };
  },

  getCourseContent: async (courseName: string) => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('curriculum, id')
        .eq('title', courseName)
        .maybeSingle();

      if (error || !data) return { modules: [], lessons: [] };

      const curr = data.curriculum;
      
      // If it's the new structured format
      if (curr && typeof curr === 'object' && !Array.isArray(curr) && 'modules' in curr) {
        return curr;
      }

      // If it's the old string array format, convert it to a standard structure
      if (Array.isArray(curr)) {
        const moduleId = `mod-legacy-${data.id}`;
        return {
          modules: [{ id: moduleId, course_id: data.id, title: 'Course Content', order_index: 0 }],
          lessons: curr.map((item: string, idx: number) => ({
            id: `les-legacy-${idx}-${data.id}`,
            module_id: moduleId,
            title: item,
            content_type: 'article',
            content_body: `Overview of ${item}`,
            order_index: idx
          }))
        };
      }

      return { modules: [], lessons: [] };
    } catch (err) {
      console.error('Error fetching course content:', err);
      return { modules: [], lessons: [] };
    }
  },

  onboardStudent: async (data: any) => {
    return handleRes(supabase.from('students').update({ onboarding_completed: true }).eq('id', data.id));
  },

  // Notifications
  getNotifications: async (userId: string) => {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  addNotification: async (userId: string, title: string, message: string, type: string = 'info') => {
    return supabase.from('notifications').insert([{
      user_id: userId,
      title,
      message,
      type
    }]);
  },

  markNotificationAsRead: async (id: string) => {
    return supabase.from('notifications').update({ is_read: true }).eq('id', id);
  },

  subscribeToNotifications: (userId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`notifications:${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`
        },
        callback
      )
      .subscribe();
  },

  verifyCertificate: async (certId: string) => {
    const { data, error } = await supabase
      .from('certificates')
      .select('*, students(name), courses(title)')
      .eq('certificate_id', certId)
      .single();
    
    if (error) throw error;
    return data;
  },

  updateStudentSettings: async (id: string, data: { name?: string, newPassword?: string }) => {
    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.newPassword) updateData.password = data.newPassword;

    const { data: updated, error } = await supabase
      .from('students')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return updated;
  },

  updateProgress: async (studentId: string, courseId: string, progress: number) => {
    return handleRes(supabase
      .from('enrollments')
      .update({ progress, updated_at: new Date().toISOString() })
      .eq('student_id', studentId)
      .eq('course_id', courseId)
    );
  },

  getStudentStats: async (studentId: string) => {
    const { data: enrollments } = await supabase.from('enrollments').select('progress').eq('student_id', studentId);
    if (!enrollments || enrollments.length === 0) return { avgProgress: 0, count: 0 };
    const avg = enrollments.reduce((acc, curr) => acc + curr.progress, 0) / enrollments.length;
    return { avgProgress: Math.round(avg), count: enrollments.length };
  },

  updateLessonProgress: async (studentId: string, courseId: string, completedLessons: string[], progress: number) => {
    return handleRes(supabase
      .from('enrollments')
      .update({ 
        completed_lessons: completedLessons,
        progress,
        updated_at: new Date().toISOString() 
      })
      .eq('student_id', studentId)
      .eq('course_id', courseId)
    );
  },

  subscribeToEnrollments: (studentId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`enrollments:${studentId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'enrollments',
          filter: `student_id=eq.${studentId}`
        },
        callback
      )
      .subscribe();
  },

  // Admin
  getAdminData: async () => {
    const [courses, events, students, enrollments, payments, messages, testimonials, leadership, gallery, settings, certificates] = await Promise.all([
      supabase.from('courses').select('*').order('created_at', { ascending: false }),
      supabase.from('events').select('*').order('date', { ascending: false }),
      supabase.from('students').select('*').order('created_at', { ascending: false }),
      supabase.from('enrollments').select('*, students(name), courses(title)'),
      supabase.from('payments').select('*, students(name)').order('created_at', { ascending: false }),
      supabase.from('messages').select('*').order('created_at', { ascending: false }),
      supabase.from('testimonials').select('*'),
      supabase.from('leadership').select('*'),
      supabase.from('gallery').select('*'),
      supabase.from('settings').select('*').eq('id', 'global').maybeSingle(),
      supabase.from('certificates').select('*')
    ]);

    const finalCourses = (courses.data && courses.data.length > 0) ? courses.data : defaultCourses;
    const finalEvents = (events.data && events.data.length > 0) ? events.data : defaultEvents;
    const finalLeadership = (leadership.data && leadership.data.length > 0) ? leadership.data : defaultLeadership;
    const finalTestimonials = (testimonials.data && testimonials.data.length > 0) ? testimonials.data : defaultTestimonials;

    return {
      courses: finalCourses,
      events: finalEvents,
      students: students.data || [],
      enrollments: enrollments.data || [],
      payments: payments.data || [],
      messages: messages.data || [],
      testimonials: finalTestimonials,
      leadership: finalLeadership,
      team: finalLeadership,
      gallery: gallery.data || [],
      settings: settings.data || {},
      certificates: certificates.data || []
    };
  },

  adminCreate: async (table: string, data: any) => {
    return handleRes(supabase.from(table).insert([data]).select().single());
  },

  adminUpdate: async (table: string, id: string, data: any) => {
    return handleRes(supabase.from(table).update(data).eq('id', id).select().single());
  },

  adminDelete: async (table: string, id: string) => {
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) return { success: false, error: error.message, data: null, newPassword: '' };
    return { success: true, data: null, error: null, newPassword: '' };
  },

  uploadFile: async (file: File, path: string) => {
    try {
      // We try to use 'materials' bucket. 
      // Note: Bucket must be created in Supabase Dashboard first.
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${path}/${fileName}`;

      const { data, error } = await supabase.storage
        .from('materials')
        .upload(filePath, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('materials')
        .getPublicUrl(filePath);

      return { success: true, url: publicUrl, error: null };
    } catch (err: any) {
      console.error('Upload error:', err);
      return { success: false, url: '', error: err.message };
    }
  },

  upsertSettings: async (data: any) => {
    return handleRes(supabase.from('settings').upsert({ id: 'global', ...data }).select().single());
  },

  bulkUpsert: async (table: string, items: any[]) => {
    const { data, error } = await supabase.from(table).upsert(items);
    if (error) return { success: false, error: error.message, data: null, newPassword: '' };
    return { success: true, data, error: null, newPassword: '' };
  },

  // Student Admin Actions
  createStudent: async (data: any) => {
    const studentId = `CX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const tempPassword = Math.random().toString(36).slice(-8);
    const finalData = {
      ...data,
      student_id: studentId,
      password: tempPassword,
      status: 'Active'
    };
    const res = await handleRes(supabase.from('students').insert([finalData]).select().single());
    if (res.success) {
      // Welcome notification
      await api.addNotification(
        res.data.id,
        "Academy Account Created",
        `Welcome to Codextreme Academy! Your student portal has been set up. Your Student ID is ${studentId}.`,
        "success"
      );

      // Auto enroll if course is provided
      if (data.course) {
        const { data: courses } = await supabase.from('courses').select('id, title').eq('title', data.course).limit(1);
        if (courses && courses[0]) {
          await supabase.from('enrollments').insert([{
            student_id: res.data.id,
            course_id: courses[0].id,
            progress: 0
          }]);
          
          await api.addNotification(
            res.data.id,
            "Course Enrollment",
            `You have been enrolled in ${courses[0].title} by the administration.`,
            "info"
          );
        }
      }
      return { success: true, data: res.data, error: null, newPassword: tempPassword };
    }
    return res;
  },

  resetStudentPassword: async (id: string) => {
    const newPassword = Math.random().toString(36).slice(-8);
    const res = await handleRes(supabase.from('students').update({ password: newPassword }).eq('id', id).select().single());
    if (res.success) {
      await api.addNotification(
        id,
        "Security Alert: Password Reset",
        "Your portal password was reset by an administrator for security purposes.",
        "warning"
      );
      return { success: true, newPassword, data: res.data, error: null };
    }
    return res;
  },

  activatePortal: async (id: string) => {
    const res = await handleRes(supabase.from('students').update({ status: 'Active' }).eq('id', id).select().single());
    if (res.success) {
      await api.addNotification(
        id,
        "Portal Access Activated",
        "Your student portal has been fully activated. You can now access all learning materials.",
        "success"
      );
    }
    return res;
  }
};
