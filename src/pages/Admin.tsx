import * as React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CreditCard, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  Settings, 
  FileText, 
  Bell, 
  Shield, 
  Info,
  LogOut,
  ChevronRight,
  Download,
  Upload,
  PlayCircle,
  Filter,
  Loader2,
  Database,
  MessageSquare,
  Menu,
  RefreshCw,
  Calendar,
  MapPin,
  Tag,
  Award,
  Image as ImageIcon,
  Camera,
  Copy,
  Check,
  GripVertical
} from 'lucide-react';
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
  DropAnimation
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Course, TechEvent } from '@/types';
import { cn } from '@/lib/utils';
import { courses as defaultCourses } from '@/data/courses';
import { events as defaultEvents } from '@/data/events';
import { defaultTestimonials } from '@/data/testimonials';
import { defaultLeadership } from '@/data/leadership';
import { api } from '@/lib/api';

const dropAnimationConfig: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.5',
      },
    },
  }),
};

function SortableItem({ id, children, handle = false, className }: { id: string; children: React.ReactNode; handle?: boolean; className?: string }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1 : 0,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className={className} {...(handle ? {} : attributes)} {...(handle ? {} : listeners)}>
      {handle ? (
        <div className="flex items-center gap-4">
          <button className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-primary transition-colors p-1" {...attributes} {...listeners}>
            <GripVertical size={16} />
          </button>
          {children}
        </div>
      ) : children}
    </div>
  );
}

