import { motion } from 'motion/react';
import { HelpCircle, ChevronRight, MessageSquare, Phone, Mail } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const faqs = [
  {
    category: "Admissions & Enrollment",
    questions: [
      {
        q: "What are the entry requirements for CodeXtreme ICT Academy?",
        a: "Entry requirements vary by course. For basic digital literacy, there are no prerequisites. For advanced software engineering tracks, a basic understanding of computer operations and logical thinking is recommended."
      },
      {
        q: "How do I apply for a course?",
        a: "You can apply directly through our website by visiting the Admissions page, selecting your desired course, and filling out the registration form. Alternatively, you can visit our physical campus."
      },
      {
        q: "Do you offer online courses?",
        a: "Currently, we focus on high-impact, physical bootcamps to ensure maximum mentorship and hands-on learning. However, we are working on hybrid models for specific certifications."
      }
    ]
  },
  {
    category: "Payment & Fees",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept online payments via Paystack (Debit/Credit Cards), Bank Transfers, and physical cash deposits at our academy office."
      },
      {
        q: "Are there installment payment options?",
        a: "Yes, for our long-term professional courses, we offer flexible payment plans. Usually, a 60% initial deposit is required, with the balance paid within the training duration."
      }
    ]
  },
  {
    category: "Certifications & Career",
    questions: [
      {
        q: "Are your certificates globally recognized?",
        a: "Yes, we provide industry-standard certifications. Our certificates include a unique verification ID that employers can verify on our portal to confirm your training and competence."
      },
      {
        q: "Do you provide job placement after graduation?",
        a: "While we don't guarantee jobs, we provide direct career mentorship, CV reviews, and Portfolio building sessions. We also recommend our top-performing students to our network of partner organizations."
      }
    ]
  }
];

export default function FAQ() {
  return (
    <div className="flex flex-col pb-20">
      {/* Header Section */}
      <section className="relative overflow-hidden bg-background pt-24 pb-16 lg:pt-32 lg:pb-24 border-b">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl font-black tracking-tighter sm:text-7xl uppercase leading-none">
                Frequently Asked <br />
                <span className="text-primary italic">Questions</span>
              </h1>
              <p className="mt-6 text-xl text-muted-foreground font-medium max-w-2xl leading-relaxed">
                Everything you need to know about getting started, payment plans, and kickstarting your tech career at CodeXtreme.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-12">
                {faqs.map((group, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <h2 className="text-2xl font-black uppercase tracking-tighter mb-8 pl-4 border-l-4 border-primary">
                      {group.category}
                    </h2>
                    <Accordion className="w-full space-y-2">
                      {group.questions.map((faq, fIdx) => (
                        <AccordionItem 
                          key={fIdx} 
                          value={`item-${idx}-${fIdx}`}
                          className="border-none bg-muted/30 rounded-3xl overflow-hidden px-8"
                        >
                          <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground text-base leading-relaxed font-medium pb-8 border-t pt-6">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sidebar / Contact Info */}
            <aside className="lg:col-span-4">
              <div className="sticky top-32 flex flex-col gap-8">
                <Card className="border-none shadow-2xl bg-primary text-primary-foreground rounded-[2.5rem] overflow-hidden relative">
                  <CardContent className="p-10 relative z-10">
                    <HelpCircle className="h-12 w-12 mb-6 opacity-30" />
                    <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight mb-4">
                      Still have <br /> questions?
                    </h3>
                    <p className="text-primary-foreground/80 mb-8 font-medium italic">
                      Can't find what you're looking for? Talk to our relationship manager.
                    </p>
                    <Link to="/contact">
                      <Button variant="secondary" className="w-full h-14 rounded-2xl font-bold uppercase tracking-widest gap-2">
                        <MessageSquare size={18} /> Contact Support
                      </Button>
                    </Link>
                  </CardContent>
                  <div className="absolute top-0 right-0 h-full w-full opacity-10 pointer-events-none">
                    <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white blur-3xl opacity-20" />
                  </div>
                </Card>

                <div className="p-8 rounded-[2.5rem] border-2 border-dashed flex flex-col gap-6">
                  <h4 className="font-black uppercase tracking-widest text-xs text-muted-foreground">Direct Access</h4>
                  <div className="flex flex-col gap-4">
                    <a href="tel:07086535431" className="flex items-center gap-4 group">
                      <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <Phone size={20} />
                      </div>
                      <span className="font-bold underline underline-offset-4 decoration-primary/30 group-hover:decoration-primary transition-all">07086535431</span>
                    </a>
                    <a href="mailto:codextremeng@gmail.com" className="flex items-center gap-4 group">
                      <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <Mail size={20} />
                      </div>
                      <span className="font-bold underline underline-offset-4 decoration-primary/30 group-hover:decoration-primary transition-all line-clamp-1">codextremeng@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
