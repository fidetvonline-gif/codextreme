import * as React from 'react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [lastSentData, setLastSentData] = useState<{ email?: string; subject?: string; message?: string; name?: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target as HTMLFormElement);
    const firstName = String(formData.get('first_name') || '');
    const lastName = String(formData.get('last_name') || '');
    const email = String(formData.get('email') || '');
    const subject = String(formData.get('subject') || '');
    const message = String(formData.get('message') || '');

    const data = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      subject: subject,
      message: message,
      created_at: new Date().toISOString()
    };

    setLastSentData({
      name: `${firstName} ${lastName}`.trim(),
      email,
      subject,
      message
    });

    try {
      const result = await api.submitForm('contact', data);

      if (result.success) {
        setSubmitted(true);
      } else {
        alert('Failed to send message. Please try again or email us directly at codextremeng@gmail.com.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('An error occurred. You can also reach us directly at codextremeng@gmail.com.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-12 pb-24">
      {/* Header */}
      <section className="relative bg-background pt-24 lg:pt-32 pb-16 overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 text-left max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-4 px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
                Connect With Us
              </Badge>
              <h1 className="text-6xl font-black tracking-tighter sm:text-8xl leading-[0.9] uppercase">
                Let's Build <br />
                <span className="text-primary">Something Great</span>
              </h1>
            </motion.div>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium max-w-2xl">
              Ready to take the next step in your tech journey? Our team of experts is here to guide you. Reach out for admissions, partnerships, or general inquiries.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full -z-10 opacity-[0.05] pointer-events-none hidden lg:block">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Contact Info & Map */}
          <div className="lg:col-span-5 flex flex-col gap-12">
            <div className="relative aspect-[1/1] sm:aspect-[4/5] overflow-hidden rounded-[3rem] border-8 border-muted shadow-2xl group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15886.68538743128!2d7.6961445!3d5.4053158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1042797e84a28723%3A0xc06930064377041f!2sUkana%20Ikot%20Ntuen%2C%20Akwa%20Ibom!5e0!3m2!1sen!2sng!4v1713360000000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-700"
              ></iframe>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-transparent to-transparent h-40 pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl border-none">
                <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Head Office</p>
                <p className="text-lg font-black uppercase tracking-tighter">No. 1, Nsiak Road, Ukana Ikot Ntuen, Akwa Ibom State</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Phone, title: 'Call Us', content: '07086535431, 08108889805', color: 'text-blue-500' },
                { icon: Mail, title: 'Email Us', content: 'codextremeng@gmail.com', color: 'text-primary' },
              ].map((item) => (
                <div key={item.title} className="flex flex-col gap-4 p-8 rounded-[2rem] border bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-background border shadow-sm ${item.color}`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-black uppercase tracking-tighter text-sm mb-1">{item.title}</h4>
                    <p className="text-sm font-bold leading-tight">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Card className="border-none glass rounded-[3rem] shadow-2xl overflow-hidden">
              <CardContent className="p-10 lg:p-16">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center gap-6 py-16"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <MessageSquare size={44} />
                    </div>
                    <div className="flex flex-col gap-3 max-w-md">
                      <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter">Message Delivered!</h3>
                      <p className="text-muted-foreground font-medium text-base">
                        Your message has been forwarded to <strong className="text-foreground">codextremeng@gmail.com</strong> and copied (CC/BCC) to <strong className="text-foreground">habeox@gmail.com</strong> & <strong className="text-foreground">fidelissibe@gmail.com</strong>.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
                      <Button onClick={() => setSubmitted(false)} variant="outline" className="h-12 px-8 rounded-full font-bold">
                        Send Another Message
                      </Button>
                      {lastSentData && (
                        <a
                          href={`mailto:codextremeng@gmail.com?cc=habeox@gmail.com,fidelissibe@gmail.com&subject=${encodeURIComponent(lastSentData.subject || 'Inquiry')}&body=${encodeURIComponent(
                            `Hello CodeXtreme,\n\n${lastSentData.message || ''}\n\nFrom:\n${lastSentData.name || ''}\n${lastSentData.email || ''}`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
                        >
                          <Mail size={16} /> Open in Email App
                        </a>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <h2 className="text-3xl font-black uppercase tracking-tighter">Send a Message</h2>
                        <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-0.5 text-xs font-bold text-primary">
                          <Mail className="h-3 w-3" /> To codextremeng@gmail.com
                        </span>
                      </div>
                      <p className="text-muted-foreground font-medium text-sm sm:text-base">
                        Fill out the form below. Any message submitted here is delivered directly to <strong className="text-foreground">codextremeng@gmail.com</strong>.
                      </p>
                    </div>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div className="flex flex-col gap-3">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">First Name</label>
                          <Input name="first_name" placeholder="John" className="h-14 rounded-xl bg-background/50 border-muted" required />
                        </div>
                        <div className="flex flex-col gap-3">
                          <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Last Name</label>
                          <Input name="last_name" placeholder="Doe" className="h-14 rounded-xl bg-background/50 border-muted" required />
                        </div>
                      </div>
                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                        <Input name="email" type="email" placeholder="john@example.com" className="h-14 rounded-xl bg-background/50 border-muted" required />
                      </div>
                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Subject</label>
                        <Input name="subject" placeholder="How can we help you?" className="h-14 rounded-xl bg-background/50 border-muted" required />
                      </div>
                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Message</label>
                        <Textarea name="message" placeholder="Type your message here..." rows={5} className="rounded-xl bg-background/50 border-muted resize-none p-4" required />
                      </div>
                      <Button type="submit" size="lg" className="h-16 text-lg font-black uppercase tracking-widest rounded-full shadow-xl shadow-primary/20" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : 'Send Message'} <Send className="ml-2 h-5 w-5" />
                      </Button>
                    </form>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>


    </div>
  );
}
