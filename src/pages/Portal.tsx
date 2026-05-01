import * as React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, BookOpen, CreditCard, FileText, Settings, LogOut, Bell, User, Loader2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Student } from '@/types';
import LMSViewer from '@/components/LMSViewer';
import { api } from '@/lib/api';

export default function Portal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [studentData, setStudentData] = useState<Student | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'portal' | 'lms'>('portal');
  const [activeCourse, setActiveCourse] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
    const [registerData, setRegisterData] = useState({ name: '', email: '', phone: '', course: '' });
    const [courses, setCourses] = useState<any[]>([]);

    // ... (inside fetchPortalData or a new useEffect)
    useEffect(() => {
        const fetchCourses = async () => {
            const data = await api.getPublicData();
            if (data.courses) setCourses(data.courses);
        };
        fetchCourses();
    }, []);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [settingsData, setSettingsData] = useState({ name: '', password: '' });

  const fetchPortalData = async (sId: string, sName?: string, silent = false) => {
    if (!silent) setIsSyncing(true);
    try {
      const data = await api.getPortalData(sId, sName);
      if (data.courses) setCourses(data.courses);
      if (data.enrollments) setEnrollments(data.enrollments);
      if (data.payments) setPayments(data.payments);
      if (data.certificates) setCertificates(data.certificates);
      if (data.notifications) {
        setNotifications(data.notifications);
        setUnreadCount(data.notifications.filter((n: any) => !n.is_read).length);
      }
    } catch (err: any) {
      console.error('Portal data fetch error:', err.message);
    } finally {
      if (!silent) setIsSyncing(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const student = await api.login(studentId, password);

      setStudentData(student);
      setIsLoggedIn(true);
      localStorage.setItem('student_portal_session', JSON.stringify(student));
      fetchPortalData(student.id, student.name);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStudentData(null);
    localStorage.removeItem('student_portal_session');
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await api.register(registerData);
      if (!result.success) throw new Error(result.error || 'Registration failed');

      alert(`Account created successfully! We have sent your Student ID and temporary password to ${registerData.email}.\n\nPlease check your email to log in.`);
      setAuthMode('login');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnroll = async (course: any) => {
    if (!studentData) {
      console.error('[DEBUG] handleEnroll: No student data found');
      return;
    }
    
    console.log('[DEBUG] handleEnroll started for course:', course.id, course.title);
    setIsLoading(true);
    try {
      const result = await api.enroll(studentData.id, course.id);

      if (!result.success) throw new Error(result.error || 'Enrollment failed');
      
      alert(`Enrolled in ${course.title} successfully!`);
      fetchPortalData(studentData.id);
    } catch (err: any) {
      console.error('[DEBUG] handleEnroll error:', err);
      alert('Enrollment failed: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = async (tab: string) => {
    setActiveTab(tab);
    if (tab === 'Notifications' && studentData) {
      const unreadIds = notifications.filter(n => !n.is_read).map(n => n.id);
      if (unreadIds.length > 0) {
        await Promise.all(unreadIds.map(id => api.markNotificationAsRead(id)));
        setUnreadCount(0);
        setNotifications(notifications.map(n => ({ ...n, is_read: true })));
      }
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentData) return;
    setIsLoading(true);
    try {
      const result = await api.updateStudentSettings(studentData.id, { 
        name: settingsData.name || studentData.name,
        newPassword: settingsData.password || undefined
      });
      
      await api.addNotification(
        studentData.id,
        "Account Settings Updated",
        "Your profile settings have been successfully updated.",
        "info"
      );
      
      alert('Settings updated successfully!');
      setStudentData(result);
      localStorage.setItem('student_portal_session', JSON.stringify(result));
      setSettingsData({ name: '', password: '' });
      fetchPortalData(studentData.id, studentData.name); // Refresh to catch new notification
    } catch (err: any) {
      alert('Update failed: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const session = localStorage.getItem('student_portal_session');
    if (session) {
      const data = JSON.parse(session);
      setStudentData(data);
      setIsLoggedIn(true);
      fetchPortalData(data.id, data.name);
    }
  }, []);

  // Real-time notifications and auto-refresh
  useEffect(() => {
    if (!isLoggedIn || !studentData) return;

    const notifChannel = api.subscribeToNotifications(studentData.id, () => {
      fetchPortalData(studentData.id, studentData.name, true);
    });

    const enrollChannel = api.subscribeToEnrollments(studentData.id, () => {
      fetchPortalData(studentData.id, studentData.name, true);
    });

    const refreshInterval = setInterval(() => {
      fetchPortalData(studentData.id, studentData.name, true);
    }, 60000); // Silent refresh every minute

    return () => {
      notifChannel.unsubscribe();
      enrollChannel.unsubscribe();
      clearInterval(refreshInterval);
    };
  }, [isLoggedIn, studentData]);

  if (activeView === 'lms' && studentData && activeCourse) {
    return (
      <LMSViewer 
        courseName={activeCourse} 
        student={studentData} 
        onBack={() => setActiveView('portal')} 
      />
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-32 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
            <div className="bg-primary p-8 text-primary-foreground text-center">
              <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User size={32} />
              </div>
              <h1 className="text-2xl font-black uppercase tracking-tighter">
                {authMode === 'login' ? 'Student Portal' : 'Join the Academy'}
              </h1>
              <p className="text-sm opacity-80">
                {authMode === 'login' ? 'Access your learning dashboard' : 'Create your student account'}
              </p>
            </div>
            <CardContent className="p-8">
              {authMode === 'login' ? (
                <form onSubmit={handleLogin} className="flex flex-col gap-6">
                  {error && (
                    <div className="bg-destructive/10 text-destructive p-4 rounded-xl flex items-center gap-3 text-sm font-bold">
                      <ShieldAlert size={18} />
                      {error}
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Student ID</label>
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="CX-2026-XXXX"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="••••••••"
                      required
                    />
                  </div>

                  <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Demo Access (Test Account)</p>
                    <div className="flex justify-between text-xs font-bold text-muted-foreground">
                      <span>ID: <code className="text-primary">STU/101</code></span>
                      <span>Pass: <code className="text-primary">password123</code></span>
                    </div>
                  </div>

                  <Button type="submit" className="h-12 rounded-xl font-bold uppercase tracking-widest" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Login to Dashboard'}
                  </Button>
                  <div className="flex justify-between items-center mt-2">
                    <button 
                      type="button" 
                      onClick={() => setAuthMode('register')}
                      className="text-xs font-bold text-primary hover:underline uppercase tracking-tighter"
                    >
                      Don't have an account? Register
                    </button>
                    <button 
                      type="button" 
                      onClick={() => alert('Please contact the Academy Administration at No. 1, Nsiak Road, or call 07086535431 to reset your portal password.')}
                      className="text-xs font-bold text-muted-foreground hover:text-primary hover:underline uppercase tracking-tighter"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="flex flex-col gap-6">
                  {error && (
                    <div className="bg-destructive/10 text-destructive p-4 rounded-xl flex items-center gap-3 text-sm font-bold">
                      <ShieldAlert size={18} />
                      {error}
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</label>
                    <input
                      type="text"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                      className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                    <input
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                      className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Phone Number</label>
                    <input
                      type="tel"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData({...registerData, phone: e.target.value})}
                      className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="070..."
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Select Course</label>
                    <select
                      value={registerData.course}
                      onChange={(e) => setRegisterData({...registerData, course: e.target.value})}
                      className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      required
                    >
                      <option value="">Choose a program</option>
                      {courses.map(c => (
                        <option key={c.id} value={c.title}>{c.title}</option>
                      ))}
                    </select>
                  </div>
                  <Button type="submit" className="h-12 rounded-xl font-bold uppercase tracking-widest" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Create Account'}
                  </Button>
                  <div className="text-center mt-4">
                    <button 
                      type="button" 
                      onClick={() => setAuthMode('login')}
                      className="text-xs font-bold text-primary hover:underline uppercase tracking-tighter"
                    >
                      Already have an account? Login
                    </button>
                  </div>
                </form>
              )}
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
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <User size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black uppercase tracking-tighter leading-none">{studentData?.name}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{studentData?.student_id}</span>
          </div>
        </div>
        <nav className="flex flex-col gap-2">
          {[
            { icon: LayoutDashboard, label: 'Dashboard' },
            { icon: BookOpen, label: 'Enrollment' },
            { icon: CreditCard, label: 'Payments' },
            { icon: FileText, label: 'Certificates' },
            { icon: Bell, label: 'Notifications', count: unreadCount },
            { icon: Settings, label: 'Settings' },
          ].map((item: any) => (
            <Button
              key={item.label}
              variant={activeTab === item.label ? 'default' : 'ghost'}
              className={`justify-start gap-4 h-14 rounded-xl font-bold uppercase tracking-tighter transition-all relative ${activeTab === item.label ? 'shadow-lg shadow-primary/20' : ''}`}
              onClick={() => handleTabChange(item.label)}
            >
              <item.icon size={20} />
              {item.label}
              {item.count > 0 && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
                  {item.count}
                </span>
              )}
            </Button>
          ))}
        </nav>
        <Button variant="ghost" className="mt-auto justify-start gap-4 h-14 rounded-xl font-bold uppercase tracking-tighter text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogout}>
          <LogOut size={20} />
          Logout
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 overflow-auto">
        <div className="flex flex-col gap-10 max-w-6xl mx-auto">
          {activeTab === 'Dashboard' && (
            <div className="flex flex-col gap-10">
              <header className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-black uppercase tracking-tighter">Welcome back, {studentData?.name.split(' ')[0]}!</h1>
                    {isSyncing && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
                  </div>
                  <p className="text-muted-foreground font-medium">Track your progress and access your learning materials.</p>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" onClick={() => fetchPortalData(studentData!.id, studentData!.name)} disabled={isSyncing} className="rounded-xl font-bold uppercase text-[10px] tracking-widest gap-2">
                    <Loader2 className={`h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`} /> Sync Data
                  </Button>
                  <Badge variant="outline" className="px-6 py-2 rounded-full font-bold uppercase tracking-widest border-primary text-primary">Cohort {new Date().getFullYear()}A</Badge>
                </div>
              </header>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                <Card className="border-none shadow-sm rounded-[2rem]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">Course Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-black text-primary">
                      {enrollments.length > 0 ? (enrollments.reduce((acc, curr) => acc + curr.progress, 0) / enrollments.length).toFixed(0) : 0}%
                    </div>
                    <div className="mt-4 h-3 w-full rounded-full bg-muted overflow-hidden">
                      <div 
                        className="h-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" 
                        style={{ width: `${enrollments.length > 0 ? (enrollments.reduce((acc, curr) => acc + curr.progress, 0) / enrollments.length) : 0}%` }}
                      />
                    </div>
                    <p className="text-xs font-bold text-muted-foreground mt-4 uppercase tracking-tighter">Total learning progress</p>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm rounded-[2rem]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">Active Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-black text-blue-600">{enrollments.length}</div>
                    <p className="text-xs font-bold text-muted-foreground mt-4 uppercase tracking-tighter">{enrollments.length} Course(s) currently enrolled</p>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm rounded-[2rem]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">Payment Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-3xl font-black ${studentData?.status === 'Active' ? 'text-green-600' : 'text-orange-600'}`}>
                      {studentData?.status}
                    </div>
                    <p className="text-xs font-bold text-muted-foreground mt-4 uppercase tracking-tighter">Account verification status</p>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="courses" className="w-full">
                <TabsList className="bg-muted/50 p-1 rounded-2xl w-fit mb-8">
                  <TabsTrigger value="courses" className="rounded-xl px-8 py-3 font-bold uppercase tracking-tighter">My Learning</TabsTrigger>
                  <TabsTrigger value="schedule" className="rounded-xl px-8 py-3 font-bold uppercase tracking-tighter">Schedule</TabsTrigger>
                </TabsList>
                <TabsContent value="courses" className="pt-0">
                  <div className="grid grid-cols-1 gap-6">
                    {enrollments.length === 0 ? (
                      <div className="p-12 text-center bg-muted/20 rounded-[2rem] flex flex-col items-center gap-4">
                        <BookOpen size={40} className="text-muted-foreground opacity-20" />
                        <p className="font-bold text-muted-foreground">You are not enrolled in any active courses yet.</p>
                        <Button variant="outline" onClick={() => setActiveTab('Enrollment')} className="rounded-xl font-bold">Go to Enrollment</Button>
                      </div>
                    ) : (
                      enrollments.map((enrollment) => (
                        <Card key={enrollment.id} className="border-none shadow-sm rounded-[2rem] overflow-hidden group hover:shadow-xl transition-all duration-500">
                          <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-6">
                              <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <BookOpen size={40} />
                              </div>
                              <div className="flex flex-col gap-1">
                                <h4 className="text-2xl font-black uppercase tracking-tighter leading-none">{enrollment.courses?.title}</h4>
                                <p className="text-sm text-muted-foreground font-medium">Progress: {enrollment.progress}%</p>
                              </div>
                            </div>
                              <Button 
                                onClick={() => {
                                  setActiveCourse(enrollment.courses?.title);
                                  setActiveView('lms');
                                }}
                                className="h-14 px-10 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-primary/20"
                              >
                                Continue Learning
                              </Button>
                            </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="schedule" className="pt-0">
                  <Card className="border-none shadow-sm rounded-[2rem]">
                    <CardContent className="p-8">
                      <div className="flex flex-col gap-4">
                        {[
                          { day: 'Monday', time: '10:00 AM - 1:00 PM', topic: 'React Advanced Hooks', color: 'bg-blue-500' },
                          { day: 'Wednesday', time: '10:00 AM - 1:00 PM', topic: 'Node.js Express Middleware', color: 'bg-primary' },
                          { day: 'Friday', time: '10:00 AM - 1:00 PM', topic: 'Database Design with MongoDB', color: 'bg-green-500' },
                        ].map((item) => (
                          <div key={item.day} className="flex items-center justify-between p-6 rounded-2xl border border-muted/50 hover:bg-muted/20 transition-colors">
                            <div className="flex items-center gap-6">
                              <div className={`h-12 w-12 rounded-xl ${item.color} flex items-center justify-center text-white font-black`}>
                                {item.day[0]}
                              </div>
                              <div className="flex flex-col">
                                <p className="text-lg font-black uppercase tracking-tighter leading-none">{item.day}</p>
                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">{item.time}</p>
                              </div>
                            </div>
                            <Badge variant="outline" className="rounded-full px-4 py-1 font-bold uppercase tracking-widest border-muted text-muted-foreground">{item.topic}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {activeTab === 'Enrollment' && (
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-black uppercase tracking-tighter">My Selected Program</h2>
                <p className="text-muted-foreground font-medium">Your primary course of study at Codextreme Academy.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courses
                  .filter(c => !studentData?.course || c.title === studentData.course)
                  .map((course) => {
                    const enrollment = enrollments.find(e => e.course_id === course.id);
                    const isEnrolled = !!enrollment;
                    
                    return (
                      <Card key={course.id} className="border-none shadow-sm rounded-[2rem] overflow-hidden">
                        <CardContent className="p-8 flex flex-col gap-6">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-primary/10 text-primary border-none uppercase tracking-widest text-[10px] font-black">{course.category}</Badge>
                            <span className="font-black text-primary">{course.fee}</span>
                          </div>
                          <div className="flex flex-col gap-2">
                            <h4 className="text-xl font-black uppercase tracking-tighter leading-none">{course.title}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                          </div>
                          
                          <div className="flex flex-col gap-4">
                             <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                              <span>{course.duration}</span>
                              <span>•</span>
                              <span>{course.level}</span>
                              <span>•</span>
                              <span>Author: Codextreme</span>
                            </div>

                            {course.materials && course.materials.length > 0 && (
                               <div className="bg-muted/30 p-4 rounded-xl border border-muted/50">
                                 <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Quick Resources</p>
                                 <div className="flex flex-wrap gap-2">
                                   {course.materials.slice(0, 2).map((m: any, i: number) => (
                                     <a key={i} href={m.url} className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                                       <FileText size={12} /> {m.title}
                                     </a>
                                   ))}
                                 </div>
                               </div>
                            )}
                          </div>

                          <Button 
                            disabled={isEnrolled || isLoading}
                            onClick={() => handleEnroll(course)}
                            className={`h-12 rounded-xl font-bold uppercase tracking-widest ${isEnrolled ? 'bg-muted text-muted-foreground' : ''}`}
                          >
                            {isEnrolled ? 'Enrolled' : 'Start Program'}
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
              {studentData?.course && courses.length > 1 && (
                <div className="mt-8 text-center">
                   <p className="text-sm text-muted-foreground font-medium italic">Interested in other courses? Contact support to update your primary program.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'Payments' && (
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-black uppercase tracking-tighter">My Payments</h2>
                <p className="text-muted-foreground font-medium">View your transaction history and download receipts.</p>
              </div>
              <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">ID</th>
                          <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Purpose</th>
                          <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Amount</th>
                          <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                          <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {payments.length === 0 ? (
                          <tr><td colSpan={5} className="p-12 text-center text-muted-foreground font-bold">No payment history found.</td></tr>
                        ) : (
                          payments.map((p) => (
                            <tr key={p.id}>
                              <td className="px-8 py-4 font-mono text-[10px] text-muted-foreground">{p.id}</td>
                              <td className="px-8 py-4 font-bold uppercase tracking-tighter text-sm">{p.purpose}</td>
                              <td className="px-8 py-4 font-black">₦{p.amount.toLocaleString()}</td>
                              <td className="px-8 py-4">
                                <Badge className={`rounded-full border-none font-black text-[10px] uppercase ${p.status === 'Successful' ? 'bg-green-500/10 text-green-600' : 'bg-orange-500/10 text-orange-600'}`}>
                                  {p.status}
                                </Badge>
                              </td>
                              <td className="px-8 py-4 text-xs font-medium text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'Certificates' && (
            <div className="flex flex-col gap-8 text-center p-20">
              <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto">
                <FileText size={48} />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black uppercase tracking-tighter">No Certificates Yet</h2>
                <p className="text-muted-foreground font-medium max-w-sm mx-auto">Complete your courses and pass final assessments to receive your industry-recognized certificates.</p>
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Notifications</h2>
              <div className="flex flex-col gap-4">
                {notifications.length === 0 ? (
                  <Card className="border-none rounded-[2rem] p-12 text-center text-muted-foreground font-bold">You have no new notifications.</Card>
                ) : (
                    notifications.map(n => (
                      <Card key={n.id} className={`border-none shadow-sm rounded-2xl overflow-hidden transition-colors ${!n.is_read ? 'bg-primary/5 ring-1 ring-primary/20' : 'hover:bg-muted/10'}`}>
                        <CardContent className="p-6 flex gap-4">
                          <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                            n.type === 'success' ? 'bg-green-500/10 text-green-600' : 
                            n.type === 'warning' ? 'bg-orange-500/10 text-orange-600' :
                            n.type === 'error' ? 'bg-destructive/10 text-destructive' :
                            'bg-primary/10 text-primary'
                          }`}>
                            <Bell size={18} />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-black uppercase tracking-tighter">{n.title}</h4>
                              {!n.is_read && <Badge className="bg-primary text-[8px] h-4">NEW</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">{n.message}</p>
                            <span className="text-[10px] text-muted-foreground uppercase font-black mt-1">{new Date(n.created_at).toLocaleString()}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'Settings' && (
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Portal Settings</h2>
              <Card className="border-none shadow-sm rounded-[2rem]">
                <CardContent className="p-8">
                  <form onSubmit={handleUpdateSettings} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</label>
                      <input
                        type="text"
                        className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        placeholder={studentData?.name}
                        value={settingsData.name}
                        onChange={(e) => setSettingsData({ ...settingsData, name: e.target.value })}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                      <input
                        type="email"
                        className="flex h-12 w-full rounded-xl border border-input bg-muted/50 px-4 py-2 text-sm font-bold text-muted-foreground"
                        defaultValue={studentData?.email}
                        disabled
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">New Portal Password</label>
                      <input
                        type="password"
                        className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        placeholder="••••••••"
                        value={settingsData.password}
                        onChange={(e) => setSettingsData({ ...settingsData, password: e.target.value })}
                      />
                    </div>
                    <Button type="submit" disabled={isLoading} className="h-14 font-black uppercase tracking-widest rounded-xl mt-4">
                      {isLoading ? <Loader2 className="animate-spin mr-2" size={18} /> : 'Save Changes'}
                    </Button>
                    <p className="text-[10px] italic text-muted-foreground text-center">Note: Email address changes require administrative approval.</p>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
