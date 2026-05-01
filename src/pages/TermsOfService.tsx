import { motion } from 'motion/react';
import { Gavel, CheckCircle2, AlertTriangle, Scale, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function TermsOfService() {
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
            <Gavel size={14} /> Legal Agreement
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-black tracking-tighter sm:text-7xl uppercase leading-none"
          >
            Terms of <span className="text-primary italic">Service</span>
          </motion.h1>
          <p className="mt-8 text-xl text-muted-foreground font-medium text-center italic">
            Effective Date: {currentDate}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white p-12 lg:p-20 rounded-[3rem] shadow-sm border border-muted/50">
            <div className="prose prose-lg prose-slate max-w-full font-medium text-muted-foreground space-y-12">
              
              <div className="p-8 rounded-3xl bg-muted/30 border-l-4 border-primary">
                <p className="font-bold text-foreground leading-relaxed italic">
                  By accessing the website at <span className="text-primary">codextreme.academy</span> and enrolling in our programs, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-2 w-8 bg-primary rounded-full"></span>
                  1. Admission & Enrollment
                </h2>
                <p>
                  CodeXtreme ICT Academy reserves the right to refuse admission to any applicant who does not meet our minimum requirements or whose conduct is deemed incompatible with our learning environment. Enrollment is only confirmed upon receipt of the required initial deposit or full payment.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-2 w-8 bg-primary rounded-full"></span>
                  2. Use License
                </h2>
                <p>Permission is granted to temporarily view and use the training materials provided during your course for personal, non-commercial transitory learning purposes only. Under this license you may not:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Modify or copy the materials for resale.</li>
                  <li>Use the materials for any commercial purpose or public display.</li>
                  <li>Attempt to decompile or reverse engineer any software used on the CodeXtreme platform.</li>
                  <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-2 w-8 bg-primary rounded-full"></span>
                  3. Payment & Refunds
                </h2>
                <p>
                  Course fees must be paid according to the agreed schedule. We operate a strict performance-based refund policy. Once a course has commenced and materials have been issued, refunds are generally not provided except in documented cases of medical emergencies or extreme circumstances beyond the student's control.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-2 w-8 bg-primary rounded-full"></span>
                  4. Certification
                </h2>
                <p>
                  Certificates are awarded based on merit. Students must complete at least 80% of the class attendance, pass the final project evaluations, and fulfill all financial obligations to be eligible for certification. CodeXtreme reserves the right to revoke any certificate if it is discovered that the recipient engaged in academic dishonesty.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter flex items-center gap-3">
                  <span className="h-2 w-8 bg-primary rounded-full"></span>
                  5. Governing Law
                </h2>
                <p>
                  These terms and conditions are governed by and construed in accordance with the laws of Nigeria, and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
                </p>
              </div>

              <div className="pt-12 border-t border-muted">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-none bg-primary/5 rounded-[2rem]">
                    <CardContent className="p-8 flex flex-col gap-4">
                      <Scale className="text-primary h-8 w-8" />
                      <h3 className="font-bold uppercase tracking-tighter text-foreground leading-tight">Acceptance</h3>
                      <p className="text-sm">By using this site, you signify your acceptance of these terms.</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none bg-primary/5 rounded-[2rem]">
                    <CardContent className="p-8 flex flex-col gap-4">
                      <BookOpen className="text-primary h-8 w-8" />
                      <h3 className="font-bold uppercase tracking-tighter text-foreground leading-tight">Modification</h3>
                      <p className="text-sm">We may revise these terms of service at any time without notice.</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
