import { motion } from 'motion/react';
import { ShieldCheck, Mail, Calendar, Eye, Terminal } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function PrivacyPolicy() {
  const currentDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric', day: 'numeric' });

  return (
    <div className="flex flex-col pb-20">
      {/* Header */}
      <section className="relative overflow-hidden bg-background pt-24 pb-16 lg:pt-32 lg:pb-24 border-b">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px]"
          >
            <ShieldCheck size={14} /> Security First
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-black tracking-tighter sm:text-7xl uppercase leading-none"
          >
            Privacy <span className="text-primary italic">Policy</span>
          </motion.h1>
          <p className="mt-8 text-xl text-muted-foreground font-medium text-center italic">
            Last Updated: {currentDate}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white p-12 lg:p-20 rounded-[3rem] shadow-sm border border-muted/50">
            <div className="prose prose-lg prose-slate max-w-full font-medium text-muted-foreground space-y-12">
              
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-8 w-2 bg-primary rounded-full"></span>
                  1. Introduction
                </h2>
                <p>
                  At CodeXtreme ICT Academy, we respect your privacy and are committed to protecting your personal data. This privacy policy informs you about how we look after your personal data when you visit our website or enroll in our courses and tells you about your privacy rights.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-8 w-2 bg-primary rounded-full"></span>
                  2. Data We Collect
                </h2>
                <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Identity Data:</strong> First name, last name, and username.</li>
                  <li><strong>Contact Data:</strong> Email address, telephone numbers, and physical address.</li>
                  <li><strong>Financial Data:</strong> Bank account and payment card details (processed securely via Paystack).</li>
                  <li><strong>Transaction Data:</strong> Details about payments to and from you and other details of courses you have purchased from us.</li>
                  <li><strong>Technical Data:</strong> Internet protocol (IP) address, your login data, browser type and version.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-8 w-2 bg-primary rounded-full"></span>
                  3. How We Use Your Data
                </h2>
                <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To register you as a new student.</li>
                  <li>To process and deliver your course materials.</li>
                  <li>To verify your certificate authenticity via our portal.</li>
                  <li>To manage our relationship with you, including notifying you about changes to our terms or policy.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-8 w-2 bg-primary rounded-full"></span>
                  4. Data Security
                </h2>
                <p>
                  We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. For example, all administrative access is protected by encrypted authentication, and payment data is handled by industry-leading secure payment processors.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-8 w-2 bg-primary rounded-full"></span>
                  5. Your Legal Rights
                </h2>
                <p>
                  Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, or object to processing.
                </p>
              </div>

              <div className="pt-12 border-t border-muted">
                <Card className="border-none bg-muted/30 rounded-[2rem]">
                  <CardContent className="p-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Mail size={32} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-xl font-bold uppercase tracking-tighter text-foreground leading-none">Questions or Concerns?</h3>
                      <p className="text-sm font-medium">Please contact our Data Protection Officer at: <span className="text-primary font-bold">codextremeng@gmail.com</span></p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
