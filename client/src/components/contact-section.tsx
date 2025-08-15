import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { businessInfo, type ContactFormData } from "@/lib/types";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().optional(),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const submitContactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contacts", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for your interest. We will contact you soon to schedule your consultation.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactForm) => {
    submitContactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-burgundy mb-6" data-testid="text-contact-title">
            Visit Our Boutique
          </h2>
          <p className="text-xl text-charcoal/70 max-w-3xl mx-auto" data-testid="text-contact-description">
            Experience the art of couture fashion in person. Book your appointment for personalized styling and exclusive consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="font-playfair text-3xl font-bold text-burgundy mb-8" data-testid="text-get-in-touch">
              Get in Touch
            </h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start" data-testid="contact-address">
                <div className="w-12 h-12 bg-burgundy rounded-full flex items-center justify-center mr-4 mt-1">
                  <i className="fas fa-map-marker-alt text-gold"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Address</h4>
                  <p className="text-charcoal/70" data-testid="text-business-address">
                    {businessInfo.address}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start" data-testid="contact-phone">
                <div className="w-12 h-12 bg-burgundy rounded-full flex items-center justify-center mr-4 mt-1">
                  <i className="fas fa-phone text-gold"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Phone</h4>
                  <p className="text-charcoal/70">
                    <a href={`tel:${businessInfo.phone}`} className="hover:text-burgundy transition-colors" data-testid="link-phone">
                      +91 {businessInfo.phone}
                    </a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start" data-testid="contact-social">
                <div className="w-12 h-12 bg-burgundy rounded-full flex items-center justify-center mr-4 mt-1">
                  <i className="fab fa-instagram text-gold"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Social Media</h4>
                  <p className="text-charcoal/70">
                    <a 
                      href={`https://instagram.com/${businessInfo.instagram.replace('@', '')}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-burgundy transition-colors"
                      data-testid="link-instagram"
                    >
                      {businessInfo.instagram}
                    </a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start" data-testid="contact-hours">
                <div className="w-12 h-12 bg-burgundy rounded-full flex items-center justify-center mr-4 mt-1">
                  <i className="fas fa-clock text-gold"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Store Hours</h4>
                  <div className="text-charcoal/70">
                    <p data-testid="text-hours-weekdays">{businessInfo.hours.weekdays}</p>
                    <p data-testid="text-hours-sunday">{businessInfo.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="font-semibold text-charcoal mb-4">Find Us on Map</h4>
              <div className="h-64 bg-gray-200 rounded-xl flex items-center justify-center" data-testid="map-placeholder">
                <div className="text-center text-charcoal/60">
                  <i className="fas fa-map text-2xl mb-2"></i>
                  <p>Interactive Map Loading...</p>
                  <p className="text-sm mt-2">Bliss County, Pune, Maharashtra</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-playfair text-3xl font-bold text-burgundy mb-8" data-testid="text-book-consultation">
              Book Consultation
            </h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input 
                    id="firstName"
                    {...form.register("firstName")}
                    placeholder="Your first name"
                    data-testid="input-firstname"
                  />
                  {form.formState.errors.firstName && (
                    <p className="text-red-500 text-sm mt-1">{form.formState.errors.firstName.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName"
                    {...form.register("lastName")}
                    placeholder="Your last name"
                    data-testid="input-lastname"
                  />
                  {form.formState.errors.lastName && (
                    <p className="text-red-500 text-sm mt-1">{form.formState.errors.lastName.message}</p>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    {...form.register("email")}
                    placeholder="your@email.com"
                    data-testid="input-email"
                  />
                  {form.formState.errors.email && (
                    <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input 
                    id="phone"
                    type="tel"
                    {...form.register("phone")}
                    placeholder="+91 XXXXX XXXXX"
                    data-testid="input-phone"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="service">Service Interest</Label>
                <Select value={form.watch("service")} onValueChange={(value) => form.setValue("service", value)}>
                  <SelectTrigger data-testid="select-service">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="saree-consultation">Saree Selection Consultation</SelectItem>
                    <SelectItem value="suits-consultation">Traditional Suits Consultation</SelectItem>
                    <SelectItem value="bridal-collection">Bridal Collection (Sarees & Suits)</SelectItem>
                    <SelectItem value="custom-stitching">Custom Blouse & Alterations</SelectItem>
                    <SelectItem value="general-inquiry">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message"
                  {...form.register("message")}
                  rows={4}
                  placeholder="Tell us about your saree/suit preferences, occasion, and requirements..."
                  className="resize-none"
                  data-testid="textarea-message"
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={submitContactMutation.isPending}
                className="w-full gold-gradient text-charcoal py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all transform hover:scale-105"
                data-testid="button-submit-consultation"
              >
                {submitContactMutation.isPending ? "Sending..." : "Book Your Consultation"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
