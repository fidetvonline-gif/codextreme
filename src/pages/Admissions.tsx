import * as React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Send, Info, Loader2, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Course } from '@/types';
import { api } from '@/lib/api';

declare global {
  interface Window {
    PaystackPop: any;
  }
}

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [coursesList, setCoursesList] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [paymentSettings, setPaymentSettings] = useState({
    bank_name: 'Zenith Bank',
    account_number: '1234567890',
    account_name: 'CodeXtreme Academy',
    paystack_public_key: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.getPublicData();

        if (data.courses) setCoursesList(data.courses);
        if (data.settings) {
          setPaymentSettings({
            bank_name: data.settings.bank_name || 'Zenith Bank',
            account_number: data.settings.account_number || '1234567890',
            account_name: data.settings.account_name || 'CodeXtreme Academy',
            paystack_public_key: data.settings.paystack_public_key || ''
          });
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const handleCourseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const courseId = e.target.value;
    const course = coursesList.find(c => c.id === courseId);
    setSelectedCourse(course || null);
  };

  const handlePayment = (email: string, amount: number, metadata: any) => {
    return new Promise((resolve, reject) => {
      const handler = window.PaystackPop.setup({
        key: paymentSettings.paystack_public_key || import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_your_key_here',
        email: email,
        amount: amount * 100, // Paystack expects amount in kobo
        currency: 'NGN',
        metadata: metadata,
        callback: (response: any) => {
          resolve(response);
        },
        onClose: () => {
          reject(new Error('Payment window closed'));
        }
      });
      handler.openIframe();
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const name = formData.get('name') as string;
    const courseId = formData.get('course') as string;
    const paymentMethod = formData.get('payment_method') as string;
    const course = coursesList.find(c => c.id === courseId);
    
    if (!course) {
      alert('Please select a valid course');
      setIsLoading(false);
      return;
    }

    const feeAmount = parseFloat(course.fee.replace(/[^0-9.]/g, '')) || 0;

    const admissionData = {
      name: name,
      email: email,
      phone: formData.get('phone'),
      course: course.title,
      status: 'Pending',
      created_at: new Date().toISOString()
    };

    try {
      // 1. Trigger Payment if amount > 0 and method is Paystack
      let paymentResponse: any = null;
      if (feeAmount > 0 && paymentMethod === 'Paystack') {
        try {
          paymentResponse = await handlePayment(email, feeAmount, {
            custom_fields: [
              { display_name: "Course", variable_name: "course", value: course.title },
              { display_name: "Student Name", variable_name: "student_name", value: name }
            ]
          });
        } catch (err) {
          console.error('Payment failed or cancelled:', err);
          setIsLoading(false);
          return;
        }
      }

      // 2. Prepare Payment Data if applicable
      const paymentData = (paymentResponse || paymentMethod === 'Manual Transfer') ? {
        id: paymentResponse ? paymentResponse.reference : `TRF-${Date.now()}`,
        name: name,
        email: email,
        amount: feeAmount,
        course: course.title,
        method: paymentMethod,
        status: paymentMethod === 'Paystack' ? 'Success' : 'Pending',
        created_at: new Date().toISOString()
      } : null;

      // 3. Save Admission & Payment via Server API
      const type = 'admission';
      const submitData = {
        ...admissionData,
        address: formData.get('address'),
        gender: formData.get('gender'),
        mode: formData.get('mode')
      };
      
      const submitResult = await api.submitForm(type, submitData, paymentData);
      
      if (!submitResult.success) {
        throw new Error(submitResult.error || 'Failed to submit application');
      }

      const student = submitResult.data;

      // 4. Send Welcome Notification
      if (student) {
        await api.addNotification(
          student.id,
          "Welcome to CodeXtreme! 🚀",
          "Your application has been received. You can now access your student portal using your Student ID and chosen password if applicable.",
          "info"
        );
      }

      // 5. Auto-onboard if Paystack payment was successful
      if (student && paymentMethod === 'Paystack' && paymentResponse) {
        try {
          await api.onboardStudent({ id: student.id });
        } catch (onboardErr) {
          console.error('Critical: Auto-onboarding failed but payment succeeded:', onboardErr);
        }
      }

      setSubmitted(true);
    } catch (error: any) {
      console.error('Submission error:', error);
      alert(error.message || 'An error occurred during submission. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-6 max-w-md mx-auto"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold">Application Received!</h2>
          <p className="text-lg text-muted-foreground">
            Thank you for applying to CodeXtreme ICT Academy. Our admissions team will review your application and contact you via email within 48 hours.
          </p>
          <div className="flex gap-4">
            <Button onClick={() => setSubmitted(false)} variant="outline">Back to Form</Button>
            <Button onClick={() => window.location.href = '/portal'} className="bg-primary hover:bg-primary/90">Go to Student Portal</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12 pb-24">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Start Your Journey
            </h1>
            <p className="text-xl opacity-90">
              Fill out the form below to apply for your preferred course. Take the first step towards a rewarding tech career.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Full Name</label>
                    <Input name="name" placeholder="John Doe" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Email Address</label>
                    <Input name="email" type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Phone Number</label>
                    <Input name="phone" type="tel" placeholder="07086535431" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Gender</label>
                    <select name="gender" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="text-sm font-bold">Course of Interest</label>
                    <select name="course" onChange={handleCourseChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" required>
                      <option value="">Select a course</option>
                      {coursesList.map(c => (
                        <option key={c.id} value={c.id}>{c.title} ({c.fee})</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Learning Mode</label>
                    <select name="mode" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option>Physical (On-site)</option>
                      <option>Online (Remote)</option>
                      <option>Hybrid</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Preferred Payment Option</label>
                    <select name="payment_option" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option>Full Payment</option>
                      <option>Installmental Payment</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="text-sm font-bold">Payment Method</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                        <input type="radio" name="payment_method" value="Paystack" defaultChecked className="h-4 w-4 text-primary" />
                        <div className="flex flex-col">
                          <span className="font-bold">Paystack (Online)</span>
                          <span className="text-xs text-muted-foreground">Pay with Card, Bank, or USSD</span>
                        </div>
                      </label>
                      <label className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                        <input type="radio" name="payment_method" value="Manual Transfer" className="h-4 w-4 text-primary" />
                        <div className="flex flex-col">
                          <span className="font-bold">Manual Transfer</span>
                          <span className="text-xs text-muted-foreground">Pay via Bank Transfer</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="sm:col-span-2 bg-muted/30 p-6 rounded-2xl border border-muted flex flex-col gap-4">
                    <h4 className="font-bold text-primary flex items-center gap-2">
                      <Info size={18} /> Payment Instructions
                    </h4>
                    <div className="text-sm space-y-2">
                      <p>If you choose <span className="font-bold">Manual Transfer</span>, please pay to the account below and upload your receipt or bring it to the academy.</p>
                      <div className="bg-background p-4 rounded-xl border border-muted space-y-1">
                        <p><span className="text-muted-foreground">Bank:</span> <span className="font-bold">{paymentSettings.bank_name}</span></p>
                        <p><span className="text-muted-foreground">Account Number:</span> <span className="font-bold">{paymentSettings.account_number}</span></p>
                        <p><span className="text-muted-foreground">Account Name:</span> <span className="font-bold">{paymentSettings.account_name}</span></p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="text-sm font-bold">Address</label>
                    <Textarea name="address" placeholder="Your residential address" rows={3} />
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" disabled={isLoading}>
                      {isLoading ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      ) : (
                        <>
                          {selectedCourse ? `Pay ${selectedCourse.fee} & Apply` : 'Select Course to Apply'} 
                          <CreditCard className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="flex flex-col gap-8">
            <Card className="bg-muted border-none">
              <CardContent className="p-8 flex flex-col gap-6">
                <div className="flex items-center gap-3 text-primary">
                  <Info size={24} />
                  <h3 className="text-xl font-bold">Admission Info</h3>
                </div>
                <ul className="flex flex-col gap-4">
                  <li className="flex gap-3">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                    <span className="text-sm">Applications are processed within 48 hours.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                    <span className="text-sm">An entrance assessment may be required for some courses.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                    <span className="text-sm">Flexible payment plans are available for all programs.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                    <span className="text-sm">Classes start on the scheduled dates provided in the course details.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 flex flex-col gap-4">
                <h3 className="text-xl font-bold">Need Assistance?</h3>
                <p className="text-sm text-muted-foreground">Our admissions officers are available to guide you through the process.</p>
                <div className="flex flex-col gap-2 pt-2">
                  <p className="text-sm font-bold">Call: 07086535431, 08108889805</p>
                  <p className="text-sm font-bold">Email: codextremeng@gmail.com</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
