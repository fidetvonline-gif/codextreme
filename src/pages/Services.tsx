import { motion } from 'motion/react';
import { Code, Globe, Smartphone, BarChart, Shield, Users, Laptop, Lightbulb, Database } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

import { Badge } from '@/components/ui/badge';

const services = [
  {
    title: 'Software Development',
    desc: 'Custom software solutions tailored to your business needs, from enterprise applications to automation tools.',
    icon: Code,
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    title: 'Website Development',
    desc: 'Responsive, high-performance websites and web applications built with modern frameworks.',
    icon: Globe,
    color: 'bg-green-500/10 text-green-500'
  },
  {
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile apps for iOS and Android that provide seamless user experiences.',
    icon: Smartphone,
    color: 'bg-purple-500/10 text-purple-500'
  },
  {
    title: 'IT Consulting',
    desc: 'Expert advice on technology strategy, infrastructure, and digital transformation for organizations.',
    icon: Lightbulb,
    color: 'bg-yellow-500/10 text-yellow-500'
  },
  {
    title: 'Cybersecurity Services',
    desc: 'Protecting your digital assets through vulnerability assessments, penetration testing, and security audits.',
    icon: Shield,
    color: 'bg-red-500/10 text-red-500'
  },
  {
    title: 'Data Analysis',
    desc: 'Transforming raw data into actionable insights through advanced analytics, visualization, and business intelligence.',
    icon: Database,
    color: 'bg-indigo-500/10 text-indigo-500'
  },
  {
    title: 'Digital Marketing',
    desc: 'Strategic online marketing, SEO, and social media management to grow your brand and reach.',
    icon: BarChart,
    color: 'bg-orange-500/10 text-orange-500'
  },
  {
    title: 'Industrial Training (SIWES)',
    desc: 'Practical 3, 6, or 12 months IT placement for university and polytechnic students to gain real-world industry experience.',
    icon: Laptop,
    color: 'bg-emerald-500/10 text-emerald-500'
  },
  {
    title: 'Corporate Training',
    desc: 'Upskilling your workforce with customized tech training programs designed for your industry.',
    icon: Users,
    color: 'bg-cyan-500/10 text-cyan-500'
  },
  {
    title: 'Tech Bootcamps',
    desc: 'Intensive, short-term training programs for individuals and groups looking to master specific skills.',
    icon: Laptop,
    color: 'bg-pink-500/10 text-pink-500'
  }
];

export default function Services() {
  return (
    <div className="flex flex-col gap-24 pb-24">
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
                Solutions
              </Badge>
              <h1 className="text-5xl font-black tracking-tight sm:text-7xl leading-none uppercase">
                Enterprise <br />
                <span className="text-primary">IT Services</span>
              </h1>
            </motion.div>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Beyond training, we provide world-class IT solutions to businesses and organizations. Leverage our expertise to scale your digital infrastructure.
            </p>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-[0.05] pointer-events-none">
           <div className="absolute inset-0 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full glass border-none hover:shadow-2xl transition-all duration-500 group rounded-[2rem]">
                <CardContent className="p-10 flex flex-col gap-8">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${service.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon size={36} />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter group-hover:text-primary transition-colors leading-none">{service.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-[3rem] p-12 lg:p-24 text-primary-foreground overflow-hidden relative">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center relative z-10">
            <div className="flex flex-col gap-8">
              <h2 className="text-4xl font-black tracking-tight sm:text-6xl uppercase leading-[0.9]">
                Partner <br />
                <span className="italic opacity-80">With Us</span>
              </h2>
              <p className="text-xl opacity-90 leading-relaxed font-medium">
                Are you looking for a reliable technology partner for your next project or corporate training? We work with organizations of all sizes to deliver innovative solutions and upskill talent.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/contact">
                  <Button size="lg" variant="secondary" className="h-16 px-10 text-lg font-bold rounded-full">Get a Quote</Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="h-16 px-10 text-lg font-bold rounded-full bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                    Schedule a Meeting
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-[2rem] border-8 border-white/10 bg-white/5 backdrop-blur shadow-2xl">
              <img
                src="https://picsum.photos/seed/partnership-nigeria/1000/800"
                alt="Partnership"
                className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 -z-0 h-full w-full opacity-20">
            <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white blur-3xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
