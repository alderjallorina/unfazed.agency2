import React from 'react';
import { Button } from './ui/button';
import { Testimonials } from './Testimonials';
import { Calculator, Users, Award, Clock } from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const stats = [
    { icon: Users, value: '100+', label: 'Happy Clients' },
    { icon: Clock, value: '10k+', label: 'Hours Completed' },
    { icon: Award, value: '98%', label: 'Satisfaction Rate' },
    { icon: Users, value: '25+', label: 'Skilled VAs' }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Efficient.<br />
              Reliable.<br />
              <span className="text-primary">Unfazed.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-4 leading-relaxed">
              We provide expert virtual assistant services to help entrepreneurs and businesses scale without the overhead.
            </p>
            
            <p className="text-xl md:text-2xl font-semibold text-primary max-w-2xl mx-auto mb-8">
              Premium quality at unbeatable prices - starting from just $4/hour
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onPageChange('contact')}
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
              >
                Get Started Today
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => onPageChange('services')}
                className="px-8 py-3 text-lg"
              >
                Take VA Quiz
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Why Choose Unfazed?</h2>
            <p className="text-muted-foreground">Better quality, lower cost - that's our promise</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Quick Services Preview */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            How We Help Your Business Grow
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg mb-4 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Administrative Support</h3>
              <p className="text-muted-foreground mb-2">Email management, scheduling, data entry, and more</p>
              <p className="text-primary font-semibold">Starting at $4.80/hour</p>
            </div>
            
            <div className="p-6 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg mb-4 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Customer Support</h3>
              <p className="text-muted-foreground mb-2">Live chat, phone support, and ticket management</p>
              <p className="text-primary font-semibold">Starting at $6.40/hour</p>
            </div>
            
            <div className="p-6 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg mb-4 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Digital Marketing</h3>
              <p className="text-muted-foreground mb-2">Social media management and content creation</p>
              <p className="text-primary font-semibold">Starting at $8/hour</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tools Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            Find Your Perfect Match
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-card border border-border rounded-lg">
              <Calculator className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Pricing Calculator</h3>
              <p className="text-muted-foreground mb-6">
                Get instant estimates for your virtual assistant needs based on services and hours required.
              </p>
              <Button 
                onClick={() => onPageChange('services')}
                className="w-full"
              >
                Calculate Pricing
              </Button>
            </div>
            
            <div className="p-8 bg-card border border-border rounded-lg">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">VA Matching Quiz</h3>
              <p className="text-muted-foreground mb-6">
                Take our quick quiz to find the perfect virtual assistant for your specific business needs.
              </p>
              <Button 
                onClick={() => onPageChange('services')}
                className="w-full"
              >
                Take Quiz
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Testimonials variant="featured" showTitle={false} />
        </div>
      </section>

      {/* Compact Testimonials */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Why Clients Choose Unfazed
              </h2>
              <p className="text-muted-foreground mb-6">
                Our virtual assistants are carefully vetted professionals who become true partners in your business success - at prices that make sense.
              </p>
              <Button onClick={() => onPageChange('projects')}>
                View All Success Stories
              </Button>
            </div>
            <div className="lg:col-span-2">
              <Testimonials variant="compact" showTitle={false} limit={3} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}