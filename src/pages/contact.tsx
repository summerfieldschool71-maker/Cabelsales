import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().regex(/^(?:\+91|0)?[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number."),
  email: z.string().email("Please enter a valid email address.").optional().or(z.literal("")),
  description: z.string().min(10, "Please provide at least 10 characters describing your requirement."),
});

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      description: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsSubmitting(false);
    toast({
      title: "Quote Request Sent!",
      description: "Our sales team will contact you shortly.",
      variant: "default",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Page Hero */}
        <section className="bg-slate-900 pt-16 pb-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
          <div className="absolute -top-48 -right-48 w-96 h-96 bg-primary/40 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-md tracking-tight">Contact Cable<span className="text-accent">Sale</span></h1>
            <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto font-medium">
              Get an instant quote for your bulk cable requirements. Our expert sales team is ready to assist you.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 sm:py-20 -mt-16 relative z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-200">
              
              {/* LEFT: Contact Details */}
              <div className="lg:w-5/12 bg-slate-50 p-6 sm:p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-slate-200">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">Get in Touch</h2>
                
                <div className="space-y-6 sm:space-y-8 mb-10">
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <MapPin className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1 text-lg">Corporate Office</h4>
                      <p className="text-slate-600 font-medium leading-relaxed">
                        CableSale Distributors<br />
                        A-12, Okhla Industrial Area Phase-I<br />
                        New Delhi, India 110020
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Phone className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1 text-lg">Phone</h4>
                      <p className="text-slate-600 font-medium">
                        <a href="tel:+919810000000" className="hover:text-accent transition-colors">+91 98100 00000</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Mail className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1 text-lg">Email</h4>
                      <p className="text-slate-600 font-medium">
                        <a href="mailto:sales@cablesale.in" className="hover:text-accent transition-colors">sales@cablesale.in</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Clock className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1 text-lg">Business Hours</h4>
                      <p className="text-slate-600 font-medium">
                        Mon – Sat, 9:30 AM – 7:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                   <div className="inline-block bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-700 shadow-sm">
                     GSTIN: <span className="text-primary ml-1">07AAACC1234D1Z5</span>
                   </div>
                </div>

                <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden shadow-inner border border-slate-200 group relative">
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x390ce3d6a9a0808b%3A0xe54d92fa62772599!2sOkhla%20Industrial%20Estate%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="CableSale Location"
                  ></iframe>
                </div>
              </div>

              {/* RIGHT: Contact Form */}
              <div className="lg:w-7/12 p-6 sm:p-8 md:p-12">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">Request a Quote</h3>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700 font-bold">Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="h-12 sm:h-14 bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:border-primary transition-all font-medium" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700 font-bold">Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98100 00000" className="h-12 sm:h-14 bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:border-primary transition-all font-medium" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700 font-bold">Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="john@company.com" className="h-12 sm:h-14 bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:border-primary transition-all font-medium" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700 font-bold">Requirements *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please describe the cable types, specifications, and quantities you need..." 
                              className="min-h-[150px] sm:min-h-[180px] resize-none bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:border-primary transition-all font-medium p-4" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full h-14 sm:h-16 text-base sm:text-lg font-bold bg-accent hover:bg-accent/90 text-white mt-4 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                          Sending Request...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-6 w-6" />
                          Send Quote Request
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
              
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
