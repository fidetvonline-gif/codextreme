import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, User, Calendar, CheckCircle2, BookOpen, GraduationCap, Briefcase, Trophy, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Course } from '@/types';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      setIsLoading(true);
      try {
        if (!id) return;
        const data = await api.getCourse(id);
        setCourse(data);
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-32 flex justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <Button onClick={() => navigate('/courses')} className="mt-4">Back to Courses</Button>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/courses" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft size={16} className="mr-2" /> Back to Courses
          </Link>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <Badge>{course.category}</Badge>
                <Badge variant="secondary">{course.level}</Badge>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                {course.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {course.description}
              </p>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Duration</span>
                  <div className="flex items-center gap-2 font-bold">
                    <Clock size={16} className="text-primary" /> {course.duration}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Instructor</span>
                  <div className="flex items-center gap-2 font-bold">
                    <User size={16} className="text-primary" /> {course.instructor}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Start Date</span>
                  <div className="flex items-center gap-2 font-bold">
                    <Calendar size={16} className="text-primary" /> {course.startDate}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Mode</span>
                  <div className="flex items-center gap-2 font-bold">
                    <Badge variant="outline">{course.mode}</Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="text-3xl font-bold text-primary">{course.fee}</div>
                <Link to="/admissions">
                  <Button size="lg" className="px-8">Enroll Now</Button>
                </Link>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-3xl border bg-background shadow-2xl">
              <img
                src={course.image}
                alt={course.title}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2 flex flex-col gap-12">
            {/* Curriculum */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <BookOpen className="text-primary" /> Course Curriculum
              </h2>
              <div className="grid gap-4">
                {Array.isArray(course.curriculum) ? (
                  course.curriculum.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-4 p-4 rounded-xl border bg-muted/30"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                        {index + 1}
                      </span>
                      <span className="font-medium">{item}</span>
                    </motion.div>
                  ))
                ) : course.curriculum?.modules ? (
                  course.curriculum.modules.map((module, mIdx) => (
                    <div key={module.id} className="flex flex-col gap-3">
                      <h4 className="font-black text-sm uppercase tracking-widest text-primary flex items-center gap-2">
                        <span className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center text-[10px]">{mIdx + 1}</span>
                        {module.title}
                      </h4>
                      <div className="grid gap-2 ml-8">
                        {course.curriculum && 'lessons' in course.curriculum && 
                          course.curriculum.lessons.filter(l => l.module_id === module.id).map((lesson, lIdx) => (
                            <div key={lesson.id} className="flex items-center gap-3 p-3 rounded-xl border bg-background text-sm font-medium">
                              <CheckCircle2 size={14} className="text-muted-foreground opacity-30" />
                              {lesson.title}
                            </div>
                          ))
                        }
                      </div>
                    </div>
                  ))
                ) : null}
                {((Array.isArray(course.curriculum) && course.curriculum.length === 0) || !course.curriculum) && (
                  <p className="text-muted-foreground italic">Curriculum details coming soon.</p>
                )}
              </div>
            </div>

            {/* Requirements */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <GraduationCap className="text-primary" /> Requirements
              </h2>
              <ul className="grid gap-4">
                {(course.requirements || []).map((req, index) => (
                  <li key={index} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 size={20} className="text-primary shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
                {(!course.requirements || course.requirements.length === 0) && (
                  <p className="text-muted-foreground italic">No specific requirements listed.</p>
                )}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-8">
            <Card className="bg-primary text-primary-foreground border-none">
              <CardContent className="p-8 flex flex-col gap-6">
                <h3 className="text-2xl font-bold">Why this course?</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex gap-4">
                    <Briefcase size={24} className="shrink-0 opacity-80" />
                    <div>
                      <h4 className="font-bold">Career Opportunities</h4>
                      <p className="text-sm opacity-80">Gain skills that are in high demand across the global tech industry.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Trophy size={24} className="shrink-0 opacity-80" />
                    <div>
                      <h4 className="font-bold">Certification</h4>
                      <p className="text-sm opacity-80">Receive a recognized certificate upon successful completion.</p>
                    </div>
                  </div>
                </div>
                <Link to="/admissions" className="mt-4">
                  <Button variant="secondary" className="w-full h-12 text-lg font-bold">Secure Your Spot</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 flex flex-col gap-4">
                <h3 className="text-xl font-bold">Need Help?</h3>
                <p className="text-sm text-muted-foreground">Have questions about this course? Our advisors are here to help.</p>
                <Link to="/contact">
                  <Button variant="outline" className="w-full">Contact Advisor</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
