import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, MapPin, Clock, Star, CheckCircle } from 'lucide-react';
import { Testimonials } from './Testimonials';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    hours: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    alert('Thank you for your inquiry! We\'ll get back to you within 24 hours.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      info: "hello@unfazed.agency",
      description: "Get a response within 24 hours"
    },
    {
      icon: MapPin,
      title: "Location",
      info: "Remote Team Worldwide",
      description: "Virtual assistants in multiple time zones"
    },
    {
      icon: Clock,
      title: "Response Time",
      info: "Within 24 hours",
      description: "Fast turnaround on all inquiries"
    }
  ];

  const guarantees = [
    { icon: CheckCircle, text: "Pre-screened, vetted professionals" },
    { icon: CheckCircle, text: "30-day satisfaction guarantee" },
    { icon: CheckCircle, text: "Dedicated account manager" },
    { icon: CheckCircle, text: "Flexible contracts, scale anytime" }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Get Your Virtual Assistant
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
              Ready to delegate and scale? Let's discuss your needs and match you with the perfect virtual assistant for your business.
            </p>
            <p className="text-xl font-semibold text-primary">
              Premium quality starting from just $4/hour - better service, lower cost
            </p>
            
            {/* Trust indicators */}
            <div className="flex items-center justify-center space-x-6 mt-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>4.9/5 Client Rating</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>100+ Happy Clients</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>24hr Response</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Tell us about your needs</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Company
                    </label>
                    <Input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
                    >
                      <option value="">Select a service</option>
                      <option value="administrative">Administrative Support</option>
                      <option value="customer-support">Customer Support</option>
                      <option value="social-media">Social Media Management</option>
                      <option value="bookkeeping">Bookkeeping & Finance</option>
                      <option value="technical">Technical Support</option>
                      <option value="lead-generation">Lead Generation</option>
                      <option value="custom">Custom Solution</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Hours Needed Per Week
                  </label>
                  <select
                    name="hours"
                    value={formData.hours}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
                  >
                    <option value="">Select hours</option>
                    <option value="5-10">5-10 hours/week</option>
                    <option value="10-20">10-20 hours/week</option>
                    <option value="20-30">20-30 hours/week</option>
                    <option value="30-40">30-40 hours/week</option>
                    <option value="40+">40+ hours/week (Full-time)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Project Details *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full"
                    placeholder="Describe the tasks you need help with, your timeline, and any specific requirements..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Get Matched with a VA
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Let's get started</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Whether you need ongoing support or help with a specific project, we'll match you with a skilled virtual assistant who understands your business needs and can deliver results - all at industry-leading prices.
                </p>
              </div>

              <div className="grid gap-6">
                {contactInfo.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                        <p className="text-primary mb-1">{item.info}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Our Guarantee */}
              <div className="bg-accent/50 rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">Our Guarantee</h3>
                <div className="space-y-3">
                  {guarantees.map((guarantee, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <guarantee.icon className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-foreground">{guarantee.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Preview */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">Our Competitive Rates</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Administrative Tasks</span>
                    <span className="text-foreground font-semibold">$4.80/hour</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer Support</span>
                    <span className="text-foreground font-semibold">$6.40/hour</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Social Media Management</span>
                    <span className="text-foreground font-semibold">$8/hour</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Specialized Services</span>
                    <span className="text-foreground font-semibold">$12-20/hour</span>
                  </div>
                  <div className="border-t pt-3 mt-3">
                    <p className="text-xs text-green-600 font-medium">
                      Save 30-50% compared to competitors while getting better quality!
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Rates vary based on experience and project complexity
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Testimonials */}
          <section className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Join 100+ Satisfied Clients
              </h2>
              <p className="text-muted-foreground">
                See what business owners say about working with our virtual assistants
              </p>
            </div>
            <Testimonials variant="compact" showTitle={false} limit={6} />
          </section>
        </div>
      </section>
    </div>
  );
}