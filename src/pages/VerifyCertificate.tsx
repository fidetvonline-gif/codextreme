import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Award, Search, Loader2, CheckCircle2, XCircle, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Certificate } from '@/types';
import { api } from '@/lib/api';

export default function VerifyCertificate() {
  const [certId, setCertId] = useState('');
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;

    setIsLoading(true);
    setError(null);
    setCertificate(null);

    try {
      const data = await api.verifyCertificate(certId.trim());
      
      setCertificate(data);
    } catch (err: any) {
      setError(err.message || 'Verification failed. Please check the ID.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-20 pb-20 pt-20">
      {/* Header */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 text-center max-w-3xl mx-auto">
          <Badge variant="outline" className="w-fit mx-auto px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
            Verification Portal
          </Badge>
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl uppercase leading-none text-balance">
            Verify <span className="text-primary italic">Credentials</span>
          </h1>
          <p className="text-lg text-muted-foreground font-medium leading-relaxed">
            Validate the authenticity of CodeXtreme ICT Academy certificates by entering the unique Certificate ID below.
          </p>
        </div>
      </section>

      {/* Verification Form */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto flex flex-col gap-12">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-muted/30">
            <CardContent className="p-10">
              <form onSubmit={handleVerify} className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-4">Certificate ID</label>
                  <div className="relative group">
                    <Award className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-primary transition-transform group-focus-within:scale-110" />
                    <Input 
                      value={certId}
                      onChange={e => setCertId(e.target.value)}
                      placeholder="e.g. CX-CERT-123456" 
                      className="h-20 pl-16 pr-6 rounded-[2rem] text-xl font-bold border-none bg-background shadow-inner placeholder:opacity-30"
                      required
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="h-20 rounded-[2rem] font-black uppercase tracking-widest text-lg shadow-2xl shadow-primary/20"
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="mr-3 h-6 w-6 animate-spin" /> : <Search className="mr-3 h-6 w-6" />}
                  {isLoading ? 'Verifying...' : 'Verify Certificate'}
                </Button>
              </form>
            </CardContent>
          </Card>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-4 p-8 rounded-[2.5rem] bg-destructive/10 border border-destructive/20 text-destructive"
              >
                <div className="h-12 w-12 rounded-2xl bg-destructive/10 flex items-center justify-center shrink-0">
                  <XCircle size={28} />
                </div>
                <div className="flex flex-col">
                  <span className="font-black uppercase tracking-widest text-xs">Invalid Credential</span>
                  <p className="font-bold">{error}</p>
                </div>
              </motion.div>
            )}

            {certificate && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-8"
              >
                <div className="flex items-center gap-4 p-8 rounded-[2.5rem] bg-green-500/10 border border-green-500/20 text-green-600">
                  <div className="h-12 w-12 rounded-2xl bg-green-500/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={28} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-black uppercase tracking-widest text-xs">Authentication Successful</span>
                    <p className="font-bold">This is a valid CodeXtreme ICT Academy credential.</p>
                  </div>
                </div>

                <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                       <div className="p-10 flex flex-col gap-8 bg-muted/20">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Student Name</span>
                            <span className="text-2xl font-black tracking-tight">{certificate.student_name}</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Certified Course</span>
                            <span className="text-2xl font-black tracking-tight text-primary">{certificate.course_name}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Issue Date</span>
                              <span className="font-bold">{new Date(certificate.issue_date).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Verify ID</span>
                              <span className="font-mono font-bold text-sm">{certificate.certificate_id}</span>
                            </div>
                          </div>
                          <div className="flex flex-col gap-3 pt-6">
                             <Button className="h-14 rounded-2xl font-bold uppercase tracking-widest gap-2">
                                <Download size={18} /> Download Copy
                             </Button>
                             <Button variant="outline" className="h-14 rounded-2xl font-bold uppercase tracking-widest gap-2">
                                <ExternalLink size={18} /> Share Credential
                             </Button>
                          </div>
                       </div>
                       <div className="relative aspect-[1.414/1] bg-muted overflow-hidden md:h-auto">
                          <img 
                            src={certificate.image_url} 
                            alt="Certificate Preview" 
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
                       </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/40 max-w-md mx-auto leading-relaxed">
          CodeXtreme ICT Academy guarantees the integrity of every issued digital credential through secure cryptographic verification.
        </p>
      </section>
    </div>
  );
}
