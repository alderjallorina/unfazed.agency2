import React from 'react';
import { ExternalLink, Calendar, Tag, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { Testimonials } from './Testimonials';

export function ProjectsPage() {
  const projects = [
    {
      title: "E-commerce Growth Support",
      category: "Administrative & Customer Support",
      date: "December 2024",
      description: "Provided comprehensive support for online retailer including customer service, order processing, and inventory management, resulting in 40% efficiency improvement.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&auto=format",
      tags: ["Customer Support", "Admin Support", "E-commerce"],
      results: "40% efficiency increase, 95% customer satisfaction",
      metrics: {
        efficiency: "+40%",
        satisfaction: "95%",
        savings: "$1,200/mo"
      }
    },
    {
      title: "SaaS Customer Onboarding",
      category: "Customer Success",
      date: "November 2024",
      description: "Developed and managed customer onboarding process for B2B SaaS company, reducing churn by 30% and improving user activation rates.",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop&auto=format",
      tags: ["Customer Success", "Process Development", "SaaS"],
      results: "30% churn reduction, 85% user activation rate",
      metrics: {
        churn: "-30%",
        activation: "85%",
        revenue: "+$8k/mo"
      }
    },
    {
      title: "Real Estate Lead Generation",
      category: "Lead Generation & CRM",
      date: "October 2024",
      description: "Managed lead generation campaign for real estate agency, qualifying prospects and maintaining CRM system, generating 75+ qualified leads monthly.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop&auto=format",
      tags: ["Lead Generation", "CRM Management", "Real Estate"],
      results: "75+ monthly qualified leads, 25% conversion rate",
      metrics: {
        leads: "75+/mo",
        conversion: "25%",
        deals: "19/mo"
      }
    },
    {
      title: "Healthcare Practice Management",
      category: "Administrative Support",
      date: "September 2024",
      description: "Streamlined administrative processes for medical practice including appointment scheduling, patient communication, and insurance verification.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&auto=format",
      tags: ["Healthcare", "Scheduling", "Patient Communication"],
      results: "50% reduction in administrative overhead",
      metrics: {
        overhead: "-50%",
        appointments: "+30%",
        satisfaction: "92%"
      }
    },
    {
      title: "Social Media Growth Campaign",
      category: "Digital Marketing",
      date: "August 2024",
      description: "Created and managed social media strategy for fitness brand, growing followers by 200% and increasing engagement rates significantly.",
      image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&h=400&fit=crop&auto=format",
      tags: ["Social Media", "Content Creation", "Fitness"],
      results: "200% follower growth, 120% engagement increase",
      metrics: {
        followers: "+200%",
        engagement: "+120%",
        leads: "42/mo"
      }
    },
    {
      title: "Tech Startup Operations",
      category: "Operations Management",
      date: "July 2024",
      description: "Provided operational support for tech startup including project management, vendor coordination, and team communication systems.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&auto=format",
      tags: ["Operations", "Project Management", "Startups"],
      results: "60% improvement in project delivery times",
      metrics: {
        delivery: "+60%",
        projects: "12/mo",
        savings: "$4k/mo"
      }
    }
  ];

  const overallStats = [
    { icon: TrendingUp, value: "89%", label: "Average Efficiency Gain" },
    { icon: Users, value: "100+", label: "Businesses Served" },
    { icon: DollarSign, value: "$480k", label: "Client Cost Savings" },
    { icon: Calendar, value: "24hrs", label: "Average Response Time" }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Success Stories & Results
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
              See how our virtual assistants have helped businesses streamline operations, improve efficiency, and achieve their goals.
            </p>
            <p className="text-primary font-semibold">
              Premium results at unbeatable prices - better quality, lower cost
            </p>
          </div>

          {/* Overall Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 p-8 bg-accent/30 rounded-lg">
            {overallStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <IconComponent className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Value Proposition Banner */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mb-12 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">Our Competitive Advantage</h3>
            <p className="text-muted-foreground">
              We deliver the same quality results as premium agencies but at 30-50% lower rates. 
              Our efficient operations and global talent network allow us to offer unbeatable value.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="aspect-video bg-muted overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium px-3 py-1 bg-primary/10 text-primary rounded-full">
                      {project.category}
                    </span>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3 mr-1" />
                      {project.date}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  {/* Key Metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-accent/50 rounded-lg">
                    {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                      <div key={metricIndex} className="text-center">
                        <div className="text-sm font-bold text-primary">{value}</div>
                        <div className="text-xs text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="inline-flex items-center text-xs text-muted-foreground bg-muted px-2 py-1 rounded"
                      >
                        <Tag className="w-2 h-2 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
                  >
                    View Full Case Study
                    <ExternalLink className="w-3 h-3 ml-2" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Client Testimonials Section */}
          <section className="mt-20">
            <Testimonials showTitle={true} />
          </section>
        </div>
      </section>
    </div>
  );
}