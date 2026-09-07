import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Users, BookOpen, Trophy, Star, Code2, Loader2, Clock, User, Camera, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useEffect, useState } from 'react';
import { courses as defaultCourses } from '@/data/courses';
import { Course, Testimonial } from '@/types';
import { defaultTestimonials } from '@/data/testimonials';
import { api } from '@/lib/api';

const stats = [
  { label: 'Students Trained', value: '2,000+', icon: Users },
  { label: 'Courses Offered', value: '50+', icon: BookOpen },
  { label: 'Success Rate', value: '95%', icon: Trophy },
  { label: 'Expert Instructors', value: '20+', icon: Star },
];

export default function Home() {
  const [coursesList, setCoursesList] = useState<Course[]>(defaultCourses);
  const [galleryPreview, setGalleryPreview] = useState<any[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fast cached or optimized default hero image to prevent any layout shift or network delay
  const [heroImage, setHeroImage] = useState<string>(() => {
    try {
      return localStorage.getItem('codextreme_hero_image') || '/hero.webp';
    } catch {
      return '/hero.webp';
    }
  });
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.getPublicData();

        if (data.courses) setCoursesList(data.courses);
        if (data.gallery) {
          setGalleryPreview(data.gallery.slice(0, 4));
          if (!data.settings?.hero_image) {
            const marketer = data.gallery.find((i: any) => i.title?.toLowerCase().includes("marketer"));
            if (marketer && marketer.image_url) {
              setHeroImage(marketer.image_url);
              try { localStorage.setItem('codextreme_hero_image', marketer.image_url); } catch {}
            }
          }
        }
        if (data.settings?.hero_image) {
          const newHero = data.settings.hero_image;
          setHeroImage(newHero);
          try { localStorage.setItem('codextreme_hero_image', newHero); } catch {}
        }
        if (data.testimonials) {
          setTestimonialsList(data.testimonials);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-20 pb-32 lg:pt-32 lg:pb-48">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-8"
            >
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
                  Future-Proof Your Career
                </Badge>
                <div className="h-px w-12 bg-primary/30" />
              </div>
              <h1 className="text-5xl font-black tracking-tight sm:text-7xl lg:text-9xl leading-[0.85] uppercase">
                Master the <br />
                <span className="text-primary italic">Tech</span> <br />
                Frontier
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed font-medium">
                CodeXtreme is the high-performance launchpad for the next generation of software engineers and digital visionaries. Step into the future today.
              </p>
              <div className="flex flex-wrap gap-5 pt-4">
                <Link to="/admissions">
                  <Button size="lg" className="h-16 px-10 text-lg font-bold rounded-full shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all">
                    Enroll Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative"
            >
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative aspect-[3/4] max-w-[500px] mx-auto overflow-hidden rounded-[2.5rem] border-8 border-background bg-muted shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)]"
              >
                {heroImage.includes('hero.webp') || heroImage.includes('hero.jpg') ? (
                  <picture>
                    <source srcSet="/hero-sm.webp" media="(max-width: 640px)" type="image/webp" />
                    <source srcSet="/hero.webp" type="image/webp" />
                    <source srcSet="/hero.jpg" type="image/jpeg" />
                    <img
                      src="/hero.webp"
                      alt="CodeXtreme ICT Academy"
                      width={500}
                      height={667}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      onLoad={() => setIsHeroLoaded(true)}
                      className={`h-full w-full object-cover transition-all duration-700 hover:scale-105 ${
                        isHeroLoaded ? 'opacity-100 filter-none' : 'opacity-90 blur-[1px]'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                ) : (
                  <img
                    src={heroImage}
                    alt="CodeXtreme Hero"
                    width={500}
                    height={667}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onLoad={() => setIsHeroLoaded(true)}
                    className={`h-full w-full object-cover transition-all duration-700 hover:scale-105 ${
                      isHeroLoaded ? 'opacity-100 filter-none' : 'opacity-90 blur-[1px]'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </motion.div>
              
              {/* Floating Tech Elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 hidden xl:flex h-32 w-32 items-center justify-center rounded-3xl bg-background border shadow-2xl p-6"
              >
                <Code2 size={48} className="text-primary" />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 hidden xl:flex flex-col gap-2 rounded-3xl bg-background border shadow-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-bold uppercase tracking-tighter">Live Sessions</span>
                </div>
                <p className="text-xs text-muted-foreground">Join 40+ students now</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
        
        {/* Background Mesh Gradient */}
        <div className="absolute top-0 left-0 -z-10 h-full w-full overflow-hidden opacity-20">
          <div className="absolute -top-[10%] -left-[10%] h-[60%] w-[60%] rounded-full bg-primary/30 blur-[120px]" />
          <div className="absolute -bottom-[10%] -right-[10%] h-[60%] w-[60%] rounded-full bg-blue-500/20 blur-[120px]" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center gap-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <stat.icon size={24} />
              </div>
              <span className="text-3xl font-bold">{stat.value}</span>
              <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>


      {/* Programs Preview */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Popular Programs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from our wide range of industry-standard courses designed to take you from zero to hero.
            </p>
          </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
              <div className="col-span-full flex justify-center py-20">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
            ) : (
              <TooltipProvider>
                {(coursesList.filter(c => c.is_popular).length > 0 
                  ? coursesList.filter(c => c.is_popular) 
                  : coursesList.slice(0, 3)
                ).map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full glass border-none overflow-hidden hover:shadow-2xl transition-all duration-500 group rounded-[2rem]">
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-background/80 backdrop-blur text-foreground border-none font-bold uppercase tracking-tighter">
                            {course.category}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-8 flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-widest">{course.level}</Badge>
                          <span className="text-xl font-black text-primary">{course.fee}</span>
                        </div>
                        <Tooltip>
                          <TooltipTrigger>
                            <h3 className="text-2xl font-black uppercase tracking-tighter group-hover:text-primary transition-colors leading-none cursor-help">
                              {course.title}
                            </h3>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs p-4 rounded-xl glass border-primary/20">
                            <p className="text-sm font-medium leading-relaxed">{course.description}</p>
                          </TooltipContent>
                        </Tooltip>
                        <p className="text-muted-foreground font-medium line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                        <div className="grid grid-cols-2 gap-y-4 gap-x-2 pt-6 border-t border-primary/10 mt-auto">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-tighter text-muted-foreground">
                            <Clock size={14} className="text-primary" />
                            <span>{course.duration}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-tighter text-muted-foreground">
                            <User size={14} className="text-primary" />
                            <span>{course.instructor}</span>
                          </div>
                        </div>
                        <Link to={`/courses/${course.id}`} className="mt-2">
                          <Button className="w-full h-14 rounded-xl font-black uppercase tracking-widest group/btn shadow-lg shadow-primary/20">
                            View Details
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </TooltipProvider>
            )}
          </div>
          <div className="flex justify-center">
            <Link to="/courses">
              <Button variant="outline" size="lg">View All Courses</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-32 overflow-hidden bg-muted/30">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <Badge variant="outline" className="w-fit px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
                  The CodeXtreme Advantage
                </Badge>
                <h2 className="text-4xl font-black tracking-tight sm:text-6xl uppercase leading-none">
                  Why <span className="text-primary italic">Professionals</span> <br />
                  Choose Us
                </h2>
              </div>
              <div className="grid gap-8">
                {[
                  { title: 'Certified Instructors', desc: 'Learn from industry veterans with years of experience.', icon: Users },
                  { title: 'Hands-on Training', desc: 'Work on real-world projects that build your portfolio.', icon: Code2 },
                  { title: 'Job Support', desc: 'Career coaching, CV reviews, and interview preparation.', icon: Trophy },
                  { title: 'Flexible Learning', desc: 'Choose between physical, online, or hybrid modes.', icon: BookOpen },
                ].map((item) => (
                  <div key={item.title} className="flex gap-6 group">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-background border shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <item.icon size={28} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-xl font-bold uppercase tracking-tight">{item.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/about">
                <Button size="lg" className="h-16 px-10 text-lg font-bold rounded-full w-fit">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-square overflow-hidden rounded-[3rem] border-8 border-background bg-muted shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000"
                  alt="Software Engineering Laptop"
                  className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative circle */}
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full border-4 border-dashed border-primary/20 animate-spin-slow" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonialsList.length > 0 && (
        <section className="relative py-24 overflow-hidden">
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-16">
              <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
                <Badge variant="outline" className="w-fit mx-auto px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
                  Success Stories
                </Badge>
                <h2 className="text-4xl font-black tracking-tight sm:text-6xl uppercase">
                  What Our <span className="text-primary italic">Students</span> Say
                </h2>
                <p className="text-lg text-muted-foreground font-medium">
                  Real stories from real people who transformed their lives through tech.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {isLoading ? (
                  <div className="col-span-full flex justify-center py-20">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  </div>
                ) : (
                  testimonialsList.map((t, index) => (
                    <motion.div
                      key={t.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Card className="h-full glass border-none shadow-2xl hover:-translate-y-2 transition-all duration-500">
                        <CardContent className="p-10 flex flex-col gap-8">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} size={16} className="fill-primary text-primary" />
                            ))}
                          </div>
                          <p className="text-lg text-foreground font-medium leading-relaxed italic">
                            "{t.content}"
                          </p>
                          <div className="flex items-center gap-4 pt-4 border-t border-primary/10">
                            <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-primary/20">
                              <img 
                                src={t.image || t.avatar} 
                                alt={t.name} 
                                className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div>
                              <h4 className="font-bold text-base">{t.name}</h4>
                              <p className="text-xs text-muted-foreground font-bold uppercase tracking-tighter">{t.role}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
          
          {/* Background elements */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-blue-500/5 blur-[100px]" />
        </section>
      )}

      {/* Gallery Preview Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
               <Badge variant="outline" className="w-fit px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
                Academy Life
              </Badge>
              <h2 className="text-4xl font-black tracking-tight sm:text-6xl uppercase leading-none">
                Captured <span className="text-primary italic">Moments</span>
              </h2>
            </div>
            <Link to="/gallery">
              <Button variant="ghost" className="font-bold uppercase tracking-widest gap-2 group">
                Full Gallery <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {isLoading ? (
               Array(4).fill(0).map((_, i) => (
                <div key={i} className="aspect-square bg-muted animate-pulse rounded-[2rem]" />
              ))
            ) : galleryPreview.length > 0 ? (
              galleryPreview.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative aspect-square overflow-hidden rounded-[2rem] bg-muted shadow-lg"
                >
                  <img 
                    src={item.image_url} 
                    alt={item.title} 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Camera className="text-white h-8 w-8 scale-0 group-hover:scale-100 transition-transform" />
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center flex flex-col items-center gap-4 bg-muted/20 rounded-[3rem] border-2 border-dashed">
                <ImageIcon size={48} className="text-muted-foreground opacity-20" />
                <p className="text-muted-foreground font-medium italic">Our visual story starts here. Stay tuned!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[3rem] bg-primary px-6 py-20 text-center text-primary-foreground sm:px-12 sm:py-32">
          <div className="relative z-10 flex flex-col items-center gap-10">
            <h2 className="text-4xl font-black tracking-tight sm:text-7xl uppercase leading-[0.9]">
              Ready to <br />
              <span className="italic opacity-80 text-white">Dominate</span> Tech?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl font-medium leading-relaxed">
              Enroll today and join the next cohort of tech innovators. Limited slots available for our upcoming Software Engineering and Digital Design programs.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <Link to="/admissions">
                <Button size="lg" variant="secondary" className="h-20 px-12 text-xl font-black uppercase tracking-widest rounded-full shadow-2xl">
                  Enroll Now
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="h-20 px-12 text-xl font-black uppercase tracking-widest rounded-full bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-500">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 -z-0 h-full w-full opacity-20">
            <div className="absolute -top-24 -right-24 h-[30rem] w-[30rem] rounded-full bg-white blur-[120px]" />
            <div className="absolute -bottom-24 -left-24 h-[30rem] w-[30rem] rounded-full bg-white blur-[120px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
