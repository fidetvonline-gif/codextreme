import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowRight, Clock, User, Calendar, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Course } from '@/types';
import { useEffect } from 'react';
import { api } from '@/lib/api';
import { courses as defaultCourses } from '@/data/courses';

export default function Courses() {
  const [coursesList, setCoursesList] = useState<Course[]>(defaultCourses);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchCourses = async () => {
      setError(null);
      try {
        const data = await api.getPublicData();
        if (data.courses && data.courses.length > 0) {
          setCoursesList(data.courses);
        }
      } catch (err: any) {
        console.error('Error fetching courses:', err);
        if (coursesList.length === 0) {
          setError(err.message || 'Failed to load courses.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const categories = ['All', ...Array.from(new Set(coursesList.map(c => c.category)))];

  const filteredCourses = coursesList.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-12 pb-24">
      {/* Header */}
      <section className="relative bg-background py-20 lg:py-28 overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-4 px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
                Curriculum
              </Badge>
              <h1 className="text-5xl font-black tracking-tight sm:text-7xl leading-none uppercase">
                Future-Ready <br />
                <span className="text-primary">Programs</span>
              </h1>
            </motion.div>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Discover industry-relevant courses designed to equip you with the skills needed for the future of work. From code to cloud, we've got you covered.
            </p>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      </section>

      {/* Filters & Search */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search courses..."
              className="pl-10 h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-destructive/5 rounded-[2rem] border border-destructive/20">
            <p className="text-xl text-destructive font-bold">{error}</p>
            <Button
              variant="outline"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl border-destructive text-destructive hover:bg-destructive hover:text-white"
            >
              Try Again
            </Button>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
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
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No courses found matching your criteria.</p>
            <Button
              variant="link"
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