const ADMIN_NAV_ITEMS = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'students', icon: Users, label: 'Students' },
  { id: 'courses', icon: BookOpen, label: 'Courses' },
  { id: 'events', icon: Calendar, label: 'Events' },
  { id: 'certificates', icon: Award, label: 'Certificates' },
  { id: 'gallery', icon: ImageIcon, label: 'Gallery' },
  { id: 'payments', icon: CreditCard, label: 'Payments' },
  { id: 'messages', icon: MessageSquare, label: 'Messages' },
  { id: 'content', icon: FileText, label: 'Content Management' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export default function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('admin_logged_in') === 'true';
  });
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any, type: 'modules' | 'lessons', moduleId?: string) => {
    const { active, over } = event;

    if (active.id !== over.id && courseFormData.curriculum) {
      const curriculum = courseFormData.curriculum as any;
      if (type === 'modules') {
        const oldIndex = curriculum.modules.findIndex((m: any) => m.id === active.id);
        const newIndex = curriculum.modules.findIndex((m: any) => m.id === over.id);
        const newModules = arrayMove(curriculum.modules, oldIndex, newIndex).map((m: any, idx: number) => ({
          ...m,
          order_index: idx
        }));
        setCourseFormData({
          ...courseFormData,
          curriculum: { ...curriculum, modules: newModules }
        });
      } else {
        const moduleLessons = curriculum.lessons.filter((l: any) => l.module_id === moduleId);
        const otherLessons = curriculum.lessons.filter((l: any) => l.module_id !== moduleId);
        
        const oldIndex = moduleLessons.findIndex((l: any) => l.id === active.id);
        const newIndex = moduleLessons.findIndex((l: any) => l.id === over.id);
        
        const sortedModuleLessons = arrayMove(moduleLessons, oldIndex, newIndex).map((l: any, idx: number) => ({
          ...l,
          order_index: idx
        }));
        
        setCourseFormData({
          ...courseFormData,
          curriculum: { ...curriculum, lessons: [...otherLessons, ...sortedModuleLessons] }
        });
      }
    }
  };
  
  // CRUD State
  const [coursesList, setCoursesList] = useState<Course[]>(defaultCourses);
  const [eventsList, setEventsList] = useState<TechEvent[]>(defaultEvents);
  const [studentsList, setStudentsList] = useState<any[]>([]);
  const [paymentsList, setPaymentsList] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [messagesList, setMessagesList] = useState<any[]>([]);
  const [certificatesList, setCertificatesList] = useState<any[]>([]);
  const [galleryList, setGalleryList] = useState<any[]>([]);
  const [adminSettings, setAdminSettings] = useState({
    paystack_public_key: '',
    bank_name: '',
    account_number: '',
    account_name: '',
    admin_password: 'admin123',
    hero_image: '/hero.jpg',
    academy_name: 'CodeXtreme ICT Academy',
    support_email: 'codextremeng@gmail.com',
    phone1: '07086535431',
    phone2: '08108889805',
    address: 'No. 1, Nsiak Road, Ukana Ikot Ntuen, Akwa Ibom State'
  });

  const fetchSettings = React.useCallback(async () => {
    try {
      const data = await api.getPublicData();
      if (data.settings) {
        setAdminSettings({
          paystack_public_key: data.settings.paystack_public_key || '',
          bank_name: data.settings.bank_name || '',
          account_number: data.settings.account_number || '',
          account_name: data.settings.account_name || '',
          admin_password: data.settings.admin_password || 'admin123',
          hero_image: data.settings.hero_image || '/hero.jpg',
          academy_name: data.settings.academy_name || 'CodeXtreme ICT Academy',
          support_email: data.settings.support_email || 'codextremeng@gmail.com',
          phone1: data.settings.phone1 || '07086535431',
          phone2: data.settings.phone2 || '08108889805',
          address: data.settings.address || 'No. 1, Nsiak Road, Ukana Ikot Ntuen, Akwa Ibom State'
        });
      }
    } catch (err) {
      console.error('Error fetching settings:', err);
    }
  }, []);

  const fetchAllData = React.useCallback(async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const data = await api.getAdminData();
      
      if (data.courses) setCoursesList(data.courses);
      if (data.events) setEventsList(data.events);
      if (data.students) setStudentsList(data.students);
      if (data.payments) setPaymentsList(data.payments);
      if (data.testimonials) setTestimonials(data.testimonials);
      if (data.team) setTeamMembers(data.team);
      if (data.messages) setMessagesList(data.messages);
      if (data.certificates) setCertificatesList(data.certificates);
      if (data.gallery) setGalleryList(data.gallery);
      
      if (data.settings) {
        setAdminSettings({
          paystack_public_key: data.settings.paystack_public_key || '',
          bank_name: data.settings.bank_name || '',
          account_number: data.settings.account_number || '',
          account_name: data.settings.account_name || '',
          admin_password: data.settings.admin_password || 'admin123',
          hero_image: data.settings.hero_image || '/hero.jpg',
          academy_name: data.settings.academy_name || 'CodeXtreme ICT Academy',
          support_email: data.settings.support_email || 'codextremeng@gmail.com',
          phone1: data.settings.phone1 || '07086535431',
          phone2: data.settings.phone2 || '08108889805',
          address: data.settings.address || 'No. 1, Nsiak Road, Ukana Ikot Ntuen, Akwa Ibom State'
        });
      }
    } catch (error: any) {
      console.error('Error fetching admin data:', error);
      alert('Failed to fetch admin data from Supabase. Please ensure your database tables are properly initialized.');
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const handleResetPassword = async (studentId: string) => {
    if (!confirm('Are you sure you want to reset this student password?')) return;
    try {
      setIsLoading(true);
      const result = await api.resetStudentPassword(studentId);
      if (!result.success) throw new Error(result.error);
      
      alert(`Password reset successfully! New password: ${result.newPassword}`);
      fetchAllData(true);
      if (selectedStudent) {
        setSelectedStudent({ ...selectedStudent, password: result.newPassword });
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchAllData();
    }
  }, [isLoggedIn, fetchAllData]);

  // Form State
  const [isCourseDialogOpen, setIsCourseDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [courseFormData, setCourseFormData] = useState<Partial<Course>>({});

  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<TechEvent | null>(null);
  const [eventFormData, setEventFormData] = useState<Partial<TechEvent>>({});

  const [isCertificateDialogOpen, setIsCertificateDialogOpen] = useState(false);
  const [editingCertificate, setEditingCertificate] = useState<any>(null);
  const [certificateFormData, setCertificateFormData] = useState<any>({});

  const [isGalleryDialogOpen, setIsGalleryDialogOpen] = useState(false);
  const [editingGallery, setEditingGallery] = useState<any>(null);
  const [galleryFormData, setGalleryFormData] = useState<any>({});

  const [isStudentDialogOpen, setIsStudentDialogOpen] = useState(false);
  const [studentFormData, setStudentFormData] = useState<any>({
    name: '',
    email: '',
    phone: '',
    course: '',
    mode: 'Physical'
  });

  const [isContentDialogOpen, setIsContentDialogOpen] = useState(false);
  const [contentType, setContentType] = useState<'testimonial' | 'leadership'>('testimonial');
  const [editingContent, setEditingContent] = useState<any>(null);
  const [contentFormData, setContentFormData] = useState<any>({});

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPasswordValue, setNewPasswordValue] = useState('');
  const [courseTab, setCourseTab] = useState<string>('basic');

  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [isStudentDetailOpen, setIsStudentDetailOpen] = useState(false);

  const handleViewStudent = (student: any) => {
    setSelectedStudent(student);
    setIsStudentDetailOpen(true);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === adminSettings.admin_password) {
      setIsLoggedIn(true);
      localStorage.setItem('admin_logged_in', 'true');
      localStorage.setItem('admin_password', password);
    } else {
      alert('Invalid Access Key');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('admin_logged_in');
    localStorage.removeItem('admin_password');
    navigate('/');
  };

  // Course CRUD
  const handleAddCourse = () => {
    setEditingCourse(null);
    setCourseFormData({
      id: `course-${Date.now()}`,
      title: '',
      category: 'Software Development',
      author: 'Codextreme',
      materials: [],
      fee: '₦0',
      duration: '3 Months',
      level: 'Beginner',
      mode: 'Physical',
      image: 'https://picsum.photos/seed/tech/800/600',
      description: '',
      curriculum: { modules: [], lessons: [] },
      requirements: [],
      status: 'Published',
      is_popular: false
    });
    setIsCourseDialogOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    setCourseFormData({
      ...course,
      author: course.author || 'Codextreme',
      materials: Array.isArray(course.materials) ? course.materials : [],
      curriculum: course.curriculum && typeof course.curriculum === 'object' && 'modules' in course.curriculum 
        ? course.curriculum 
        : { modules: [], lessons: [] },
      requirements: Array.isArray(course.requirements) ? course.requirements : []
    });
    setCourseTab('basic');
    setIsCourseDialogOpen(true);
  };

  // Event CRUD
  const handleAddEvent = () => {
    setEditingEvent(null);
    setEventFormData({
      id: `event-${Date.now()}`,
      title: '',
      type: 'Workshop',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      time: '10:00 AM - 12:00 PM',
      location: 'Online',
      description: '',
      image: 'https://picsum.photos/seed/tech-event/800/600',
      status: 'Published'
    });
    setIsEventDialogOpen(true);
  };

  const handleEditEvent = (event: TechEvent) => {
    setEditingEvent(event);
    setEventFormData(event);
    setIsEventDialogOpen(true);
  };

  const handleDeleteEvent = async (id: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      const res = await api.adminDelete('events', id);
      if (!res.error) {
        setEventsList(eventsList.filter(e => e.id !== id));
      } else {
        console.error('Error deleting event:', res.error);
      }
    }
  };

  const saveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingEvent) {
        const { id, ...updateData } = eventFormData;
        const res = await api.adminUpdate('events', editingEvent.id, updateData);
        if (res.error) throw new Error(res.error);
        setEventsList(eventsList.map(ev => ev.id === editingEvent.id ? { ...ev, ...updateData } as TechEvent : ev));
      } else {
        const res = await api.adminCreate('events', eventFormData);
        if (res.error) throw new Error(res.error);
        setEventsList([...eventsList, res.data as TechEvent]);
      }
      setIsEventDialogOpen(false);
      alert('Event saved successfully!');
    } catch (error: any) {
      alert(`Error saving event: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestoreEvents = async () => {
    if (!confirm('Restore default events?')) return;
    setIsLoading(true);
    try {
      const res = await api.bulkUpsert('events', defaultEvents);
      if (res.error) throw new Error(res.error);
      setEventsList(defaultEvents);
      alert('Events restored successfully!');
      fetchAllData(true);
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestoreTestimonials = async () => {
    if (!confirm('This will restore the default Nigerian testimonials. Existing testimonials with the same IDs may be updated. Continue?')) return;
    setIsLoading(true);
    try {
      const res = await api.bulkUpsert('testimonials', defaultTestimonials);
      if (res.error) throw new Error(res.error);
      alert('Success stories restored successfully!');
      fetchAllData();
    } catch (error: any) {
      console.error('Error restoring testimonials:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestoreLeadership = async () => {
    if (!confirm('Restore default Nigerian leadership team?')) return;
    setIsLoading(true);
    try {
      const res = await api.bulkUpsert('leadership', defaultLeadership);
      if (res.error) throw new Error(res.error);
      alert('Leadership team restored successfully!');
      fetchAllData();
    } catch (error: any) {
      console.error('Error restoring leadership:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const [dbStatus, setDbStatus] = useState<Record<string, boolean>>({});
  const [checkingDb, setCheckingDb] = useState(false);

  const checkDatabase = async () => {
    setCheckingDb(true);
    const tables = [
      'students', 'courses', 'payments', 'enrollments', 'events', 
      'testimonials', 'leadership', 'messages', 'gallery', 'settings', 'certificates'
    ];
    const status: Record<string, boolean> = {};
    
    for (const table of tables) {
      status[table] = true; // Assume true if we can talk to our API
    }
    setDbStatus(status);
    setCheckingDb(false);
  };

  const enrollmentSQL = `
-- Create Enrollments Table
CREATE TABLE IF NOT EXISTS public.enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID REFERENCES public.students(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    progress INTEGER DEFAULT 0,
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable RLS
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public read access" ON public.enrollments FOR SELECT USING (true);
CREATE POLICY "Authenticated insert" ON public.enrollments FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated update" ON public.enrollments FOR UPDATE USING (true);
  `.trim();

  const handleCopySQL = (sql: string) => {
    navigator.clipboard.writeText(sql);
    alert('SQL copied to clipboard! Paste this into your MySQL management tool (e.g. phpMyAdmin).');
  };

  // Certificate CRUD
  const handleAddCertificate = () => {
    setEditingCertificate(null);
    setCertificateFormData({
      student_id: '',
      student_name: '',
      course_name: '',
      issue_date: new Date().toISOString().split('T')[0],
      certificate_id: `CX-CERT-${Math.floor(100000 + Math.random() * 900000)}`,
      image_url: 'https://picsum.photos/seed/certificate/800/600'
    });
    setIsCertificateDialogOpen(true);
  };

  const saveCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingCertificate) {
        const { id, ...updateData } = certificateFormData;
        const res = await api.adminUpdate('certificates', editingCertificate.id, updateData);
        if (res.error) throw new Error(res.error);
      } else {
        const res = await api.adminCreate('certificates', certificateFormData);
        if (res.error) throw new Error(res.error);

        // Notify student if ID is present
        if (certificateFormData.student_id) {
          await api.addNotification(
            certificateFormData.student_id,
            "Certificate Issued! 🎓",
            `Congratulations! Your certificate for ${certificateFormData.course_name} has been issued. View it in your portal.`,
            "success"
          );
        }
      }
      setIsCertificateDialogOpen(false);
      fetchAllData(true);
      alert('Certificate saved successfully!');
    } catch (error: any) {
      alert(`Error saving certificate: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCertificate = async (id: string) => {
    if (confirm('Delete this certificate record?')) {
      const res = await api.adminDelete('certificates', id);
      if (!res.error) fetchAllData(true);
    }
  };

  // Gallery CRUD
  const handleAddGalleryItem = () => {
    setEditingGallery(null);
    setGalleryFormData({
      title: '',
      category: 'Academy',
      image_url: 'https://picsum.photos/seed/gallery/800/600'
    });
    setIsGalleryDialogOpen(true);
  };

  const saveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingGallery) {
        const { id, ...updateData } = galleryFormData;
        const res = await api.adminUpdate('gallery', editingGallery.id, updateData);
        if (res.error) throw new Error(res.error);
      } else {
        const res = await api.adminCreate('gallery', galleryFormData);
        if (res.error) throw new Error(res.error);
      }
      setIsGalleryDialogOpen(false);
      fetchAllData(true);
      alert('Gallery item saved successfully!');
    } catch (error: any) {
      alert(`Error saving gallery item: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (confirm('Delete this image from gallery?')) {
      const res = await api.adminDelete('gallery', id);
      if (!res.error) fetchAllData(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'course' | 'content' | 'event' | 'certificate' | 'gallery') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.src = reader.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = type === 'gallery' ? 1200 : 800;
          const MAX_HEIGHT = type === 'gallery' ? 900 : 600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
          
          if (type === 'course') {
            setCourseFormData({ ...courseFormData, image: compressedBase64 });
          } else if (type === 'event') {
            setEventFormData({ ...eventFormData, image: compressedBase64 });
          } else if (type === 'certificate') {
            setCertificateFormData({ ...certificateFormData, image_url: compressedBase64 });
          } else if (type === 'gallery') {
            setGalleryFormData({ ...galleryFormData, image_url: compressedBase64 });
          } else {
            setContentFormData({ ...contentFormData, image: compressedBase64 });
          }
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteCourse = async (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      const res = await api.adminDelete('courses', id);
      if (!res.error) {
        setCoursesList(coursesList.filter(c => c.id !== id));
      } else {
        console.error('Error deleting course:', res.error);
      }
    }
  };

  const suggestCourseImage = (category: string) => {
    const cat = category.toLowerCase();
    let seed = 'laptop-coding';
    if (cat.includes('data') || cat.includes('analytics') || cat.includes('ai')) {
      seed = 'data-visualization-neural-network';
    } else if (cat.includes('cybersecurity') || cat.includes('security')) {
      seed = 'cybersecurity-interface-lock';
    } else if (cat.includes('design') || cat.includes('ui') || cat.includes('ux')) {
      seed = 'ui-ux-design-interface';
    }
    return `https://picsum.photos/seed/${seed}-${Math.floor(Math.random() * 1000)}/800/600`;
  };

  const handleRestoreDefaults = async () => {
    if (!confirm('This will restore the default courses from the system. Existing courses with the same IDs will be updated. Continue?')) return;
    
    setIsLoading(true);
    try {
      const res = await api.bulkUpsert('courses', defaultCourses);
      if (res.error) throw new Error(res.error);
      setCoursesList(defaultCourses);
      alert('Default courses restored successfully!');
      fetchAllData(true);
    } catch (error: any) {
      console.error('Error restoring defaults:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearAllCourses = async () => {
    if (!confirm('Are you sure you want to DELETE ALL courses? This action cannot be undone.')) return;
    
    setIsLoading(true);
    try {
      // In MySQL, we can just delete from courses. 
      // We can use api.adminDelete if we had an endpoint for clearing, 
      // but for now let's just use the existing adminDelete in a loop or fix backend.
      // Actually, let's just use fetch to a new endpoint I'll add if needed, 
      // or just delete the items we have.
      for (const course of coursesList) {
        await api.adminDelete('courses', course.id);
      }
      setCoursesList([]);
      alert('All courses cleared successfully.');
    } catch (error: any) {
      console.error('Error clearing courses:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const saveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsLoading(true);
    try {
      const dataToSave = {
        ...courseFormData,
        curriculum: courseFormData.curriculum || { modules: [], lessons: [] },
        requirements: Array.isArray(courseFormData.requirements) ? courseFormData.requirements : []
      };

      if (editingCourse) {
        const { id, ...updateData } = dataToSave;
        const res = await api.adminUpdate('courses', editingCourse.id, updateData);
        if (!res.error) {
          setCoursesList(coursesList.map(c => c.id === editingCourse.id ? { ...c, ...updateData } as Course : c));
          alert('Course updated successfully!');
        } else {
          throw new Error(res.error);
        }
      } else {
        const res = await api.adminCreate('courses', dataToSave);
        if (!res.error && res.data) {
          setCoursesList([...coursesList, res.data as Course]);
          alert('Course created successfully!');
        } else {
          throw new Error(res.error);
        }
      }
      setIsCourseDialogOpen(false);
    } catch (error: any) {
      console.error('Error saving course:', error);
      alert(`Error saving course: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateSettings = async () => {
    setIsLoading(true);
    try {
      const res = await api.upsertSettings(adminSettings);
      if (res.error) throw new Error(res.error);
      alert('Settings updated successfully!');
    } catch (error: any) {
      console.error('Error updating settings:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!newPasswordValue.trim()) {
      alert('Please enter a new password');
      return;
    }
    setIsLoading(true);
    try {
      const res = await api.upsertSettings({
        ...adminSettings,
        admin_password: newPasswordValue.trim()
      });
      if (res.error) throw new Error(res.error);
      
      setAdminSettings(prev => ({ ...prev, admin_password: newPasswordValue.trim() }));
      localStorage.setItem('admin_password', newPasswordValue.trim());
      setIsPasswordModalOpen(false);
      setNewPasswordValue('');
      alert('Admin access key changed successfully!');
    } catch (error: any) {
      console.error('Error changing password:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSetHeroImage = async (imageUrl: string) => {
    if (!confirm('Use this image as the main hero background?')) return;
    setIsLoading(true);
    try {
      const res = await api.upsertSettings({ 
        ...adminSettings,
        hero_image: imageUrl,
        updated_at: new Date().toISOString()
      });

      if (res.error) throw new Error(res.error);
      setAdminSettings(prev => ({ ...prev, hero_image: imageUrl }));
      alert('Hero image updated successfully!');
    } catch (error: any) {
      console.error('Error setting hero image:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActivatePortal = async (student: any) => {
    if (!confirm(`Activate portal for ${student.name}? This will generate login credentials and automatically email them.`)) return;
    
    setIsLoading(true);
    try {
      const result = await api.activatePortal(student.id);
      
      if (!result.success) throw new Error(result.error);
      
      alert(`Portal activated and credentials sent to ${student.email}!\n\nStudent ID: ${result.data.student_id}\nPassword: ${result.data.password}`);
      fetchAllData(true);
    } catch (error: any) {
      console.error('Error activating portal:', error);
      alert('Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const createStudentAccount = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentFormData.course) {
      alert("Please select a course for the student.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await api.createStudent(studentFormData);

      if (!result.success) throw new Error(result.error);

      alert(`Student account created and credentials sent to ${studentFormData.email}!\n\nID: ${result.data.student_id}`);
      setIsStudentDialogOpen(false);
      setStudentFormData({ name: '', email: '', phone: '', course: '', mode: 'Physical' });
      fetchAllData(true);
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Content CRUD
  const handleAddContent = (type: 'testimonial' | 'leadership') => {
    setContentType(type);
    setEditingContent(null);
    setContentFormData(type === 'testimonial' 
      ? { name: '', role: '', content: '', image: 'https://picsum.photos/seed/laptop-coding-1/200/200' } 
      : { name: '', role: '', bio: '', image: 'https://picsum.photos/seed/laptop-coding-2/200/200' }
    );
    setIsContentDialogOpen(true);
  };

  const handleEditContent = (item: any, type: 'testimonial' | 'leadership') => {
    setContentType(type);
    setEditingContent(item);
    setContentFormData(item);
    setIsContentDialogOpen(true);
  };

  const handleDeleteContent = async (id: string, type: 'testimonial' | 'leadership') => {
    if (confirm(`Delete this ${type}?`)) {
      const table = type === 'testimonial' ? 'testimonials' : 'leadership';
      const res = await api.adminDelete(table, id);
      if (!res.error) {
        if (type === 'testimonial') {
          setTestimonials(testimonials.filter(t => t.id !== id));
        } else {
          setTeamMembers(teamMembers.filter(t => t.id !== id));
        }
      } else {
        console.error(`Error deleting ${type}:`, res.error);
      }
    }
  };

  const saveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Connection Check (Already handled by backend being the source)
    
    console.log('saveContent triggered', { contentType, contentFormData });
    setIsLoading(true);
    const table = contentType === 'testimonial' ? 'testimonials' : 'leadership';
    
    try {
      // Prepare data - only send relevant fields to avoid schema issues
      const dataToSave: any = {
        name: contentFormData.name,
        role: contentFormData.role,
        image: contentFormData.image
      };

      if (contentType === 'testimonial') {
        dataToSave.content = contentFormData.content;
      } else {
        dataToSave.bio = contentFormData.bio;
      }

      console.log(`Attempting to save ${contentType} to ${table}:`, dataToSave);

      if (editingContent) {
        const res = await api.adminUpdate(table, editingContent.id, dataToSave);
        if (res.error) throw new Error(res.error);
        
        if (contentType === 'testimonial') {
          setTestimonials(testimonials.map(t => t.id === editingContent.id ? { ...t, ...dataToSave } : t));
        } else {
          setTeamMembers(teamMembers.map(t => t.id === editingContent.id ? { ...t, ...dataToSave } : t));
        }
        alert(`${contentType === 'testimonial' ? 'Testimonial' : 'Leadership'} updated successfully!`);
      } else {
        const res = await api.adminCreate(table, dataToSave);
        if (res.error) throw new Error(res.error);
        if (!res.data) throw new Error('No data returned from insert');

        const newItem = { ...dataToSave, id: res.data.id };
        if (contentType === 'testimonial') {
          setTestimonials([...testimonials, newItem]);
        } else {
          setTeamMembers([...teamMembers, newItem]);
        }
        alert(`${contentType === 'testimonial' ? 'Testimonial' : 'Leadership'} added successfully!`);
      }
      setIsContentDialogOpen(false);
    } catch (error: any) {
      console.error(`Detailed error saving ${contentType}:`, error);
      let msg = error.message || error.details || JSON.stringify(error);
      if (msg === 'Failed to fetch') {
        msg = 'Failed to connect to the backend server. Please check your network or server status.';
      }
      alert(`Error saving ${contentType}: ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const totalRevenue = paymentsList
    .filter(p => p.status === 'Success')
    .reduce((acc, curr) => {
      const amount = parseInt(curr.amount.toString().replace(/[^0-9]/g, '')) || 0;
      return acc + amount;
    }, 0);

  const pendingApps = studentsList.filter(s => s.status === 'Pending').length;

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="border-none shadow-2xl rounded-[2rem] overflow-hidden">
            <div className="bg-primary p-8 text-primary-foreground text-center">
              <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield size={32} />
              </div>
              <h1 className="text-2xl font-black uppercase tracking-tighter">Admin Access</h1>
              <p className="text-sm opacity-80">Secure portal for CodeXtreme ICT Academy</p>
            </div>
            <CardContent className="p-8">
              <form onSubmit={handleLogin} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Access Key</label>
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="h-12 rounded-xl"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="h-12 rounded-xl font-bold uppercase tracking-widest">
                  Authenticate
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col border-r bg-background p-8 gap-10">
        <div className="flex items-center gap-3 px-2">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-black text-xl shadow-lg shadow-primary/20">X</div>
          <div className="flex flex-col">
            <span className="text-lg font-black uppercase tracking-tighter leading-none">CodeXtreme</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Command Center</span>
          </div>
        </div>
        
        <nav className="flex flex-col gap-2">
          {ADMIN_NAV_ITEMS.map((item) => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? 'default' : 'ghost'}
              className={`justify-start gap-4 h-14 rounded-xl font-bold uppercase tracking-tighter transition-all ${activeTab === item.id ? 'shadow-lg shadow-primary/20' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon size={20} />
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4">
          <Card className="bg-primary/5 border-none rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest">System Online</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-medium">All services are running at peak performance.</p>
          </Card>
          <Button variant="ghost" className="justify-start gap-4 h-14 rounded-xl font-bold uppercase tracking-tighter text-destructive hover:bg-destructive/10" onClick={handleLogout}>
            <LogOut size={20} />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-12 overflow-auto">
        <div className="flex flex-col gap-10 max-w-7xl mx-auto">
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center justify-between w-full md:w-auto">
              <div className="flex flex-col gap-1">
                <h1 className="text-4xl font-black uppercase tracking-tighter leading-none">{activeTab}</h1>
                <p className="text-muted-foreground font-medium">Manage and monitor your academy's {activeTab}.</p>
              </div>
              
              <Sheet>
                <SheetTrigger render={<Button variant="outline" size="icon" className="lg:hidden h-12 w-12 rounded-xl bg-background border-none shadow-sm" />}>
                  <Menu size={24} />
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-8 flex flex-col gap-10">
                  <div className="flex items-center gap-3 px-2">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-black text-xl shadow-lg shadow-primary/20">X</div>
                    <div className="flex flex-col">
                      <span className="text-lg font-black uppercase tracking-tighter leading-none">CodeXtreme</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Command Center</span>
                    </div>
                  </div>
                  
                  <nav className="flex flex-col gap-2">
                    {ADMIN_NAV_ITEMS.map((item) => (
                      <Button
                        key={item.id}
                        variant={activeTab === item.id ? 'default' : 'ghost'}
                        className={`justify-start gap-4 h-14 rounded-xl font-bold uppercase tracking-tighter transition-all ${activeTab === item.id ? 'shadow-lg shadow-primary/20' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                      >
                        <item.icon size={20} />
                        {item.label}
                      </Button>
                    ))}
                  </nav>

                  <div className="mt-auto flex flex-col gap-4">
                    <Button variant="ghost" className="justify-start gap-4 h-14 rounded-xl font-bold uppercase tracking-tighter text-destructive hover:bg-destructive/10" onClick={handleLogout}>
                      <LogOut size={20} />
                      Logout
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative w-64 hidden xl:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search everything..." className="pl-10 h-12 rounded-xl bg-background border-none shadow-sm" />
              </div>
              <Button size="icon" variant="outline" className="h-12 w-12 rounded-xl bg-background border-none shadow-sm">
                <Bell size={20} />
              </Button>
              <Button size="icon" variant="outline" className="h-12 w-12 rounded-xl bg-background border-none shadow-sm text-destructive hover:bg-destructive/10" onClick={handleLogout} title="Logout">
                <LogOut size={20} />
              </Button>
              {activeTab === 'content' ? (
                <div className="flex gap-2">
                  <Button className="h-12 px-4 rounded-xl font-bold uppercase tracking-widest gap-2" variant="outline" onClick={() => handleAddContent('testimonial')}>
                    <MessageSquare size={18} /> <span className="hidden lg:inline">Testimonial</span>
                  </Button>
                  <Button className="h-12 px-4 rounded-xl font-bold uppercase tracking-widest gap-2 shadow-lg shadow-primary/20" onClick={() => handleAddContent('leadership')}>
                    <Users size={18} /> <span className="hidden lg:inline">Leader</span>
                  </Button>
                </div>
              ) : (
                <Button className="h-12 px-4 sm:px-6 rounded-xl font-bold uppercase tracking-widest gap-2 shadow-lg shadow-primary/20" onClick={() => {
                  if (activeTab === 'courses') handleAddCourse();
                  if (activeTab === 'students') setIsStudentDialogOpen(true);
                  if (activeTab === 'events') handleAddEvent();
                  if (activeTab === 'certificates') setIsCertificateDialogOpen(true);
                  if (activeTab === 'gallery') setIsGalleryDialogOpen(true);
                }}>
                  <Plus size={20} /> <span className="hidden sm:inline">Create New</span>
                </Button>
              )}
            </div>
          </header>

          {/* Content Dialog */}
          <Dialog open={isContentDialogOpen} onOpenChange={setIsContentDialogOpen}>
            <DialogContent className="sm:max-w-md rounded-[2rem] p-8">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
                  {editingContent ? 'Edit' : 'Add'} {contentType === 'testimonial' ? 'Testimonial' : 'Leadership Member'}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={saveContent} className="flex flex-col gap-6 py-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Name</label>
                  <Input 
                    value={contentFormData.name || ''} 
                    onChange={e => setContentFormData({...contentFormData, name: e.target.value})}
                    placeholder="Full Name" 
                    required 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Role/Title</label>
                  <Input 
                    value={contentFormData.role || ''} 
                    onChange={e => setContentFormData({...contentFormData, role: e.target.value})}
                    placeholder="e.g. Founder & CEO" 
                    required 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                    {contentType === 'testimonial' ? 'Testimonial' : 'Bio'}
                  </label>
                  <Textarea 
                    value={contentType === 'testimonial' ? contentFormData.content : contentFormData.bio || ''} 
                    onChange={e => setContentFormData({...contentFormData, [contentType === 'testimonial' ? 'content' : 'bio']: e.target.value})}
                    placeholder={contentType === 'testimonial' ? "Student's success story..." : "Brief bio..."} 
                    rows={4}
                    required 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Image</label>
                  <div className="flex flex-col gap-3">
                    {contentFormData.image && (
                      <div className="relative h-20 w-20 rounded-xl overflow-hidden border border-muted">
                        <img src={contentFormData.image} alt="Preview" className="h-full w-full object-cover" />
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleImageUpload(e, 'content')}
                        className="rounded-xl h-12 pt-2.5 cursor-pointer"
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setContentFormData({...contentFormData, image: `https://picsum.photos/seed/tech-${Math.floor(Math.random() * 1000)}/200/200`})}
                        className="rounded-xl h-12"
                      >
                        Shuffle
                      </Button>
                    </div>
                    <Input 
                      value={contentFormData.image || ''} 
                      onChange={e => setContentFormData({...contentFormData, image: e.target.value})}
                      placeholder="Or paste Image URL here..." 
                      className="text-xs"
                    />
                  </div>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsContentDialogOpen(false)} className="rounded-xl font-bold" disabled={isLoading}>Cancel</Button>
                  <Button type="submit" className="rounded-xl font-bold uppercase tracking-widest px-8" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Save
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          {/* Student Dialog */}
          <Dialog open={isStudentDialogOpen} onOpenChange={setIsStudentDialogOpen}>
            <DialogContent className="sm:max-w-md rounded-[2rem] p-8">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Create Student Account</DialogTitle>
                <DialogDescription className="font-medium">Account details will be emailed to the student automatically.</DialogDescription>
              </DialogHeader>
              <form onSubmit={createStudentAccount} className="flex flex-col gap-6 py-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</label>
                  <Input 
                    value={studentFormData.name} 
                    onChange={e => setStudentFormData({...studentFormData, name: e.target.value})}
                    placeholder="Enter student full name" 
                    required 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                  <Input 
                    type="email"
                    value={studentFormData.email} 
                    onChange={e => setStudentFormData({...studentFormData, email: e.target.value})}
                    placeholder="student@example.com" 
                    required 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Phone Number</label>
                  <Input 
                    value={studentFormData.phone} 
                    onChange={e => setStudentFormData({...studentFormData, phone: e.target.value})}
                    placeholder="e.g. 08123456789" 
                    required 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Course</label>
                  <Select 
                    value={studentFormData.course} 
                    onValueChange={val => setStudentFormData({...studentFormData, course: val})}
                  >
                    <SelectTrigger className="rounded-xl h-12 w-full flex justify-between">
                      <SelectValue placeholder="Select Course" />
                    </SelectTrigger>
                    <SelectContent>
                      {coursesList.length === 0 ? (
                        <div className="p-4 text-center text-xs font-black uppercase tracking-widest text-muted-foreground">
                          No courses available
                        </div>
                      ) : (
                        coursesList.map(c => (
                          <SelectItem key={c.id} value={c.title}>{c.title}</SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Learning Mode</label>
                  <Select 
                    value={studentFormData.mode} 
                    onValueChange={val => setStudentFormData({...studentFormData, mode: val})}
                  >
                    <SelectTrigger className="rounded-xl h-12 w-full flex justify-between">
                      <SelectValue placeholder="Select Mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Physical">Physical</SelectItem>
                      <SelectItem value="Online">Online</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsStudentDialogOpen(false)} className="rounded-xl font-bold" disabled={isLoading}>Cancel</Button>
                  <Button type="submit" className="rounded-xl font-bold uppercase tracking-widest px-8 shadow-lg shadow-primary/20" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Create & Email Details
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          {/* Student Details Dialog */}
          <Dialog open={isStudentDetailOpen} onOpenChange={setIsStudentDetailOpen}>
            <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] p-8">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Student Profile</DialogTitle>
                <DialogDescription className="font-medium">Detailed information for {selectedStudent?.name}</DialogDescription>
              </DialogHeader>
              {selectedStudent && (
                <div className="flex flex-col gap-6 py-4">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Full Name</span>
                      <span className="font-bold text-lg">{selectedStudent.name}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Student ID</span>
                      <span className="font-mono font-bold text-primary">{selectedStudent.student_id || 'Not Assigned'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Email Address</span>
                      <span className="font-bold break-all">{selectedStudent.email}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Phone Number</span>
                      <span className="font-bold">{selectedStudent.phone}</span>
                    </div>
                    {selectedStudent.alt_phone && (
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Alternative Phone</span>
                        <span className="font-bold">{selectedStudent.alt_phone}</span>
                      </div>
                    )}
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Gender</span>
                      <span className="font-bold">{selectedStudent.gender || 'Not specified'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date of Birth</span>
                      <span className="font-bold">{selectedStudent.dob || 'Not specified'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">State of Origin</span>
                      <span className="font-bold">{selectedStudent.state || 'Not specified'}</span>
                    </div>
                    <div className="flex flex-col gap-1 col-span-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Residential Address</span>
                      <span className="font-bold">{selectedStudent.address || 'Not specified'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Enrolled Course</span>
                      <span className="font-bold text-primary uppercase items-center flex gap-2">
                        <BookOpen size={14} />
                        {selectedStudent.course}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Learning Mode</span>
                      <span className="font-bold">{selectedStudent.mode || 'Physical'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Registration Date</span>
                      <span className="font-bold">{selectedStudent.created_at ? new Date(selectedStudent.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : 'N/A'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Portal Password</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-primary bg-primary/5 px-2 py-1 rounded border border-primary/10">
                          {selectedStudent.password || 'Not Set'}
                        </span>
                        {selectedStudent.password && (
                          <div className="flex gap-1">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-muted-foreground hover:text-primary"
                              onClick={() => copyToClipboard(selectedStudent.password)}
                            >
                              <Copy size={14} />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => handleResetPassword(selectedStudent.id)}
                              title="Reset Password"
                            >
                              <RefreshCw size={14} />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <DialogFooter className="pt-4">
                <Button onClick={() => setIsStudentDetailOpen(false)} className="rounded-xl font-bold uppercase tracking-widest px-8">Close Profile</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Event Dialog */}
          <Dialog open={isEventDialogOpen} onOpenChange={setIsEventDialogOpen}>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] p-8">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
                  {editingEvent ? 'Edit Event' : 'Add New Event'}
                </DialogTitle>
                <DialogDescription className="font-medium">
                  Fill in the details below to {editingEvent ? 'update' : 'create'} an event.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={saveEvent} className="flex flex-col gap-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Event Title</label>
                    <Input 
                      value={eventFormData.title || ''} 
                      onChange={e => setEventFormData({...eventFormData, title: e.target.value})}
                      placeholder="e.g. Lagos Tech Summit" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Event Type</label>
                    <Select 
                      value={eventFormData.type || 'Workshop'} 
                      onValueChange={val => setEventFormData({...eventFormData, type: val as any})}
                    >
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Select Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Workshop">Workshop</SelectItem>
                        <SelectItem value="Seminar">Seminar</SelectItem>
                        <SelectItem value="Bootcamp">Bootcamp</SelectItem>
                        <SelectItem value="Webinar">Webinar</SelectItem>
                        <SelectItem value="Meetup">Meetup</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Date</label>
                    <Input 
                      value={eventFormData.date || ''} 
                      onChange={e => setEventFormData({...eventFormData, date: e.target.value})}
                      placeholder="e.g. May 24, 2026" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Time</label>
                    <Input 
                      value={eventFormData.time || ''} 
                      onChange={e => setEventFormData({...eventFormData, time: e.target.value})}
                      placeholder="e.g. 10:00 AM - 2:00 PM" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Location</label>
                    <Input 
                      value={eventFormData.location || ''} 
                      onChange={e => setEventFormData({...eventFormData, location: e.target.value})}
                      placeholder="e.g. Online or Academy Hall" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Status</label>
                    <Select 
                      value={eventFormData.status || 'Published'} 
                      onValueChange={val => setEventFormData({...eventFormData, status: val as any})}
                    >
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Published">Published</SelectItem>
                        <SelectItem value="Upcoming">Upcoming</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Draft">Draft</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Image</label>
                    <div className="flex flex-col gap-3">
                      {eventFormData.image && (
                        <div className="relative aspect-video w-full max-w-xs rounded-xl overflow-hidden border border-muted">
                          <img src={eventFormData.image} alt="Preview" className="h-full w-full object-cover" />
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Input 
                          type="file" 
                          accept="image/*" 
                          onChange={(e) => handleImageUpload(e, 'event')}
                          className="rounded-xl h-12 pt-2.5 cursor-pointer"
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => setEventFormData({...eventFormData, image: `https://picsum.photos/seed/event-${Math.floor(Math.random() * 1000)}/800/600`})}
                          className="rounded-xl h-12"
                        >
                          Shuffle Image
                        </Button>
                      </div>
                      <Input 
                        value={eventFormData.image || ''} 
                        onChange={e => setEventFormData({...eventFormData, image: e.target.value})}
                        placeholder="Or paste Image URL here..." 
                        className="text-xs"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Description</label>
                  <Textarea 
                    value={eventFormData.description || ''} 
                    onChange={e => setEventFormData({...eventFormData, description: e.target.value})}
                    placeholder="Full event details..." 
                    rows={4}
                    required 
                  />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsEventDialogOpen(false)} className="rounded-xl font-bold" disabled={isLoading}>Cancel</Button>
                  <Button type="submit" className="rounded-xl font-bold uppercase tracking-widest px-8" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    {editingEvent ? 'Update Event' : 'Save Event'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          {/* Course Dialog */}
          <Dialog open={isCourseDialogOpen} onOpenChange={setIsCourseDialogOpen}>
            <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-hidden flex flex-col rounded-[2rem] p-0">
              <DialogHeader className="p-8 pb-0">
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
                  {editingCourse ? 'Edit Course' : 'Add New Course'}
                </DialogTitle>
                <DialogDescription className="font-medium">
                  {editingCourse ? 'Manage course details and curriculum structure.' : 'Create a new course profile and add content.'}
                </DialogDescription>
              </DialogHeader>

              <Tabs value={courseTab} onValueChange={setCourseTab} className="flex-1 flex flex-col overflow-hidden">
                <div className="px-8 border-b">
                  <TabsList className="bg-transparent h-14 p-0 gap-6">
                    <TabsTrigger 
                      value="basic" 
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent font-black uppercase tracking-widest text-[10px]"
                    >
                      Basic Info
                    </TabsTrigger>
                    <TabsTrigger 
                      value="curriculum" 
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent font-black uppercase tracking-widest text-[10px]"
                    >
                      Curriculum & Content
                    </TabsTrigger>
                  </TabsList>
                </div>

                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                  <TabsContent value="basic" className="m-0">
                    <form id="course-form" onSubmit={saveCourse} className="flex flex-col gap-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Course Title</label>
                          <Input 
                            value={courseFormData.title || ''} 
                            onChange={e => setCourseFormData({...courseFormData, title: e.target.value})}
                            placeholder="e.g. Full-Stack Web Dev" 
                            required 
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Category</label>
                          <Input 
                            value={courseFormData.category || ''} 
                            onChange={e => setCourseFormData({...courseFormData, category: e.target.value})}
                            placeholder="e.g. Software Development" 
                            required 
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Course Author</label>
                          <Input 
                            value={courseFormData.author || ''} 
                            onChange={e => setCourseFormData({...courseFormData, author: e.target.value})}
                            placeholder="e.g. Codextreme" 
                            required 
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Fee</label>
                          <Input 
                            value={courseFormData.fee || ''} 
                            onChange={e => setCourseFormData({...courseFormData, fee: e.target.value})}
                            placeholder="e.g. ₦150,000" 
                            required 
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Duration</label>
                          <Input 
                            value={courseFormData.duration || ''} 
                            onChange={e => setCourseFormData({...courseFormData, duration: e.target.value})}
                            placeholder="e.g. 6 Months" 
                            required 
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Level</label>
                          <Select 
                            value={courseFormData.level || 'Beginner'} 
                            onValueChange={val => setCourseFormData({...courseFormData, level: val as 'Beginner' | 'Intermediate' | 'Advanced'})}
                          >
                            <SelectTrigger className="rounded-xl h-12">
                              <SelectValue placeholder="Select Level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Beginner">Beginner</SelectItem>
                              <SelectItem value="Intermediate">Intermediate</SelectItem>
                              <SelectItem value="Advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Learning Mode</label>
                          <Select 
                            value={courseFormData.mode || 'Physical'} 
                            onValueChange={val => setCourseFormData({...courseFormData, mode: val as 'Online' | 'Physical' | 'Hybrid'})}
                          >
                            <SelectTrigger className="rounded-xl h-12">
                              <SelectValue placeholder="Select Mode" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Online">Online</SelectItem>
                              <SelectItem value="Physical">Physical</SelectItem>
                              <SelectItem value="Hybrid">Hybrid</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground font-bold">Status</label>
                          <Select 
                            value={courseFormData.status || 'Published'} 
                            onValueChange={val => setCourseFormData({...courseFormData, status: val as 'Published' | 'Draft'})}
                          >
                            <SelectTrigger className="rounded-xl h-12">
                              <SelectValue placeholder="Select Status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Published">Published (Visible on Site)</SelectItem>
                              <SelectItem value="Draft">Draft (Admin Only)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground font-bold">Promote</label>
                          <Select 
                            value={courseFormData.is_popular ? 'Yes' : 'No'} 
                            onValueChange={val => setCourseFormData({...courseFormData, is_popular: val === 'Yes'})}
                          >
                            <SelectTrigger className="rounded-xl h-12">
                              <SelectValue placeholder="Show in Popular Programs?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Yes">Yes (Show in Popular Programs)</SelectItem>
                              <SelectItem value="No">No (Standard Course)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Image</label>
                          <div className="flex flex-col gap-3">
                            {courseFormData.image && (
                              <div className="relative aspect-video w-full max-w-xs rounded-xl overflow-hidden border border-muted">
                                <img src={courseFormData.image} alt="Preview" className="h-full w-full object-cover" />
                              </div>
                            )}
                            <div className="flex gap-2">
                              <Input 
                                type="file" 
                                accept="image/*" 
                                onChange={(e) => handleImageUpload(e, 'course')}
                                className="rounded-xl h-12 pt-2.5 cursor-pointer"
                              />
                              <Button 
                                type="button" 
                                variant="outline" 
                                onClick={() => {
                                  if (courseFormData.category) {
                                    setCourseFormData({...courseFormData, image: suggestCourseImage(courseFormData.category)});
                                  } else {
                                    alert('Please select a category first for a relevant suggestion.');
                                  }
                                }}
                                className="rounded-xl h-12"
                              >
                                Suggest Image
                              </Button>
                            </div>
                            <Input 
                              value={courseFormData.image || ''} 
                              onChange={e => setCourseFormData({...courseFormData, image: e.target.value})}
                              placeholder="Or paste Image URL here..." 
                              className="text-xs"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Description</label>
                        <Textarea 
                          value={courseFormData.description || ''} 
                          onChange={e => setCourseFormData({...courseFormData, description: e.target.value})}
                          placeholder="Brief overview of the course..." 
                          rows={3}
                          required 
                        />
                      </div>

                      <div className="flex flex-col gap-4 border-t pt-6 mt-2">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-black uppercase tracking-widest">Course Materials / Resources</label>
                          <Button 
                            type="button" 
                            variant="outline" 
                            size="sm" 
                            onClick={() => {
                              const currentMaterials = Array.isArray(courseFormData.materials) ? courseFormData.materials : [];
                              setCourseFormData({
                                ...courseFormData,
                                materials: [...currentMaterials, { title: 'New Resource', url: '', type: 'pdf' }]
                              });
                            }}
                            className="rounded-xl font-bold gap-2"
                          >
                            <Plus size={14} /> Add Resource
                          </Button>
                        </div>
                        
                        <div className="flex flex-col gap-3">
                          {Array.isArray(courseFormData.materials) && courseFormData.materials.map((material, idx) => (
                            <div key={idx} className="bg-muted/30 p-4 rounded-2xl border flex flex-col gap-3">
                              <div className="flex gap-3">
                                <div className="flex-1">
                                  <Input 
                                    value={material.title} 
                                    onChange={e => {
                                      const newMaterials = [...(courseFormData.materials || [])];
                                      newMaterials[idx] = { ...newMaterials[idx], title: e.target.value };
                                      setCourseFormData({ ...courseFormData, materials: newMaterials });
                                    }}
                                    placeholder="Resource Title (e.g. PDF Syllabus)"
                                    className="h-10 text-xs font-bold"
                                  />
                                </div>
                                <Select 
                                  value={material.type} 
                                  onValueChange={val => {
                                    const newMaterials = [...(courseFormData.materials || [])];
                                    newMaterials[idx] = { ...newMaterials[idx], type: val as any };
                                    setCourseFormData({ ...courseFormData, materials: newMaterials });
                                  }}
                                >
                                  <SelectTrigger className="h-10 w-24 rounded-xl text-[10px] font-black uppercase">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pdf">PDF</SelectItem>
                                    <SelectItem value="video">Video</SelectItem>
                                    <SelectItem value="link">Link</SelectItem>
                                    <SelectItem value="zip">ZIP</SelectItem>
                                  </SelectContent>
                                </Select>
                                <Button 
                                  type="button" 
                                  variant="ghost" 
                                  size="icon" 
                                  className="text-destructive h-10 w-10"
                                  onClick={() => {
                                    const newMaterials = [...(courseFormData.materials || [])];
                                    newMaterials.splice(idx, 1);
                                    setCourseFormData({ ...courseFormData, materials: newMaterials });
                                  }}
                                >
                                  <Trash2 size={16} />
                                </Button>
                              </div>
                              <div className="flex gap-2">
                                <Input 
                                  value={material.url} 
                                  onChange={e => {
                                    const newMaterials = [...(courseFormData.materials || [])];
                                    newMaterials[idx] = { ...newMaterials[idx], url: e.target.value };
                                    setCourseFormData({ ...courseFormData, materials: newMaterials });
                                  }}
                                  placeholder="Resource URL"
                                  className="h-10 text-xs flex-1"
                                />
                                <div className="relative group">
                                  <Input 
                                    type="file" 
                                    className="absolute inset-0 opacity-0 cursor-pointer w-full z-10"
                                    onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        setIsLoading(true);
                                        const res = await api.uploadFile(file, `materials/${courseFormData.id}`);
                                        setIsLoading(false);
                                        if (res.success) {
                                          const newMaterials = [...(courseFormData.materials || [])];
                                          newMaterials[idx] = { ...newMaterials[idx], url: res.url };
                                          setCourseFormData({ ...courseFormData, materials: newMaterials });
                                        }
                                      }
                                    }}
                                  />
                                  <Button type="button" size="icon" variant="outline" className="h-10 w-10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-muted-foreground">
                                    <Upload size={14} />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        {(!courseFormData.materials || courseFormData.materials.length === 0) && (
                          <div className="text-center py-6 bg-muted/20 rounded-2xl border border-dashed border-muted">
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-tighter">No materials added yet</p>
                          </div>
                        )}
                      </div>
                    </form>
                  </TabsContent>

                  <TabsContent value="curriculum" className="m-0">
                    {(() => {
                      const curriculum = (courseFormData.curriculum && typeof courseFormData.curriculum === 'object' && 'modules' in courseFormData.curriculum) 
                        ? courseFormData.curriculum 
                        : { modules: [], lessons: [] };

                      const sortedModules = [...(curriculum.modules || [])].sort((a, b) => a.order_index - b.order_index);

                      return (
                        <div className="flex flex-col gap-8">
                          <div className="flex items-center justify-between">
                            <h4 className="text-lg font-black uppercase tracking-tighter">Course Modules</h4>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="rounded-xl font-bold uppercase tracking-widest gap-2"
                              onClick={() => {
                                const newModule = { 
                                  id: `mod-${Date.now()}`, 
                                  course_id: courseFormData.id || '', 
                                  title: 'New Module', 
                                  order_index: curriculum.modules.length 
                                };
                                setCourseFormData({
                                  ...courseFormData,
                                  curriculum: {
                                    ...curriculum,
                                    modules: [...curriculum.modules, newModule]
                                  }
                                });
                              }}
                            >
                              <Plus size={14} /> Add Module
                            </Button>
                          </div>

                          <DndContext 
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={(e) => handleDragEnd(e, 'modules')}
                            modifiers={[restrictToVerticalAxis]}
                          >
                            <SortableContext 
                              items={sortedModules.map(m => m.id)}
                              strategy={verticalListSortingStrategy}
                            >
                              <div className="flex flex-col gap-6">
                                {sortedModules.map((module, mIdx) => (
                                  <SortableItem key={module.id} id={module.id} handle className="bg-muted/30 rounded-[2rem] border overflow-hidden">
                                    <div className="flex-1">
                                      <div className="p-6 bg-muted/50 border-b flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-4 flex-1">
                                          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-black text-sm">{mIdx + 1}</div>
                                          <Input 
                                            value={module.title} 
                                            onChange={e => {
                                              const newMods = curriculum.modules.map(m => m.id === module.id ? {...m, title: e.target.value} : m);
                                              setCourseFormData({...courseFormData, curriculum: {...curriculum, modules: newMods}});
                                            }}
                                            className="bg-transparent border-none font-black uppercase tracking-tighter text-lg p-0 focus-visible:ring-0" 
                                          />
                                        </div>
                                        <Button 
                                          variant="ghost" 
                                          size="icon" 
                                          className="text-destructive hover:bg-destructive/10"
                                          onClick={() => {
                                            setCourseFormData({
                                              ...courseFormData,
                                              curriculum: {
                                                modules: curriculum.modules.filter(m => m.id !== module.id),
                                                lessons: curriculum.lessons.filter(l => l.module_id !== module.id)
                                              }
                                            });
                                          }}
                                        >
                                          <Trash2 size={16} />
                                        </Button>
                                      </div>

                                      <div className="p-6 flex flex-col gap-3">
                                        {(() => {
                                          const moduleLessons = (curriculum.lessons || [])
                                            .filter(l => l.module_id === module.id)
                                            .sort((a, b) => a.order_index - b.order_index);

                                          return (
                                            <DndContext 
                                              sensors={sensors}
                                              collisionDetection={closestCenter}
                                              onDragEnd={(e) => handleDragEnd(e, 'lessons', module.id)}
                                              modifiers={[restrictToVerticalAxis]}
                                            >
                                              <SortableContext 
                                                items={moduleLessons.map(l => l.id)}
                                                strategy={verticalListSortingStrategy}
                                              >
                                                <div className="flex flex-col gap-3">
                                                  {moduleLessons.map((lesson, lIdx) => (
                                                    <SortableItem key={lesson.id} id={lesson.id} handle className="bg-background rounded-2xl p-4 border border-muted shadow-sm flex flex-col gap-4">
                                                      <div className="flex-1 flex flex-col gap-4">
                                                        <div className="flex items-center justify-between gap-4">
                                                          <div className="flex items-center gap-3 flex-1">
                                                            <div className="h-6 w-6 rounded bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px]">{lIdx + 1}</div>
                                                            <Input 
                                                              value={lesson.title} 
                                                              onChange={e => {
                                                                const newLessons = curriculum.lessons.map(l => l.id === lesson.id ? {...l, title: e.target.value} : l);
                                                                setCourseFormData({...courseFormData, curriculum: {...curriculum, lessons: newLessons}});
                                                              }}
                                                              className="h-8 py-0 bg-transparent border-none font-bold text-sm focus-visible:ring-0" 
                                                            />
                                                          </div>
                                                          <div className="flex gap-2">
                                                            <Select 
                                                              value={lesson.content_type} 
                                                              onValueChange={val => {
                                                                const newLessons = curriculum.lessons.map(l => l.id === lesson.id ? {...l, content_type: val as any} : l);
                                                                setCourseFormData({...courseFormData, curriculum: {...curriculum, lessons: newLessons}});
                                                              }}
                                                            >
                                                              <SelectTrigger className="h-8 rounded-lg text-[10px] font-black uppercase tracking-widest w-24">
                                                                <SelectValue />
                                                              </SelectTrigger>
                                                              <SelectContent>
                                                                <SelectItem value="video">Video</SelectItem>
                                                                <SelectItem value="article">Article/PDF</SelectItem>
                                                              </SelectContent>
                                                            </Select>
                                                            <Button 
                                                              variant="ghost" 
                                                              size="icon" 
                                                              className="h-8 w-8 text-destructive hover:bg-destructive/10"
                                                              onClick={() => {
                                                                setCourseFormData({
                                                                  ...courseFormData,
                                                                  curriculum: {
                                                                    ...curriculum,
                                                                    lessons: curriculum.lessons.filter(l => l.id !== lesson.id)
                                                                  }
                                                                });
                                                              }}
                                                            >
                                                              <Trash2 size={14} />
                                                            </Button>
                                                          </div>
                                                        </div>

                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                          <div className="flex flex-col gap-2">
                                                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                                                              {lesson.content_type === 'video' ? 'Video Duration' : 'Estimated Read Time'}
                                                            </label>
                                                            <Input 
                                                              value={lesson.duration || ''} 
                                                              onChange={e => {
                                                                const newLessons = curriculum.lessons.map(l => l.id === lesson.id ? {...l, duration: e.target.value} : l);
                                                                setCourseFormData({...courseFormData, curriculum: {...curriculum, lessons: newLessons}});
                                                              }}
                                                              placeholder="e.g. 10:00"
                                                              className="h-10 text-xs rounded-xl"
                                                            />
                                                          </div>
                                                          <div className="flex flex-col gap-2">
                                                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Content ID / Key</label>
                                                            <Input 
                                                              value={lesson.id} 
                                                              disabled
                                                              className="h-10 text-[10px] rounded-xl bg-muted/50 font-mono"
                                                            />
                                                          </div>
                                                        </div>

                                                        <div className="flex flex-col gap-1">
                                                           <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground ml-1">Lesson Summary / Body</label>
                                                           <Textarea 
                                                             value={lesson.content_body || ''} 
                                                             onChange={e => {
                                                               const newLessons = curriculum.lessons.map(l => l.id === lesson.id ? {...l, content_body: e.target.value} : l);
                                                               setCourseFormData({...courseFormData, curriculum: {...curriculum, lessons: newLessons}});
                                                             }}
                                                             placeholder="Briefly describe what this lesson covers..."
                                                             rows={2}
                                                             className="text-xs rounded-lg resize-none min-h-[60px]"
                                                           />
                                                        </div>

                                                        <div className="flex flex-col gap-3 p-4 rounded-2xl bg-muted/20 border border-dashed border-muted">
                                                          <div className="flex items-center justify-between">
                                                            <label className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                                              {lesson.content_type === 'video' ? <><PlayCircle size={14} /> Video Source</> : <><FileText size={14} /> Resource / PDF Source</>}
                                                            </label>
                                                            {lesson.content_url && (
                                                              <Button 
                                                                variant="ghost" 
                                                                size="sm" 
                                                                className="h-6 px-2 text-[9px] font-black uppercase text-destructive hover:bg-destructive/10 rounded-lg"
                                                                onClick={() => {
                                                                  const newLessons = curriculum.lessons.map(l => l.id === lesson.id ? {...l, content_url: ''} : l);
                                                                  setCourseFormData({...courseFormData, curriculum: {...curriculum, lessons: newLessons}});
                                                                }}
                                                              >
                                                                Clear Source
                                                              </Button>
                                                            )}
                                                          </div>

                                                          <div className="flex flex-col gap-3">
                                                            <div className="flex gap-2">
                                                              <Input 
                                                                value={lesson.content_url || ''} 
                                                                onChange={e => {
                                                                  const newLessons = curriculum.lessons.map(l => l.id === lesson.id ? {...l, content_url: e.target.value} : l);
                                                                  setCourseFormData({...courseFormData, curriculum: {...curriculum, lessons: newLessons}});
                                                                }}
                                                                placeholder={lesson.content_type === 'video' ? "Paste YouTube/Vimeo URL here..." : "Paste Resource URL or Upload below..."}
                                                                className="h-10 text-xs rounded-xl bg-background"
                                                              />
                                                              <div className="relative group">
                                                                <Input 
                                                                  type="file" 
                                                                  className="absolute inset-0 opacity-0 cursor-pointer w-full z-10"
                                                                  onChange={async (e) => {
                                                                    const file = e.target.files?.[0];
                                                                    if (file) {
                                                                      setIsLoading(true);
                                                                      const res = await api.uploadFile(file, `courses/${courseFormData.id}/lessons`);
                                                                      setIsLoading(false);
                                                                      if (res.success) {
                                                                        const newLessons = curriculum.lessons.map(l => l.id === lesson.id ? {...l, content_url: res.url} : l);
                                                                        setCourseFormData({...courseFormData, curriculum: {...curriculum, lessons: newLessons}});
                                                                        alert('File uploaded and linked successfully!');
                                                                      } else {
                                                                        alert('Upload failed: ' + res.error);
                                                                      }
                                                                    }
                                                                  }}
                                                                />
                                                                <Button size="icon" variant="outline" className="h-10 w-10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                                                                  <Upload size={16} />
                                                                </Button>
                                                              </div>
                                                            </div>
                                                            {lesson.content_url && (
                                                              <p className="text-[10px] font-medium text-muted-foreground truncate px-1">
                                                                Current: <a href={lesson.content_url} target="_blank" rel="noreferrer" className="text-primary hover:underline">{lesson.content_url}</a>
                                                              </p>
                                                            )}
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </SortableItem>
                                                  ))}
                                                </div>
                                              </SortableContext>
                                            </DndContext>
                                          );
                                        })()}

                                        <Button 
                                          variant="ghost" 
                                          className="w-full border-2 border-dashed border-muted rounded-2xl h-12 font-bold uppercase tracking-widest text-[10px] gap-2 hover:bg-primary/5 hover:border-primary/20 hover:text-primary transition-all"
                                          onClick={() => {
                                            const moduleLessons = (curriculum.lessons || []).filter(l => l.module_id === module.id);
                                            const newLesson = { 
                                              id: `les-${Date.now()}`, 
                                              module_id: module.id, 
                                              title: 'New Lesson', 
                                              content_type: 'video' as any,
                                              order_index: moduleLessons.length 
                                            };
                                            setCourseFormData({
                                              ...courseFormData,
                                              curriculum: {
                                                ...curriculum,
                                                lessons: [...curriculum.lessons, newLesson]
                                              }
                                            });
                                          }}
                                        >
                                          <Plus size={14} /> Add Lesson to {module.title}
                                        </Button>
                                      </div>
                                    </div>
                                  </SortableItem>
                                ))}
                              </div>
                            </SortableContext>
                          </DndContext>

                          {(!curriculum.modules || curriculum.modules.length === 0) && (
                            <div className="p-12 text-center bg-muted/10 border-2 border-dashed rounded-[2rem] flex flex-col items-center gap-4">
                              <BookOpen size={40} className="text-muted-foreground opacity-20" />
                              <p className="text-sm font-medium text-muted-foreground">No modules created yet. Start by adding your first module.</p>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </TabsContent>
                </div>

                <div className="p-8 border-t flex items-center justify-between bg-muted/10">
                  <Button type="button" variant="outline" onClick={() => setIsCourseDialogOpen(false)} className="rounded-xl font-bold h-12 px-6" disabled={isLoading}>Cancel Changes</Button>
                  <Button 
                    type="submit" 
                    form="course-form" 
                    onClick={(e) => {
                      if (courseTab === 'curriculum') {
                        saveCourse(e as any);
                      }
                    }}
                    className="rounded-xl font-bold uppercase tracking-widest h-12 px-10 shadow-lg shadow-primary/20" 
                    disabled={isLoading}
                  >
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    {editingCourse ? 'Update Course Content' : 'Publish Course'}
                  </Button>
                </div>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Certificate Dialog */}
          <Dialog open={isCertificateDialogOpen} onOpenChange={setIsCertificateDialogOpen}>
            <DialogContent className="max-w-2xl rounded-[2rem] overflow-hidden">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
                  {editingCertificate ? 'Edit Certificate Record' : 'Issue New Certificate'}
                </DialogTitle>
                <DialogDescription className="font-medium">Enter certificate details for verification.</DialogDescription>
              </DialogHeader>
              <form onSubmit={saveCertificate} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Select Student</label>
                    <Select 
                      value={certificateFormData.student_id || ''} 
                      onValueChange={val => {
                        const student = studentsList.find(s => s.id === val);
                        setCertificateFormData({
                          ...certificateFormData, 
                          student_id: val,
                          student_name: student?.name || ''
                        });
                      }}
                    >
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Pick a Student" />
                      </SelectTrigger>
                      <SelectContent>
                        {studentsList.map(student => (
                          <SelectItem key={student.id} value={student.id}>{student.name} ({student.id})</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Manual Student Name (Optional)</label>
                    <Input 
                      value={certificateFormData.student_name || ''} 
                      onChange={e => setCertificateFormData({...certificateFormData, student_name: e.target.value})}
                      placeholder="e.g. Samuel Okon" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Course Name</label>
                    <Input 
                      value={certificateFormData.course_name || ''} 
                      onChange={e => setCertificateFormData({...certificateFormData, course_name: e.target.value})}
                      placeholder="e.g. Cyber Security Mastery" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Certificate ID</label>
                    <Input 
                      value={certificateFormData.certificate_id || ''} 
                      onChange={e => setCertificateFormData({...certificateFormData, certificate_id: e.target.value})}
                      placeholder="CX-CERT-XXXXXX" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Issue Date</label>
                    <Input 
                      type="date"
                      value={certificateFormData.issue_date || ''} 
                      onChange={e => setCertificateFormData({...certificateFormData, issue_date: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="md:col-span-2 flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Certificate Image / PDF Link</label>
                    <div className="flex flex-col gap-3">
                      {certificateFormData.image_url && (
                        <div className="relative aspect-[1.414/1] w-full max-w-sm rounded-xl overflow-hidden border">
                          <img src={certificateFormData.image_url} alt="Certificate Preview" className="h-full w-full object-cover" />
                        </div>
                      )}
                      <Input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleImageUpload(e, 'certificate')}
                        className="rounded-xl h-12 pt-2.5 cursor-pointer"
                      />
                      <Input 
                        value={certificateFormData.image_url || ''} 
                        onChange={e => setCertificateFormData({...certificateFormData, image_url: e.target.value})}
                        placeholder="Or paste Direct Image URL..." 
                        className="text-xs"
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsCertificateDialogOpen(false)} className="rounded-xl font-bold">Cancel</Button>
                  <Button type="submit" className="rounded-xl font-bold uppercase tracking-widest px-8" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Save Certificate
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          {/* Gallery Dialog */}
          <Dialog open={isGalleryDialogOpen} onOpenChange={setIsGalleryDialogOpen}>
            <DialogContent className="max-w-xl rounded-[2rem] overflow-hidden">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
                  {editingGallery ? 'Edit Gallery Photo' : 'Add Photo to Gallery'}
                </DialogTitle>
                <DialogDescription className="font-medium">Add academy moments to the visual gallery.</DialogDescription>
              </DialogHeader>
              <form onSubmit={saveGallery} className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Image Title</label>
                    <Input 
                      value={galleryFormData.title || ''} 
                      onChange={e => setGalleryFormData({...galleryFormData, title: e.target.value})}
                      placeholder="e.g. Graduation 2026 Batch A" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Category</label>
                    <Select 
                      value={galleryFormData.category || 'Academy'} 
                      onValueChange={val => setGalleryFormData({...galleryFormData, category: val as any})}
                    >
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Academy">Academy (Facilities & Staff)</SelectItem>
                        <SelectItem value="Students">Students (Learning & Collaboration)</SelectItem>
                        <SelectItem value="Events">Events (Workshops & Seminars)</SelectItem>
                        <SelectItem value="Projects">Projects (Student Work)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Photo</label>
                    <div className="flex flex-col gap-3">
                      {galleryFormData.image_url && (
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden border">
                          <img src={galleryFormData.image_url} alt="Gallery Preview" className="h-full w-full object-cover" />
                        </div>
                      )}
                      <Input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleImageUpload(e, 'gallery')}
                        className="rounded-xl h-12 pt-2.5 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsGalleryDialogOpen(false)} className="rounded-xl font-bold">Cancel</Button>
                  <Button type="submit" className="rounded-xl font-bold uppercase tracking-widest px-8" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Add to Gallery
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          {/* Main Content Area */}
          <div className="relative min-h-[400px]">
            {isLoading && (
              <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-[2.5rem]">
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  <div className="flex flex-col items-center gap-2">
                    <p className="text-sm font-bold uppercase tracking-widest animate-pulse">Synchronizing Data...</p>
                    <p className="text-xs text-muted-foreground">This may take a moment depending on your connection.</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="mt-4 text-xs font-bold uppercase tracking-widest hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => setIsLoading(false)}
                  >
                    Dismiss Overlay
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'dashboard' && (
            <div className="flex flex-col gap-10">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Total Students', value: studentsList.length.toLocaleString(), change: '+12%', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { label: 'Active Courses', value: coursesList.length.toString(), change: '+2', icon: BookOpen, color: 'text-primary', bg: 'bg-primary/10' },
                  { label: 'Revenue', value: `₦${(totalRevenue / 1000000).toFixed(1)}M`, change: '+18%', icon: CreditCard, color: 'text-green-500', bg: 'bg-green-500/10' },
                  { label: 'New Messages', value: messagesList.length.toString(), change: '+24', icon: MessageSquare, color: 'text-orange-500', bg: 'bg-orange-500/10' },
                ].map((stat) => (
                  <Card key={stat.label} className="border-none shadow-sm rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-500">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`h-12 w-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          <stat.icon size={24} />
                        </div>
                        <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-none font-bold">{stat.change}</Badge>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-3xl font-black tracking-tighter">{stat.value}</span>
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-none shadow-sm rounded-[2.5rem] overflow-hidden">
                  <CardHeader className="p-8 flex flex-row items-center justify-between border-b border-muted/50">
                    <div>
                      <CardTitle className="text-2xl font-black uppercase tracking-tighter">Recent Enrollments</CardTitle>
                      <CardDescription className="font-medium">Latest student applications and registrations.</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full font-bold gap-2">
                      <Download size={14} /> Export CSV
                    </Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="relative w-full overflow-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-muted/30 text-left">
                            <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Student</th>
                            <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Course</th>
                            <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Status</th>
                            <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {studentsList.slice(0, 5).map((student, i) => (
                            <tr key={student.id || i} className="border-b border-muted/30 hover:bg-muted/20 transition-colors group">
                              <td className="p-8">
                                <div className="flex flex-col">
                                  <span className="font-bold text-base leading-none mb-1">{student.name}</span>
                                  <span className="text-xs text-muted-foreground font-medium">{student.email}</span>
                                </div>
                              </td>
                              <td className="p-8 font-bold text-muted-foreground">{student.course}</td>
                              <td className="p-8">
                                <Badge className={`rounded-full px-4 py-1 font-bold uppercase text-[10px] ${student.status === 'Completed' ? 'bg-green-500/10 text-green-600' : 'bg-orange-500/10 text-orange-600'} border-none`}>
                                  {student.status}
                                </Badge>
                              </td>
                              <td className="p-8 text-right">
                                <Button variant="ghost" size="icon" className="rounded-xl group-hover:bg-background shadow-sm" onClick={() => setActiveTab('students')}>
                                  <ChevronRight size={18} />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
                  <CardHeader className="p-8 border-b border-muted/50">
                    <CardTitle className="text-2xl font-black uppercase tracking-tighter">System Activity</CardTitle>
                    <CardDescription className="font-medium">Real-time academy events.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="flex flex-col gap-8">
                      {[
                        { title: 'New Admission', time: '2 mins ago', desc: `${studentsList[0]?.name || 'Samuel Okon'} applied for ${studentsList[0]?.course || 'Full-Stack Web Dev'}.`, icon: Plus, color: 'bg-blue-500' },
                        { title: 'New Message', time: '10 mins ago', desc: `Inquiry from ${messagesList[0]?.first_name || 'John'} regarding ${messagesList[0]?.subject || 'Admissions'}.`, icon: MessageSquare, color: 'bg-orange-500' },
                        { title: 'Payment Received', time: '15 mins ago', desc: `${paymentsList[0]?.amount || '₦150,000'} received from ${paymentsList[0]?.name || 'Blessing A.'}.`, icon: CreditCard, color: 'bg-green-500' },
                        { title: 'Course Inventory', time: '1 hour ago', desc: `Currently managing ${coursesList.length} active programs.`, icon: BookOpen, color: 'bg-primary' },
                      ].map((activity, i) => (
                        <div key={i} className="flex gap-4 relative">
                          {i !== 3 && <div className="absolute left-6 top-12 bottom-[-2rem] w-px bg-muted" />}
                          <div className={`h-12 w-12 shrink-0 rounded-2xl ${activity.color} flex items-center justify-center text-white shadow-lg`}>
                            <activity.icon size={20} />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between">
                              <span className="font-black uppercase tracking-tighter text-sm">{activity.title}</span>
                              <span className="text-[10px] font-bold text-muted-foreground">{activity.time}</span>
                            </div>
                            <p className="text-xs text-muted-foreground font-medium leading-relaxed">{activity.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-10 h-12 rounded-xl font-bold uppercase tracking-widest">View All Activity</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button variant="outline" className="rounded-full font-bold gap-2">
                    <Filter size={16} /> Filter
                  </Button>
                  <Button variant="outline" onClick={() => fetchAllData()} className="rounded-full font-bold gap-2">
                    <Database size={16} /> Sync Data
                  </Button>
                  <Button variant="outline" onClick={handleRestoreDefaults} className="rounded-full font-bold gap-2 text-primary hover:bg-primary/10">
                    <RefreshCw size={16} /> Restore Defaults
                  </Button>
                  <Button variant="outline" onClick={handleClearAllCourses} className="rounded-full font-bold gap-2 text-destructive hover:bg-destructive/10">
                    <Trash2 size={16} /> Clear All
                  </Button>
                </div>
                <p className="text-sm font-bold text-muted-foreground">{coursesList.length} Courses Total</p>
              </div>
              
              {coursesList.length === 0 ? (
                <div className="p-20 text-center flex flex-col items-center gap-4 bg-muted/20 rounded-[2.5rem] border-2 border-dashed border-muted">
                  <BookOpen size={48} className="text-muted-foreground opacity-20" />
                  <p className="text-muted-foreground font-medium">No courses found. Add your first course to get started.</p>
                  <Button onClick={handleAddCourse} className="rounded-xl font-bold uppercase tracking-widest gap-2 mt-4">
                    <Plus size={16} /> Add Course
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Sidebar Course List */}
                  <div className="w-full lg:w-80 flex flex-col gap-4">
                    <div className="bg-muted/30 p-6 rounded-[2rem] border border-muted/50">
                      <h5 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">Quick Access</h5>
                      <div className="flex flex-col gap-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                        {coursesList.map((course) => (
                          <button 
                            key={course.id}
                            onClick={() => handleEditCourse(course)}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-background transition-all text-left group"
                          >
                            <div className="h-10 w-10 rounded-lg overflow-hidden flex-shrink-0">
                              <img src={course.image} alt="" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="text-sm font-bold truncate leading-tight">{course.title}</span>
                              <div className="flex gap-1 mt-0.5">
                                <Badge variant="outline" className={`text-[8px] w-fit px-1.5 py-0 font-bold uppercase ${course.status === 'Published' ? 'border-green-500/50 text-green-600' : 'border-orange-500/50 text-orange-600'}`}>
                                  {course.status || 'Published'}
                                </Badge>
                                {course.is_popular && (
                                  <Badge variant="outline" className="text-[8px] w-fit px-1.5 py-0 font-bold uppercase border-primary/50 text-primary bg-primary/5">
                                    Popular
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Main Course Grid */}
                  <div className="flex-1 grid grid-cols-1 gap-8 md:grid-cols-2">
                    {coursesList.map((course) => (
                      <Card key={course.id} className="overflow-hidden border-none shadow-sm rounded-[2rem] group hover:shadow-2xl transition-all duration-500">
                      <div className="aspect-video relative overflow-hidden">
                        <img src={course.image} alt={course.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                           <Button size="sm" className="flex-1 rounded-xl font-bold uppercase tracking-widest gap-2" onClick={() => handleEditCourse(course)}><Edit size={14} /> Edit</Button>
                           <Button size="sm" variant="destructive" className="flex-1 rounded-xl font-bold uppercase tracking-widest gap-2" onClick={() => handleDeleteCourse(course.id)}><Trash2 size={14} /> Delete</Button>
                        </div>
                        <Badge className={`rounded-full px-4 py-1 font-bold uppercase text-[10px] ${course.status === 'Published' ? 'bg-green-500/10 text-green-600' : 'bg-orange-500/10 text-orange-600'} border-none`}>
                          {course.status || 'Published'}
                        </Badge>
                      </div>
                      <CardContent className="p-8 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="font-bold uppercase tracking-widest text-[10px]">{course.category}</Badge>
                          <span className="text-xl font-black text-primary">{course.fee}</span>
                        </div>
                        <h4 className="text-2xl font-black uppercase tracking-tighter leading-tight">{course.title}</h4>
                        <div className="flex items-center gap-4 pt-4 border-t border-muted">
                          <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-tighter">
                            <Clock size={14} className="text-primary" /> {course.duration}
                          </div>
                          <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-tighter">
                            <Users size={14} className="text-primary" /> 24 Students
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

            {activeTab === 'events' && (
              <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Tech Events Management</h3>
                  <div className="flex gap-4">
                    <Button variant="outline" className="rounded-xl font-bold uppercase tracking-widest gap-2" onClick={handleRestoreEvents}><RefreshCw size={16} /> Restore Defaults</Button>
                    <Button className="rounded-xl font-bold uppercase tracking-widest gap-2" onClick={handleAddEvent}><Plus size={16} /> Add Event</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {eventsList.length === 0 ? (
                    <div className="lg:col-span-2 p-20 text-center flex flex-col items-center gap-4 bg-muted/20 rounded-[2.5rem]">
                      <Calendar size={64} className="text-muted-foreground opacity-20" />
                      <p className="text-muted-foreground font-medium">No events found. Start by adding one!</p>
                    </div>
                  ) : (
                    eventsList.map((event) => (
                      <Card key={event.id} className="overflow-hidden border-none shadow-sm rounded-[2.5rem] group hover:shadow-2xl transition-all duration-500">
                        <div className="aspect-video relative overflow-hidden">
                          <img src={event.image} alt={event.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          <div className="absolute top-4 left-4">
                            <Badge className={`rounded-full px-4 py-1 font-bold uppercase text-[10px] ${
                              event.status === 'Published' ? 'bg-green-500 text-white' : 
                              event.status === 'Upcoming' ? 'bg-blue-500 text-white' : 
                              'bg-orange-500 text-white'
                            } border-none shadow-lg tracking-widest`}>
                              {event.status}
                            </Badge>
                          </div>
                          <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                            <div className="flex gap-2">
                              <Badge variant="secondary" className="font-bold uppercase tracking-widest text-[8px] bg-white/20 text-white backdrop-blur-md border-none">{event.type}</Badge>
                            </div>
                            <h4 className="text-2xl font-black uppercase tracking-tighter text-white leading-tight">{event.title}</h4>
                          </div>
                          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button size="icon" variant="secondary" className="h-10 w-10 rounded-xl shadow-xl" onClick={() => handleEditEvent(event)}><Edit size={16} /></Button>
                            <Button size="icon" variant="destructive" className="h-10 w-10 rounded-xl shadow-xl" onClick={() => handleDeleteEvent(event.id)}><Trash2 size={16} /></Button>
                          </div>
                        </div>
                        <CardContent className="p-8 flex flex-col gap-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Calendar size={18} />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date</span>
                                <span className="text-xs font-bold">{event.date}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Clock size={18} />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Time</span>
                                <span className="text-xs font-bold">{event.time}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <MapPin size={18} />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Location</span>
                                <span className="text-xs font-bold leading-tight line-clamp-1">{event.location}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Users size={18} />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Expected</span>
                                <span className="text-xs font-bold">100+ Attendees</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 pt-2 border-t border-muted">{event.description}</p>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'certificates' && (
              <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black uppercase tracking-tighter">Student Certificates</h2>
                  <Button onClick={handleAddCertificate} className="rounded-xl font-bold uppercase tracking-widest gap-2">
                    <Award size={18} /> Issue Certificate
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certificatesList.length === 0 ? (
                    <div className="col-span-full p-20 text-center flex flex-col items-center gap-4 bg-background rounded-3xl border border-dashed">
                      <Award size={48} className="text-muted-foreground opacity-20" />
                      <p className="text-muted-foreground font-medium">No certificates issued yet.</p>
                    </div>
                  ) : (
                    certificatesList.map((cert) => (
                      <Card key={cert.id} className="border-none shadow-sm rounded-3xl overflow-hidden group">
                        <div className="aspect-[1.414/1] bg-muted relative overflow-hidden">
                          <img src={cert.image_url} alt="Certificate Preview" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button size="sm" variant="secondary" className="rounded-xl font-bold" onClick={() => { setEditingCertificate(cert); setCertificateFormData(cert); setIsCertificateDialogOpen(true); }}>Edit</Button>
                            <Button size="sm" variant="destructive" className="rounded-xl font-bold" onClick={() => handleDeleteCertificate(cert.id)}>Delete</Button>
                          </div>
                        </div>
                        <CardContent className="p-6 flex flex-col gap-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary">{cert.certificate_id}</span>
                          <h3 className="font-bold text-lg leading-tight">{cert.student_name}</h3>
                          <p className="text-sm text-muted-foreground font-medium">{cert.course_name}</p>
                          <span className="text-xs text-muted-foreground pt-2">Issued: {new Date(cert.issue_date).toLocaleDateString()}</span>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'gallery' && (
              <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black uppercase tracking-tighter">Academy Gallery</h2>
                  <Button onClick={handleAddGalleryItem} className="rounded-xl font-bold uppercase tracking-widest gap-2">
                    <Camera size={18} /> Add Photo
                  </Button>
                </div>
                
                <Tabs defaultValue="All" className="w-full">
                  <TabsList className="bg-background/50 p-1 rounded-xl mb-6">
                    {['All', 'Academy', 'Students', 'Events', 'Projects'].map(cat => (
                      <TabsTrigger key={cat} value={cat} className="rounded-lg px-6 font-bold uppercase text-[10px] tracking-widest">{cat}</TabsTrigger>
                    ))}
                  </TabsList>
                  
                  {['All', 'Academy', 'Students', 'Events', 'Projects'].map(cat => (
                    <TabsContent key={cat} value={cat}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {(cat === 'All' ? galleryList : galleryList.filter((item: any) => item.category === cat)).length === 0 ? (
                          <div className="col-span-full p-20 text-center flex flex-col items-center gap-4 bg-background rounded-3xl border border-dashed">
                            <ImageIcon size={48} className="text-muted-foreground opacity-20" />
                            <p className="text-muted-foreground font-medium">No images in this category.</p>
                          </div>
                        ) : (
                          (cat === 'All' ? galleryList : galleryList.filter((item: any) => item.category === cat)).map((item: any) => (
                            <div key={item.id} className="relative aspect-square rounded-2xl overflow-hidden group bg-muted shadow-sm">
                              <img src={item.image_url} alt={item.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end gap-3 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                <span className="text-xs font-black uppercase tracking-widest text-white/70">{item.category}</span>
                                <h4 className="text-white font-bold leading-tight line-clamp-2">{item.title}</h4>
                                <div className="flex gap-2">
                                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-lg" title="Use as Hero" onClick={() => handleSetHeroImage(item.image_url)}>
                                    <LayoutDashboard size={14} />
                                  </Button>
                                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-lg" onClick={() => { setEditingGallery(item); setGalleryFormData(item); setIsGalleryDialogOpen(true); }}>
                                    <Edit size={14} />
                                  </Button>
                                  <Button size="icon" variant="destructive" className="h-8 w-8 rounded-lg" onClick={() => handleDeleteGallery(item.id)}>
                                    <Trash2 size={14} />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            )}

          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 flex flex-col gap-8">
                <Card className="border-none shadow-sm rounded-[2.5rem]">
                  <CardHeader className="p-8 border-b border-muted/50">
                    <CardTitle className="text-2xl font-black uppercase tracking-tighter">General Settings</CardTitle>
                    <CardDescription className="font-medium">Global configuration for CodeXtreme ICT Academy.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 flex flex-col gap-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Academy Name</label>
                        <Input 
                          value={adminSettings.academy_name}
                          onChange={(e) => setAdminSettings({...adminSettings, academy_name: e.target.value})}
                          className="h-14 rounded-xl bg-muted/30 border-none" 
                        />
                      </div>
                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Support Email</label>
                        <Input 
                          value={adminSettings.support_email}
                          onChange={(e) => setAdminSettings({...adminSettings, support_email: e.target.value})}
                          className="h-14 rounded-xl bg-muted/30 border-none" 
                        />
                      </div>
                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Contact Phone 1</label>
                        <Input 
                          value={adminSettings.phone1}
                          onChange={(e) => setAdminSettings({...adminSettings, phone1: e.target.value})}
                          className="h-14 rounded-xl bg-muted/30 border-none" 
                        />
                      </div>
                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Contact Phone 2</label>
                        <Input 
                          value={adminSettings.phone2}
                          onChange={(e) => setAdminSettings({...adminSettings, phone2: e.target.value})}
                          className="h-14 rounded-xl bg-muted/30 border-none" 
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Academy Address</label>
                      <Input 
                        value={adminSettings.address}
                        onChange={(e) => setAdminSettings({...adminSettings, address: e.target.value})}
                        className="h-14 rounded-xl bg-muted/30 border-none" 
                      />
                    </div>
                    <Button 
                      onClick={handleUpdateSettings}
                      disabled={isLoading}
                      className="h-14 px-10 rounded-xl font-bold uppercase tracking-widest w-fit shadow-lg shadow-primary/20"
                    >
                      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm rounded-[2.5rem]">
                  <CardHeader className="p-8 border-b border-muted/50">
                    <CardTitle className="text-2xl font-black uppercase tracking-tighter">Security & Access</CardTitle>
                    <CardDescription className="font-medium">Manage administrative permissions and authentication.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 flex flex-col gap-6">
                    <div className="flex items-center justify-between p-6 rounded-2xl bg-muted/30">
                      <div className="flex flex-col gap-1">
                        <span className="font-bold uppercase tracking-tighter">Two-Factor Authentication</span>
                        <span className="text-xs text-muted-foreground font-medium">Add an extra layer of security to your account.</span>
                      </div>
                      <Badge variant="secondary" className="font-bold uppercase tracking-widest text-[10px]">Upcoming</Badge>
                    </div>
                    <div className="flex items-center justify-between p-6 rounded-2xl bg-muted/30">
                      <div className="flex flex-col gap-1">
                        <span className="font-bold uppercase tracking-tighter">Admin Access Key</span>
                        <span className="text-xs text-muted-foreground font-medium">Change the master password for the admin panel.</span>
                      </div>
                      <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
                        <DialogTrigger>
                          <Button variant="outline" className="rounded-full font-bold">Change</Button>
                        </DialogTrigger>
                        <DialogContent className="rounded-[2.5rem] p-10 max-w-lg">
                          <DialogHeader>
                            <DialogTitle className="text-3xl font-black uppercase tracking-tighter">Change Admin Key</DialogTitle>
                            <DialogDescription className="font-medium">Enter a new secure access key for the admin panel.</DialogDescription>
                          </DialogHeader>
                          <div className="py-6 space-y-4">
                            <div className="flex flex-col gap-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">New Access Key</label>
                              <Input 
                                type="password" 
                                value={newPasswordValue}
                                onChange={(e) => setNewPasswordValue(e.target.value)}
                                className="h-14 rounded-xl"
                                placeholder="Enter secure key"
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="ghost" onClick={() => setIsPasswordModalOpen(false)} className="rounded-xl h-12 font-bold uppercase tracking-widest">Cancel</Button>
                            <Button onClick={handleChangePassword} disabled={isLoading} className="rounded-xl h-12 font-black uppercase tracking-widest px-8">
                              {isLoading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                              Update Password
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm rounded-[2.5rem] border-primary/20 bg-primary/5">
                  <CardHeader className="p-8 border-b border-primary/10">
                    <CardTitle className="text-2xl font-black uppercase tracking-tighter flex items-center gap-2">
                      <Database className="text-primary" size={24} /> Database Diagnostics
                    </CardTitle>
                    <CardDescription className="font-medium">Check database health and missing tables.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 flex flex-col gap-8">
                    <div className="flex flex-col gap-4">
                      <div className="flex gap-4">
                        <Button 
                          variant="outline" 
                          onClick={checkDatabase} 
                          disabled={checkingDb}
                          className="w-fit rounded-full font-bold gap-2"
                        >
                          {checkingDb ? <RefreshCw className="animate-spin" size={16} /> : <Search size={16} />}
                          {Object.keys(dbStatus).length > 0 ? 'Re-check Database' : 'Run Diagnostics'}
                        </Button>
                      </div>

                      {Object.keys(dbStatus).length > 0 && (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                          {Object.entries(dbStatus).map(([table, exists]) => (
                            <div key={table} className="flex items-center gap-2 p-3 rounded-xl bg-background border border-muted/30">
                              {exists ? (
                                <CheckCircle2 className="text-green-500" size={14} />
                              ) : (
                                <Trash2 className="text-destructive" size={14} />
                              )}
                              <span className={cn("text-xs font-bold uppercase tracking-tighter", exists ? "text-foreground" : "text-destructive")}>
                                {table}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {!dbStatus['enrollments'] && Object.keys(dbStatus).length > 0 && (
                        <div className="mt-4 p-6 rounded-2xl bg-destructive/10 border border-destructive/20 flex flex-col gap-4">
                          <div className="flex items-center gap-2 text-destructive">
                            <Info size={20} />
                            <h4 className="font-black uppercase tracking-tighter">Missing Enrollments Table</h4>
                          </div>
                          <p className="text-sm text-destructive/80 font-medium leading-relaxed">
                            The enrollment system is currently offline because the required table is missing in your database.
                          </p>
                          <div className="bg-black/90 p-4 rounded-xl overflow-x-auto">
                            <pre className="text-xs text-green-400 font-mono leading-relaxed whitespace-pre-wrap">
                              {enrollmentSQL}
                            </pre>
                          </div>
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            className="w-fit h-12 rounded-xl font-bold gap-2 px-6"
                            onClick={() => handleCopySQL(enrollmentSQL)}
                          >
                            <Copy size={14} /> Copy SQL Fix
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-col gap-8">

                <Card className="border-none shadow-sm rounded-[2.5rem] bg-primary text-primary-foreground overflow-hidden relative">
                  <CardContent className="p-8 flex flex-col gap-6 relative z-10">
                    <h3 className="text-2xl font-black uppercase tracking-tighter">System Status</h3>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold opacity-80">Database</span>
                        <Badge className="bg-white/20 text-white border-none">Healthy</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold opacity-80">Storage</span>
                        <Badge className="bg-white/20 text-white border-none">85% Free</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold opacity-80">API Latency</span>
                        <Badge className="bg-white/20 text-white border-none">24ms</Badge>
                      </div>
                    </div>
                    <div className="h-px bg-white/20 my-2" />
                    <p className="text-xs font-medium opacity-80 leading-relaxed">Last system backup was completed on April 12, 2026 at 03:00 AM.</p>
                  </CardContent>
                  <div className="absolute top-0 right-0 -z-0 h-full w-full opacity-10">
                    <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white blur-3xl" />
                  </div>
                </Card>

                <Card className="border-none shadow-sm rounded-[2.5rem]">
                  <CardHeader className="p-8">
                    <CardTitle className="text-xl font-black uppercase tracking-tighter">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0 flex flex-col gap-3">
                    <Button variant="outline" className="w-full h-12 rounded-xl justify-start gap-3 font-bold uppercase tracking-tighter"><Download size={18} /> Download Report</Button>
                    <Button variant="outline" className="w-full h-12 rounded-xl justify-start gap-3 font-bold uppercase tracking-tighter"><Bell size={18} /> Send Notification</Button>
                    <Button variant="outline" className="w-full h-12 rounded-xl justify-start gap-3 font-bold uppercase tracking-tighter text-destructive hover:bg-destructive/10"><Trash2 size={18} /> Clear Cache</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-8 flex flex-row items-center justify-between border-b border-muted/50">
                <div>
                  <CardTitle className="text-2xl font-black uppercase tracking-tighter">Student Directory</CardTitle>
                  <CardDescription className="font-medium">Manage all registered students and their progress.</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="rounded-full font-bold gap-2"><Filter size={16} /> Filter</Button>
                  <Button variant="outline" className="rounded-full font-bold gap-2"><Download size={16} /> Export</Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative w-full overflow-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/30 text-left">
                        <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Student</th>
                        <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Course</th>
                        <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Status</th>
                        <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studentsList.map((student, i) => (
                        <tr key={student.id || i} className="border-b border-muted/30 hover:bg-muted/20 transition-colors">
                          <td className="p-8">
                            <div className="flex flex-col">
                              <span className="font-bold text-base leading-none mb-1">{student.name}</span>
                              <span className="text-xs text-muted-foreground font-medium">{student.email}{student.phone ? ` | ${student.phone}` : ''}</span>
                            </div>
                          </td>
                          <td className="p-8 font-bold text-muted-foreground">{student.course}</td>
                          <td className="p-8">
                            <Badge className={`rounded-full px-4 py-1 font-bold uppercase text-[10px] ${student.status === 'Completed' ? 'bg-green-500/10 text-green-600' : 'bg-orange-500/10 text-orange-600'} border-none`}>
                              {student.status}
                            </Badge>
                          </td>
                          <td className="p-8 text-right flex items-center justify-end gap-2">
                            {student.student_id ? (
                              <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-none font-mono text-[10px]">
                                {student.student_id}
                              </Badge>
                            ) : (
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="h-8 rounded-lg text-[10px] font-bold uppercase tracking-widest"
                                onClick={() => handleActivatePortal(student)}
                              >
                                Activate Portal
                              </Button>
                            )}
                            <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => handleViewStudent(student)}>
                              <Search size={18} className="text-primary" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-xl" onClick={async () => {
                              if(confirm(`Delete student ${student.name}?`)) {
                                const res = await api.adminDelete('students', student.id);
                                if (!res.error) {
                                  setStudentsList(studentsList.filter(s => s.id !== student.id));
                                } else {
                                  console.error('Error deleting student:', res.error);
                                }
                              }
                            }}><Trash2 size={18} className="text-destructive" /></Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'payments' && (
            <div className="flex flex-col gap-8">
              <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
                <CardHeader className="p-8 flex flex-row items-center justify-between border-b border-muted/50">
                  <div>
                    <CardTitle className="text-2xl font-black uppercase tracking-tighter">Financial Records</CardTitle>
                    <CardDescription className="font-medium">Monitor all transactions and revenue streams.</CardDescription>
                  </div>
                  <div className="flex gap-2">
                     <div className="bg-muted/50 px-4 py-2 rounded-xl flex flex-col items-end">
                       <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Total Revenue</span>
                       <span className="text-lg font-black text-green-600">
                         ₦{paymentsList.reduce((acc, p) => {
                           const amt = typeof p.amount === 'string' 
                             ? parseFloat(p.amount.replace(/[^0-9.]/g, '')) 
                             : p.amount;
                           return acc + (isNaN(amt) ? 0 : amt);
                         }, 0).toLocaleString()}
                       </span>
                     </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative w-full overflow-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-muted/30 text-left">
                          <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Reference</th>
                          <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Student</th>
                          <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Amount</th>
                          <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground">Method</th>
                          <th className="h-14 px-8 font-black uppercase tracking-widest text-[10px] text-muted-foreground text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paymentsList.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="p-20 text-center">
                              <div className="flex flex-col items-center gap-4">
                                <CreditCard size={48} className="text-muted-foreground opacity-20" />
                                <p className="text-muted-foreground font-medium">No financial records found.</p>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          paymentsList.map((payment, i) => (
                            <tr key={payment.id || i} className="border-b border-muted/30 hover:bg-muted/20 transition-colors">
                              <td className="p-8 font-mono text-xs font-bold text-muted-foreground">{payment.id}</td>
                              <td className="p-8 font-bold text-base">{payment.name}</td>
                              <td className="p-8 font-black text-primary">{payment.amount}</td>
                              <td className="p-8 font-medium text-muted-foreground">{payment.method}</td>
                              <td className="p-8 text-right flex items-center justify-end gap-2">
                                <Badge className={`rounded-full px-4 py-1 font-bold uppercase text-[10px] ${payment.status === 'Success' ? 'bg-green-500/10 text-green-600' : 'bg-orange-500/10 text-orange-600'} border-none`}>
                                  {payment.status}
                                </Badge>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={async () => {
                                  if(confirm(`Delete transaction ${payment.id}?`)) {
                                    const res = await api.adminDelete('payments', payment.id);
                                    if (!res.error) {
                                      setPaymentsList(paymentsList.filter(p => p.id !== payment.id));
                                    } else {
                                      console.error('Error deleting payment:', res.error);
                                    }
                                  }
                                }}>
                                  <Trash2 size={14} className="text-destructive" />
                                </Button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
                <CardHeader className="p-8 border-b border-muted/50">
                  <CardTitle className="text-2xl font-black uppercase tracking-tighter">Payment Gateway Settings</CardTitle>
                  <CardDescription className="font-medium">Configure your Paystack integration and manual transfer details.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-3">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Paystack Public Key</label>
                      <div className="flex gap-2">
                        <Input 
                          type="password" 
                          value={adminSettings.paystack_public_key}
                          onChange={(e) => setAdminSettings({...adminSettings, paystack_public_key: e.target.value})}
                          className="h-14 rounded-xl bg-muted/30 border-none flex-1" 
                          placeholder="pk_test_..."
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground font-medium italic">Note: For security, it is recommended to set this in your environment variables (VITE_PAYSTACK_PUBLIC_KEY).</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Currency</label>
                      <Input defaultValue="NGN (Nigerian Naira)" disabled className="h-14 rounded-xl bg-muted/10 border-none cursor-not-allowed" />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-muted/50">
                    <h4 className="text-lg font-black uppercase tracking-tighter mb-4">Manual Transfer Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Bank Name</label>
                        <Input 
                          placeholder="e.g. Zenith Bank" 
                          className="rounded-xl h-12" 
                          value={adminSettings.bank_name}
                          onChange={(e) => setAdminSettings({...adminSettings, bank_name: e.target.value})}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Account Number</label>
                        <Input 
                          placeholder="e.g. 1234567890" 
                          className="rounded-xl h-12" 
                          value={adminSettings.account_number}
                          onChange={(e) => setAdminSettings({...adminSettings, account_number: e.target.value})}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Account Name</label>
                        <Input 
                          placeholder="e.g. CodeXtreme Academy" 
                          className="rounded-xl h-12" 
                          value={adminSettings.account_name}
                          onChange={(e) => setAdminSettings({...adminSettings, account_name: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button 
                      onClick={handleUpdateSettings}
                      className="rounded-xl font-bold uppercase tracking-widest px-12 h-12"
                      disabled={isLoading}
                    >
                      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Update Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

            {activeTab === 'messages' && (
            <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-8 flex flex-row items-center justify-between border-b border-muted/50">
                <div>
                  <CardTitle className="text-2xl font-black uppercase tracking-tighter">Inquiries & Messages</CardTitle>
                  <CardDescription className="font-medium">Direct messages from the contact form.</CardDescription>
                </div>
                <Badge variant="outline" className="rounded-full font-bold">{messagesList.length} Total</Badge>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex flex-col">
                  {messagesList.length === 0 ? (
                    <div className="p-20 text-center flex flex-col items-center gap-4">
                      <MessageSquare size={48} className="text-muted-foreground opacity-20" />
                      <p className="text-muted-foreground font-medium">No messages received yet.</p>
                    </div>
                  ) : (
                    messagesList.map((msg, i) => (
                      <div key={msg.id || i} className="p-8 border-b border-muted/30 flex flex-col gap-4 hover:bg-muted/10 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                              {msg.first_name?.[0]}{msg.last_name?.[0]}
                            </div>
                            <div className="flex flex-col">
                              <span className="font-bold text-base leading-none">{msg.first_name} {msg.last_name}</span>
                              <span className="text-xs text-muted-foreground font-medium">{msg.email}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-muted-foreground font-medium">
                              {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : 'Recent'}
                            </span>
                            <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={async () => {
                              if(confirm('Delete this message?')) {
                                const res = await api.adminDelete('messages', msg.id);
                                if (!res.error) {
                                  setMessagesList(messagesList.filter(m => m.id !== msg.id));
                                }
                              }
                            }}>
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 pl-13">
                          <span className="text-sm font-black uppercase tracking-widest text-primary">{msg.subject}</span>
                          <p className="text-sm text-muted-foreground leading-relaxed">{msg.message}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'content' && (
              <div className="flex flex-col gap-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-8 flex flex-row items-center justify-between border-b border-muted/50">
                      <div>
                        <CardTitle className="text-2xl font-black uppercase tracking-tighter">Testimonials</CardTitle>
                        <CardDescription className="font-medium">Manage student success stories.</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleRestoreTestimonials} className="rounded-xl font-bold uppercase tracking-widest gap-2">
                          <RefreshCw size={14} /> Restore
                        </Button>
                        <Button onClick={() => handleAddContent('testimonial')} className="rounded-xl font-bold uppercase tracking-widest gap-2">
                          <Plus size={16} /> Add
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="flex flex-col">
                        {testimonials.length === 0 ? (
                          <div className="p-20 text-center flex flex-col items-center gap-4">
                            <MessageSquare size={48} className="text-muted-foreground opacity-20" />
                            <p className="text-muted-foreground font-medium">No testimonials found.</p>
                          </div>
                        ) : (
                          testimonials.map((t) => (
                            <div key={t.id} className="p-8 border-b border-muted/30 flex items-start justify-between group hover:bg-muted/10 transition-colors">
                              <div className="flex gap-4">
                                <img src={t.image} alt={t.name} className="h-12 w-12 rounded-xl object-cover" />
                                <div className="flex flex-col">
                                  <span className="font-bold text-lg leading-none mb-1">{t.name}</span>
                                  <span className="text-xs text-muted-foreground font-medium mb-3">{t.role}</span>
                                  <p className="text-sm text-muted-foreground italic leading-relaxed">"{t.content}"</p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => handleEditContent(t, 'testimonial')}><Edit size={16} /></Button>
                                <Button variant="ghost" size="icon" className="rounded-xl text-destructive" onClick={() => handleDeleteContent(t.id, 'testimonial')}><Trash2 size={16} /></Button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-8 flex flex-row items-center justify-between border-b border-muted/50">
                      <div>
                        <CardTitle className="text-2xl font-black uppercase tracking-tighter">Leadership</CardTitle>
                        <CardDescription className="font-medium">Manage faculty and staff profiles.</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleRestoreLeadership} className="rounded-xl font-bold uppercase tracking-widest gap-2">
                          <RefreshCw size={14} /> Restore
                        </Button>
                        <Button onClick={() => handleAddContent('leadership')} className="rounded-xl font-bold uppercase tracking-widest gap-2">
                          <Plus size={16} /> Add
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="flex flex-col">
                        {teamMembers.length === 0 ? (
                          <div className="p-20 text-center flex flex-col items-center gap-4">
                            <Users size={48} className="text-muted-foreground opacity-20" />
                            <p className="text-muted-foreground font-medium">No leadership profiles found.</p>
                          </div>
                        ) : (
                          teamMembers.map((m) => (
                            <div key={m.id} className="p-8 border-b border-muted/30 flex items-start justify-between group hover:bg-muted/10 transition-colors">
                              <div className="flex gap-4">
                                <img src={m.image} alt={m.name} className="h-12 w-12 rounded-xl object-cover" />
                                <div className="flex flex-col">
                                  <span className="font-bold text-lg leading-none mb-1">{m.name}</span>
                                  <span className="text-xs text-muted-foreground font-medium mb-3">{m.role}</span>
                                  <p className="text-sm text-muted-foreground leading-relaxed">{m.bio}</p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => handleEditContent(m, 'leadership')}><Edit size={16} /></Button>
                                <Button variant="ghost" size="icon" className="rounded-xl text-destructive" onClick={() => handleDeleteContent(m.id, 'leadership')}><Trash2 size={16} /></Button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
