import React from "react";
import { Target, Zap, Shield } from "lucide-react";

export function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Efficient",
      description:
        "We streamline processes and optimize workflows to maximize productivity and minimize wasted time.",
    },
    {
      icon: Zap,
      title: "Reliable",
      description:
        "Consistent quality, dependable service, and clear communication you can count on every single day.",
    },
    {
      icon: Shield,
      title: "Professional",
      description:
        "We maintain the highest standards of professionalism and confidentiality in all client relationships.",
    },
  ];

  const founders = [
    {
      name: "Alex Baldwin",
      role: "Founder & CEO",
      description:
        "Serial entrepreneur with 8+ years in business operations and virtual team management. Leads strategic vision and company growth.",
    },
    {
      name: "Jaden Keith",
      role: "Co-Founder & COO",
      description:
        "Operations expert specializing in workflow optimization and virtual assistant training. Oversees day-to-day operations.",
    },
  ];

  const team = [
    {
      name: "Sarah Martinez",
      role: "Senior VA Manager",
      description:
        "Administrative expert with 6+ years in executive assistance",
    },
    {
      name: "David Chen",
      role: "Customer Success Lead",
      description:
        "Customer service specialist with multilingual capabilities",
    },
    {
      name: "Maria Santos",
      role: "Digital Marketing VA",
      description:
        "Social media strategist and content creation specialist",
    },
    {
      name: "James Wilson",
      role: "Technical Support VA",
      description:
        "IT support and technical documentation expert",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Who We Are Section */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Who We Are
            </h1>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                Unfazed is a premier virtual assistant agency
                that connects businesses with skilled
                professionals who can handle everything from
                administrative tasks to specialized projects. We
                help you focus on what matters most while we
                take care of the rest.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded in 2020 by Alder Jallorina and Billy
                Fagayan, we've built a network of talented
                virtual assistants who are ready to support your
                business goals. From startups to established
                enterprises, we provide scalable solutions that
                grow with your needs.
              </p>
            </div>
          </div>

          {/* Leadership Team Section */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Meet Our Founders
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {founders.map((founder, index) => (
                <div key={index} className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary-foreground">
                        {founder.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {founder.name}
                  </h3>
                  <p className="text-primary font-medium mb-4">
                    {founder.role}
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {founder.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Our Values
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div key={index} className="text-center p-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Team Section */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Our Virtual Assistants
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-primary-foreground">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-3 text-sm">
                    {member.role}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {member.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}