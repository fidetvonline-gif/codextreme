import * as React from 'react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  PlayCircle, 
  FileText, 
  CheckCircle, 
  Lock, 
  Menu, 
  X,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LMSModule, LMSLesson, Student } from '@/types';
import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';

interface LMSViewerProps {
  courseName: string;
  student: Student;
  onBack: () => void;
}

export default function LMSViewer({ courseName, student, onBack }: LMSViewerProps) {
  const [modules, setModules] = useState<LMSModule[]>([]);
  const [lessons, setLessons] = useState<LMSLesson[]>([]);
  const [courseMaterials, setCourseMaterials] = useState<any[]>([]);
  const [instructor, setInstructor] = useState<string>('');
  const [currentLesson, setCurrentLesson] = useState<LMSLesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [currentCourseId, setCurrentCourseId] = useState<string>('');

  useEffect(() => {
    fetchCourseContent();
  }, [courseName]);

  const fetchCourseContent = async () => {
    setLoading(true);
    try {
      const { data: courseData } = await supabase.from('courses').select('id, materials, instructor, author').eq('title', courseName).maybeSingle();
      if (courseData) {
        setCurrentCourseId(courseData.id);
        setCourseMaterials(courseData.materials || []);
        setInstructor(courseData.instructor || 'Codextreme');
        if (courseData.author) setInstructor(courseData.author); // Use author if available or instructor
      }

      const content = await api.getCourseContent(courseName);
      
      setModules(content.modules);
      setLessons(content.lessons || []);
      
      // Fetch user progress for this course
      if (courseData && student.id) {
        const { data: enrollment } = await supabase
          .from('enrollments')
          .select('completed_lessons')
          .eq('student_id', student.id)
          .eq('course_id', courseData.id)
          .maybeSingle();
        
        if (enrollment?.completed_lessons) {
          setCompletedLessons(enrollment.completed_lessons);
        }
      }

      if (content.lessons && content.lessons.length > 0) {
        setCurrentLesson(content.lessons[0]);
      }
    } catch (err) {
      console.error('Error fetching LMS content:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleLessonCompletion = async (lessonId: string) => {
    const newCompleted = completedLessons.includes(lessonId) 
      ? completedLessons.filter(id => id !== lessonId) 
      : [...completedLessons, lessonId];
    
    setCompletedLessons(newCompleted);

    // Persist to DB
    if (currentCourseId && student.id) {
      const progress = lessons.length > 0 ? Math.round((newCompleted.length / lessons.length) * 100) : 0;
      await api.updateLessonProgress(student.id, currentCourseId, newCompleted, progress);

      // Notify if lesson was just completed (not removed)
      if (!completedLessons.includes(lessonId)) {
        const lesson = lessons.find(l => l.id === lessonId);
        await api.addNotification(
          student.id,
          "Lesson Completed!",
          `You've successfully completed "${lesson?.title || 'a lesson'}". Great progress!`,
          "success"
        );
      }
    }
  };

  const calculateProgress = () => {
    if (lessons.length === 0) return 0;
    return Math.round((completedLessons.length / lessons.length) * 100);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="font-bold uppercase tracking-widest text-muted-foreground">Initializing Classroom...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden relative">
      {/* Sidebar - Course Curriculum */}
      <aside 
        className={`
          ${sidebarOpen ? 'translate-x-0 w-80' : '-translate-x-full w-0'} 
          fixed lg:relative z-40 transition-all duration-300 h-full border-r bg-muted/30 flex flex-col
        `}
      >
        <div className="p-6 border-b bg-background flex flex-col gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-fit p-0 hover:bg-transparent text-muted-foreground hover:text-primary gap-2 font-bold uppercase tracking-tighter"
            onClick={onBack}
          >
            <ArrowLeft size={16} /> Dashboard
          </Button>
          <div>
            <h3 className="text-xl font-black uppercase tracking-tighter leading-tight">{courseName}</h3>
            <div className="mt-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                <span>Course Progress</span>
                <span>{calculateProgress()}%</span>
              </div>
              <Progress value={calculateProgress()} className="h-2" />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <div className="flex flex-col gap-6">
            {modules.map((module, mIdx) => (
              <div key={module.id} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary">
                    {mIdx + 1}
                  </div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">{module.title}</h4>
                </div>
                <div className="flex flex-col gap-1">
                  {lessons.filter(l => l.module_id === module.id).map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => setCurrentLesson(lesson)}
                      className={`
                        flex items-center gap-3 p-3 rounded-xl transition-all text-left
                        ${currentLesson?.id === lesson.id 
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                          : 'hover:bg-muted text-foreground'
                        }
                      `}
                    >
                      <div className="shrink-0">
                        {completedLessons.includes(lesson.id) ? (
                          <CheckCircle className={currentLesson?.id === lesson.id ? 'text-primary-foreground' : 'text-primary'} size={18} />
                        ) : lesson.content_type === 'video' ? (
                          <PlayCircle size={18} opacity={0.7} />
                        ) : (
                          <FileText size={18} opacity={0.7} />
                        )}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold truncate leading-tight">{lesson.title}</span>
                        <span className={`text-[10px] font-medium opacity-60 flex items-center gap-1`}>
                          <Clock size={10} /> {lesson.duration || '5:00'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content - Lesson Player */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 border-b flex items-center justify-between px-6 bg-background z-30">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-xl"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
          <div className="hidden sm:flex items-center gap-4">
            <Badge variant="outline" className="font-bold uppercase tracking-widest px-4 py-1">Lesson {lessons.findIndex(l => l.id === currentLesson?.id) + 1} of {lessons.length}</Badge>
            <div className="h-4 w-px bg-border mx-2" />
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                className="h-8 w-8 rounded-lg"
                disabled={lessons.findIndex(l => l.id === currentLesson?.id) === 0}
                onClick={() => {
                  const idx = lessons.findIndex(l => l.id === currentLesson?.id);
                  if (idx > 0) setCurrentLesson(lessons[idx - 1]);
                }}
              >
                <ChevronLeft size={16} />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="h-8 w-8 rounded-lg"
                disabled={lessons.findIndex(l => l.id === currentLesson?.id) === lessons.length - 1}
                onClick={() => {
                  const idx = lessons.findIndex(l => l.id === currentLesson?.id);
                  if (idx < lessons.length - 1) setCurrentLesson(lessons[idx + 1]);
                }}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-muted/10">
          <div className="max-w-5xl mx-auto p-6 lg:p-12">
            <div className="flex flex-col gap-8">
              {currentLesson?.content_type === 'video' ? (
                <div className="aspect-video w-full rounded-[2rem] overflow-hidden bg-black shadow-2xl border-8 border-muted">
                  <iframe 
                    src={currentLesson.content_url} 
                    className="w-full h-full" 
                    allowFullScreen 
                    title={currentLesson.title}
                  />
                </div>
              ) : (
                <div className="aspect-video w-full rounded-[2rem] overflow-hidden bg-primary/5 flex items-center justify-center border-4 border-dashed border-primary/20">
                  <FileText className="text-primary opacity-20" size={120} />
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex flex-col gap-2">
                  <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter leading-tight">{currentLesson?.title}</h1>
                  <p className="text-muted-foreground font-medium italic">Part of: {modules.find(m => m.id === currentLesson?.module_id)?.title}</p>
                </div>
                <Button 
                  onClick={() => currentLesson && toggleLessonCompletion(currentLesson.id)}
                  variant={completedLessons.includes(currentLesson?.id || '') ? 'secondary' : 'default'}
                  className="h-14 px-8 rounded-2xl font-black uppercase tracking-widest gap-2"
                >
                  {completedLessons.includes(currentLesson?.id || '') ? (
                    <><CheckCircle size={18} /> Completed</>
                  ) : (
                    'Mark as Complete'
                  )}
                </Button>
              </div>

              <div className="bg-background p-10 rounded-[2.5rem] border shadow-sm prose prose-slate max-w-none">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-6 pt-0 mt-0">Lesson Overview</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">
                  {currentLesson?.content_body || 'In this lesson, we explore the core principles of ' + currentLesson?.title + '. Follow along with the instructor and practice what you learn in your local development environment.'}
                </p>
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl bg-muted/30 border border-muted flex flex-col gap-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Course Resources</h4>
                    <ul className="list-none p-0 m-0 flex flex-col gap-2">
                      {courseMaterials.length > 0 ? (
                        courseMaterials.map((m, i) => (
                          <li key={i}>
                            <a 
                              href={m.url} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="flex items-center gap-2 text-sm font-bold text-primary no-underline hover:underline"
                            >
                              <FileText size={16} /> 
                              {m.title} ({m.type})
                            </a>
                          </li>
                        ))
                      ) : (
                        <li>
                          <a href="#" className="flex items-center gap-2 text-sm font-bold text-primary no-underline hover:underline"><FileText size={16} /> General Course Guide .PDF</a>
                        </li>
                      )}
                      <li><a href="#" className="flex items-center gap-2 text-sm font-bold text-primary no-underline hover:underline"><FileText size={16} /> Training Portal Access</a></li>
                    </ul>
                    <div className="mt-2 pt-2 border-t border-muted/50">
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Author / Instructor</p>
                       <p className="text-sm font-bold text-primary">{instructor}</p>
                    </div>
                  </div>
                  <div className="p-6 rounded-2xl bg-muted/30 border border-muted flex flex-col gap-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Next Up</h4>
                    <p className="text-sm font-bold leading-tight line-clamp-1">
                      {lessons[lessons.findIndex(l => l.id === currentLesson?.id) + 1]?.title || 'Final Project'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
