import React, { useState } from 'react';
import { FileText, Headphones, Share2, Calculator, Code, Mail, Users, DollarSign } from 'lucide-react';
import { PricingCalculator } from './PricingCalculator';
import { VAMatchingQuiz } from './VAMatchingQuiz';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ServicesPage() {
  const [activeTab, setActiveTab] = useState('services');

  const services = [
    {
      icon: FileText,
      title: "Administrative Support",
      description: "Complete administrative assistance to keep your business running smoothly and efficiently.",
      features: ["Email Management", "Calendar Scheduling", "Data Entry", "Document Preparation"]
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Professional customer service that represents your brand with excellence and care.",
      features: ["Live Chat Support", "Phone Support", "Ticket Management", "Customer Onboarding"]
    },
    {
      icon: Share2,
      title: "Social Media Management",
      description: "Strategic social media presence that engages your audience and builds your brand.",
      features: ["Content Creation", "Post Scheduling", "Community Management", "Analytics Reporting"]
    },
    {
      icon: Calculator,
      title: "Bookkeeping & Finance",
      description: "Accurate financial record keeping and reporting to keep your books organized.",
      features: ["Invoice Management", "Expense Tracking", "Financial Reports", "Payroll Support"]
    },
    {
      icon: Code,
      title: "Technical Support",
      description: "Technical assistance and digital solutions to optimize your business operations.",
      features: ["Website Maintenance", "Software Support", "Database Management", "Tech Training"]
    },
    {
      icon: Mail,
      title: "Lead Generation",
      description: "Strategic outreach and lead qualification to grow your customer base effectively.",
      features: ["Research & Prospecting", "Cold Email Campaigns", "Lead Qualification", "CRM Management"]
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Services & Tools
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              From comprehensive services to helpful tools - everything you need to find and price your perfect virtual assistant.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="services" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Our Services
              </TabsTrigger>
              <TabsTrigger value="pricing" className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Pricing Calculator
              </TabsTrigger>
              <TabsTrigger value="quiz" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                VA Matching Quiz
              </TabsTrigger>
            </TabsList>

            <TabsContent value="services" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <div
                      key={index}
                      className="sticky-note p-6 rounded-lg relative"
                      style={{
                        background: 'var(--yellow-accent)',
                        color: 'var(--yellow-foreground)',
                      }}
                    >
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-black/10 rounded-lg flex items-center justify-center mr-4">
                          <IconComponent className="w-6 h-6 text-black" />
                        </div>
                        <h3 className="text-xl font-bold text-black">{service.title}</h3>
                      </div>
                      
                      <p className="text-black/80 mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-black/70">
                            <div className="w-1.5 h-1.5 bg-black/50 rounded-full mr-2"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
              
              {/* Call to Action */}
              <div className="mt-16 text-center">
                <div className="bg-card border border-border rounded-lg p-8 max-w-4xl mx-auto">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Need Something Custom?
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Every business is unique. If you don't see exactly what you need, let's discuss a custom solution tailored to your specific requirements.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button onClick={() => setActiveTab('quiz')}>
                      Take Matching Quiz
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => setActiveTab('pricing')}
                    >
                      Calculate Pricing
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="pricing">
              <PricingCalculator />
            </TabsContent>

            <TabsContent value="quiz">
              <VAMatchingQuiz />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}