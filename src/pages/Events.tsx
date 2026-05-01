import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, ArrowRight, Tag, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { events as defaultEvents } from '@/data/events';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function Events() {
  const [eventsList, setEventsList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      try {
        const data = await api.getPublicData();
        
        if (data.events && data.events.length > 0) {
          setEventsList(data.events);
        } else {
          setEventsList(defaultEvents);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
        setEventsList(defaultEvents);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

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
                Community
              </Badge>
              <h1 className="text-5xl font-black tracking-tight sm:text-7xl leading-none uppercase">
                Tech <br />
                <span className="text-primary">Events</span>
              </h1>
            </motion.div>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Join our vibrant community of tech enthusiasts. From hackathons to workshops, we host events that inspire innovation and foster collaboration.
            </p>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-[0.05] pointer-events-none">
           <div className="absolute inset-0 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
      </section>

      {/* Events List */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : (
            eventsList.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden glass border-none shadow-2xl hover:shadow-primary/5 transition-all duration-500 rounded-[2.5rem]">
                  <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="relative aspect-video md:aspect-auto overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-110 grayscale hover:grayscale-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 left-6">
                        <Badge className="bg-primary text-primary-foreground border-none font-bold uppercase tracking-widest px-4 py-1">
                          {event.type}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-10 md:col-span-2 flex flex-col gap-8">
                      <div className="flex flex-col gap-4">
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">{event.title}</h3>
                        <p className="text-muted-foreground font-medium leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-primary/10">
                        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          <Calendar size={18} className="text-primary shrink-0" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          <Clock size={18} className="text-primary shrink-0" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          <MapPin size={18} className="text-primary shrink-0" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                      <div className="flex justify-end pt-4">
                        <Button size="lg" className="h-14 px-10 rounded-full font-bold uppercase tracking-widest group shadow-lg shadow-primary/20">
                          Register for Event
                          <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* Community Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-muted rounded-3xl p-12 text-center">
          <div className="flex flex-col gap-6 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight">Join Our Tech Community</h2>
            <p className="text-lg text-muted-foreground">
              Don't miss out on any updates. Join our community of developers, designers, and tech enthusiasts to stay informed about upcoming events and opportunities.
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Button variant="default" size="lg">Join WhatsApp Group</Button>
              <Button variant="outline" size="lg">Join Telegram</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
