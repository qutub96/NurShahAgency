import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import FadeIn from "@/components/ui/fade-in";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  country: z.string().min(2, "Country must be at least 2 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    document.title = "Contact Us - Nurshah Export | Let's Talk Business";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Get in touch with Nurshah Export for your cotton and yarn trading needs. Contact us via WhatsApp, email, or our contact form.");
    }
  }, []);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      country: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. We will contact you soon.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="pt-16">
      <section className="golden-ratio-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h1 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">Let's Talk Business</h1>
              <p className="text-xl text-muted-foreground">Ready to start your next trade opportunity? Get in touch with our team.</p>
            </FadeIn>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <FadeIn>
              <div className="bg-card border border-border rounded-xl p-8">
                <h3 className="font-heading font-semibold text-2xl mb-6">Send us a Message</h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your full name" 
                              {...field} 
                              data-testid="input-name"
                            />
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
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="your@email.com" 
                              {...field} 
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your country" 
                              {...field} 
                              data-testid="input-country"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your requirements..."
                              className="resize-vertical"
                              rows={6}
                              {...field} 
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-heading font-semibold"
                      disabled={contactMutation.isPending}
                      data-testid="button-submit"
                    >
                      {contactMutation.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </div>
            </FadeIn>
            
            {/* Contact Information */}
            <div className="space-y-8">
              <FadeIn delay={200}>
                <div className="bg-card border border-border rounded-xl p-8">
                  <h3 className="font-heading font-semibold text-2xl mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <i className="fab fa-whatsapp text-primary-foreground text-xl"></i>
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold">WhatsApp</h4>
                        <a 
                          href="https://wa.me/905377489978" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                          data-testid="contact-whatsapp"
                        >
                          +90 (537) 748 99 78
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <i className="fas fa-envelope text-primary-foreground text-xl"></i>
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold">Email</h4>
                        <a 
                          href="mailto:info@nurshah.com" 
                          className="text-primary hover:underline"
                          data-testid="contact-email"
                        >
                          info@nurshah.com
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <i className="fas fa-map-marker-alt text-primary-foreground text-xl"></i>
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold">Offices</h4>
                        <p className="text-muted-foreground">Turkey & Pakistan</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
              
              <FadeIn delay={400}>
                <div className="bg-primary rounded-xl p-6 text-center">
                  <h4 className="font-heading font-semibold text-xl text-primary-foreground mb-2">Quick Contact</h4>
                  <p className="text-primary-foreground/80 mb-4">Get instant response via WhatsApp</p>
                  <a 
                    href="https://wa.me/905377489978" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-background text-foreground hover:bg-muted px-6 py-3 rounded-lg font-heading font-semibold transition-all duration-300 hover:scale-105"
                    data-testid="quick-contact-whatsapp"
                  >
                    <i className="fab fa-whatsapp text-green-500"></i>
                    Message Now
                  </a>
                </div>
              </FadeIn>
              
              <FadeIn delay={600}>
                <div className="bg-card border border-border rounded-xl p-6 text-center">
                  <h4 className="font-heading font-semibold text-xl mb-4">Follow Us</h4>
                  <div className="flex justify-center gap-4">
                    <a 
                      href="#" 
                      target="_blank" 
                      className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                      data-testid="social-linkedin"
                    >
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a 
                      href="https://wa.me/905377489978" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                      data-testid="social-whatsapp"
                    >
                      <i className="fab fa-whatsapp"></i>
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
