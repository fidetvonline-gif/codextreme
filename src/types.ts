export interface Course {
  id: string;
  title: string;
  category?: string;
  description?: string;
  duration?: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  fee: string;
  instructor?: string;
  author?: string;
  materials?: { title: string; url: string; type: 'pdf' | 'video' | 'link' | 'zip' | 'slide' }[];
  startDate?: string;
  mode?: 'Online' | 'Physical' | 'Hybrid';
  image?: string;
  curriculum?: string[] | CourseContent;
  requirements?: string[];
  status?: 'Published' | 'Draft';
  is_popular?: boolean;
}

export interface CourseContent {
  modules: LMSModule[];
  lessons: LMSLesson[];
}

export interface Student {
  id: string;
  student_id?: string;
  password?: string;
  name: string;
  email: string;
  phone?: string;
  course: string;
  status: 'Pending' | 'Active' | 'Completed';
  created_at: string;
}

export interface Payment {
  id: string;
  student_id?: string;
  name: string;
  email: string;
  amount: number | string;
  course: string;
  method: string;
  status: 'Success' | 'Pending' | 'Failed';
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface Leadership {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'Read' | 'Unread';
  created_at: string;
}

export interface TechEvent {
  id: string;
  title: string;
  type: 'Workshop' | 'Seminar' | 'Bootcamp' | 'Webinar' | 'Meetup' | 'Hackathon';
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  status: 'Published' | 'Upcoming' | 'Completed' | 'Draft';
}

export interface Certificate {
  id: string;
  student_id?: string;
  student_name: string;
  course_name: string;
  issue_date: string;
  certificate_id: string;
  image_url: string;
  created_at?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image_url: string;
  category: 'Academy' | 'Students' | 'Events' | 'Projects';
  created_at?: string;
}

export interface LMSModule {
  id: string;
  course_id: string;
  course_slug?: string;
  title: string;
  order_index: number;
}

export interface LMSLesson {
  id: string;
  module_id: string;
  title: string;
  content_type: 'video' | 'article' | 'quiz';
  content_url?: string;
  content_body?: string;
  duration?: string;
  order_index: number;
}

export interface CourseEnrollment {
  id: string;
  student_id: string;
  course_id: string;
  progress: number;
  last_lesson_id?: string;
  enrolled_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  created_at: string;
}
