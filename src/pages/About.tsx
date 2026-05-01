import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Target, Eye, Heart, ShieldCheck, Users2, History, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { defaultLeadership } from '@/data/leadership';

const values = [
  { title: 'Excellence', desc: 'We strive for the highest standards in everything we do.', icon: Target },
  { title: 'Innovation', desc: 'Embracing new technologies and creative problem-solving.', icon: Eye },
  { title: 'Integrity', desc: 'Building trust through transparency and ethical practices.', icon: ShieldCheck },
  { title: 'Community', desc: 'Fostering a supportive environment for growth and collaboration.', icon: Users2 },
];

export default function About() {
  const [leadership, setLeadership] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeadership = async () => {
      setIsLoading(true);
      try {
        const data = await api.getPublicData();

        if (data.team) {
          setLeadership(data.team);
        }
      } catch (error) {
        console.error("Error fetching leadership:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeadership();
  }, []);

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative bg-background py-24 lg:py-32 overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-4 px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
                Our Story
              </Badge>
              <h1 className="text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl leading-none">
                WE ARE <br />
                <span className="text-primary">CODEXTREME</span>
              </h1>
            </motion.div>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              A premier ICT academy dedicated to bridging the digital skills gap in Africa. We empower individuals with the technical expertise needed to thrive in the global digital economy.
            </p>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full opacity-5">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 p-8 rounded-3xl bg-primary text-primary-foreground"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
              <Target size={28} />
            </div>
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-lg opacity-90 leading-relaxed">
              To provide world-class, practical ICT training that transforms beginners into industry-ready professionals, fostering innovation and economic growth through technology education.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 p-8 rounded-3xl bg-muted"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Eye size={28} />
            </div>
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To be the leading hub for technology excellence in Africa, recognized globally for producing top-tier tech talent and driving digital transformation across industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, index) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full glass border-none hover:shadow-2xl transition-all duration-500 group rounded-[2rem]">
                  <CardContent className="p-10 flex flex-col items-center text-center gap-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <v.icon size={40} />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter">{v.title}</h3>
                    <p className="text-muted-foreground font-medium leading-relaxed">{v.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="relative py-32 overflow-hidden bg-muted/30">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 lg:items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-square overflow-hidden rounded-[3rem] border-8 border-background bg-muted shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000"
                  alt="Laptop Coding Environment"
                  className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <Badge variant="outline" className="w-fit px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
                  Our Legacy
                </Badge>
                <h2 className="text-4xl font-black tracking-tight sm:text-6xl uppercase leading-none">
                  The Journey of <br />
                  <span className="text-primary italic">Excellence</span>
                </h2>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  Codextreme ICT Academy is a newly established tech startup organization, founded in January 2022, located at no.1 Nsiak Road, Ukana Ikot Ntuen, Essien Udim Akwa Ibom State Nigeria. With the goal of providing high-quality training and education information communication technology (ICT).
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  Despite being a relatively new player in the industry, the academy has already made significant strides in establishing itself as a reputable and innovative tech organization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      {leadership.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Meet Our Leadership</h2>
              <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
                Guided by a team of passionate tech experts and educators.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {isLoading ? (
                <div className="col-span-full flex justify-center py-20">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
              ) : (
                leadership.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative overflow-hidden rounded-[2.5rem] shadow-2xl"
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 p-10 text-white">
                      <h4 className="text-3xl font-black uppercase tracking-tighter">{member.name}</h4>
                      <p className="text-sm font-bold uppercase tracking-widest text-primary">{member.role}</p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
