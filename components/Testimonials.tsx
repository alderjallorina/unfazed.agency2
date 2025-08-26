import React from 'react';
import { Card } from './ui/card';
import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  variant?: 'default' | 'compact' | 'featured';
  showTitle?: boolean;
  limit?: number;
}

export function Testimonials({ variant = 'default', showTitle = true, limit }: TestimonialsProps) {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      company: "TechStart Solutions",
      role: "CEO",
      content: "Our Unfazed VA has been absolutely game-changing. She handles all our administrative tasks flawlessly at a fraction of the cost of other agencies. The quality of work and communication is exceptional - we're saving over $800/month compared to our previous provider.",
      rating: 5,
      service: "Administrative Support",
      avatar: "SC"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      company: "Wellness Plus Clinic",
      role: "Practice Manager",
      content: "The customer support VA from Unfazed has improved our patient satisfaction scores by 40% while costing 40% less than local staff. Professional, empathetic, and always goes above and beyond. Best investment we've made.",
      rating: 5,
      service: "Customer Support",
      avatar: "MR"
    },
    {
      id: 3,
      name: "Emily Foster",
      company: "Bloom Digital Marketing",
      role: "Marketing Director",
      content: "Our social media engagement has doubled since working with our Unfazed VA. She creates amazing content and manages our community like a true professional. At $8/hour, it's incredible value - other agencies wanted $25/hour for similar work!",
      rating: 5,
      service: "Social Media Management",
      avatar: "EF"
    },
    {
      id: 4,
      name: "David Kim",
      company: "RealEstate Pro",
      role: "Real Estate Broker",
      content: "The lead generation VA has brought in over 75 qualified leads in just 3 months. Our conversion rate has never been better. The ROI speaks for itself - we're saving $1,200/month compared to hiring locally.",
      rating: 5,
      service: "Lead Generation",
      avatar: "DK"
    },
    {
      id: 5,
      name: "Jennifer Walsh",
      company: "Creative Studio Labs",
      role: "Founder",
      content: "Working with Unfazed has been seamless from day one. Our VA understands our brand perfectly and delivers consistent, high-quality work at unbeatable rates. It's like having a full-time team member for a fraction of the cost.",
      rating: 5,
      service: "Content Creation",
      avatar: "JW"
    },
    {
      id: 6,
      name: "Robert Thompson",
      company: "CloudTech Industries",
      role: "CTO",
      content: "The technical support VA has been invaluable for our software maintenance and user support. Knowledgeable, responsive, and always professional. At $16/hour, we're getting senior-level expertise at junior-level pricing.",
      rating: 5,
      service: "Technical Support",
      avatar: "RT"
    },
    {
      id: 7,
      name: "Lisa Park",
      company: "Financial Consulting Group",
      role: "Managing Partner",
      content: "Our bookkeeping VA keeps our finances organized and up-to-date at a fraction of what we used to pay our local accountant. The monthly reports are detailed and accurate. Amazing value for money.",
      rating: 5,
      service: "Bookkeeping",
      avatar: "LP"
    },
    {
      id: 8,
      name: "Mark Stevens",
      company: "E-commerce Plus",
      role: "Operations Manager",
      content: "Since partnering with Unfazed, our customer response time has improved by 75% while our support costs dropped by 50%. The team is professional, efficient, and truly cares about our success.",
      rating: 5,
      service: "Customer Support",
      avatar: "MS"
    }
  ];

  const displayedTestimonials = limit ? testimonials.slice(0, limit) : testimonials;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  if (variant === 'compact') {
    return (
      <div className="space-y-4">
        {showTitle && (
          <h3 className="text-xl font-bold text-foreground mb-4">What Our Clients Say</h3>
        )}
        {displayedTestimonials.slice(0, 3).map((testimonial) => (
          <div key={testimonial.id} className="p-4 bg-accent/50 rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-primary-foreground">{testimonial.avatar}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-sm">{testimonial.name}</span>
                  <div className="flex space-x-1">{renderStars(testimonial.rating)}</div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "{testimonial.content.slice(0, 150)}..."
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'featured') {
    const featured = testimonials[0];
    return (
      <Card className="p-8 text-center max-w-2xl mx-auto">
        <Quote className="w-12 h-12 text-primary mx-auto mb-6" />
        <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
          "{featured.content}"
        </blockquote>
        <div className="flex justify-center mb-4">
          {renderStars(featured.rating)}
        </div>
        <div className="flex items-center justify-center space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <span className="font-bold text-primary-foreground">{featured.avatar}</span>
          </div>
          <div className="text-left">
            <div className="font-semibold text-foreground">{featured.name}</div>
            <div className="text-sm text-muted-foreground">{featured.role}, {featured.company}</div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div>
      {showTitle && (
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by 100+ Businesses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
            See what our clients say about their virtual assistant experience
          </p>
          <p className="text-primary font-semibold">
            Premium quality at unbeatable prices - that's the Unfazed difference
          </p>
        </div>
      )}
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedTestimonials.map((testimonial) => (
          <Card key={testimonial.id} className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex space-x-1">
                {renderStars(testimonial.rating)}
              </div>
              <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                {testimonial.service}
              </span>
            </div>
            
            <blockquote className="text-muted-foreground mb-6 flex-1 leading-relaxed">
              "{testimonial.content}"
            </blockquote>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">{testimonial.avatar}</span>
              </div>
              <div>
                <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                <div className="text-xs text-muted-foreground">{testimonial.company}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}