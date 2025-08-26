import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Select } from './ui/select';
import { Calculator, Clock, DollarSign, Users } from 'lucide-react';

export function PricingCalculator() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [hoursPerWeek, setHoursPerWeek] = useState('20');
  const [experienceLevel, setExperienceLevel] = useState('intermediate');
  const [showResults, setShowResults] = useState(false);

  const services = [
    { id: 'admin', name: 'Administrative Support', baseRate: 4.8, description: 'Email, scheduling, data entry' },
    { id: 'customer', name: 'Customer Support', baseRate: 6.4, description: 'Live chat, phone, tickets' },
    { id: 'social', name: 'Social Media Management', baseRate: 8, description: 'Content creation, posting, engagement' },
    { id: 'bookkeeping', name: 'Bookkeeping', baseRate: 12, description: 'Invoice management, expense tracking' },
    { id: 'technical', name: 'Website Management', baseRate: 16, description: 'Website maintenance, software support' },
    { id: 'leads', name: 'Lead Generation', baseRate: 10, description: 'Research, prospecting, CRM management' },
    { id: 'content', name: 'Content Writing/Copywriting', baseRate: 16, description: 'Blog posts, copywriting, editing' },
    { id: 'design', name: 'Graphic Design', baseRate: 20, description: 'Social media graphics, presentations' },
    { id: 'crm', name: 'CRM/Automation', baseRate: 20, description: 'CRM setup, automation workflows' }
  ];

  const experienceLevels = [
    { id: 'entry', name: 'Entry Level', multiplier: 0.8, description: '1-2 years experience' },
    { id: 'intermediate', name: 'Intermediate', multiplier: 1.0, description: '3-5 years experience' },
    { id: 'senior', name: 'Senior', multiplier: 1.3, description: '5+ years experience' },
    { id: 'expert', name: 'Expert/Specialist', multiplier: 1.6, description: '8+ years, industry specialist' }
  ];

  const hoursOptions = [
    { value: '5', label: '5 hours/week' },
    { value: '10', label: '10 hours/week' },
    { value: '15', label: '15 hours/week' },
    { value: '20', label: '20 hours/week' },
    { value: '25', label: '25 hours/week' },
    { value: '30', label: '30 hours/week' },
    { value: '40', label: '40 hours/week (Full-time)' }
  ];

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculatePricing = () => {
    if (selectedServices.length === 0) return null;

    const selectedServiceItems = services.filter(s => selectedServices.includes(s.id));
    const avgRate = selectedServiceItems.reduce((sum, service) => sum + service.baseRate, 0) / selectedServiceItems.length;
    const experienceMultiplier = experienceLevels.find(level => level.id === experienceLevel)?.multiplier || 1;
    const adjustedRate = avgRate * experienceMultiplier;
    const hours = parseInt(hoursPerWeek);
    
    const weeklyRate = adjustedRate * hours;
    const monthlyRate = weeklyRate * 4.33; // Average weeks per month

    return {
      hourlyRate: adjustedRate,
      weeklyRate,
      monthlyRate,
      selectedServiceItems
    };
  };

  const pricing = calculatePricing();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-3">
            <Calculator className="w-6 h-6 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">Pricing Calculator</h2>
        </div>
        <p className="text-muted-foreground mb-2">
          Get an instant estimate for your virtual assistant needs
        </p>
        <p className="text-primary font-semibold">
          Industry-leading quality at unbeatable prices - starting from just $4/hour
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Configuration Panel */}
        <div className="space-y-6">
          {/* Services Selection */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Select Services Needed
            </h3>
            <div className="grid gap-3">
              {services.map((service) => (
                <div key={service.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
                  <Checkbox
                    id={service.id}
                    checked={selectedServices.includes(service.id)}
                    onCheckedChange={() => handleServiceToggle(service.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <label htmlFor={service.id} className="font-medium text-foreground cursor-pointer">
                      {service.name}
                    </label>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <p className="text-sm text-primary font-semibold">${service.baseRate}/hour base rate</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Hours Selection */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Hours Per Week
            </h3>
            <select
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(e.target.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
            >
              {hoursOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Card>

          {/* Experience Level */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Experience Level Required</h3>
            <div className="space-y-3">
              {experienceLevels.map((level) => (
                <div key={level.id} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id={level.id}
                    name="experience"
                    value={level.id}
                    checked={experienceLevel === level.id}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-4 h-4"
                  />
                  <label htmlFor={level.id} className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">{level.name}</div>
                    <div className="text-sm text-muted-foreground">{level.description}</div>
                  </label>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Results Panel */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <DollarSign className="w-5 h-5 mr-2" />
              Estimated Pricing
            </h3>
            
            {selectedServices.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Calculator className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select services to see pricing estimate</p>
              </div>
            ) : pricing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-accent/50 rounded-lg">
                    <div className="text-2xl font-bold text-primary">${pricing.hourlyRate.toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">per hour</div>
                  </div>
                  <div className="text-center p-4 bg-accent/50 rounded-lg">
                    <div className="text-2xl font-bold text-primary">${pricing.weeklyRate.toFixed(0)}</div>
                    <div className="text-sm text-muted-foreground">per week</div>
                  </div>
                </div>
                
                <div className="text-center p-6 bg-primary/10 rounded-lg border-2 border-primary/20">
                  <div className="text-3xl font-bold text-primary mb-2">
                    ${pricing.monthlyRate.toFixed(0)}
                  </div>
                  <div className="text-muted-foreground">Estimated monthly cost</div>
                  <div className="text-sm text-green-600 mt-2">
                    Save 30-50% vs competitors!
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Selected Services:</h4>
                  <ul className="space-y-1">
                    {pricing.selectedServiceItems.map((service) => (
                      <li key={service.id} className="text-sm text-muted-foreground flex justify-between">
                        <span>{service.name}</span>
                        <span>${service.baseRate}/hr base</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground mb-4">
                    * Pricing is estimated and may vary based on specific requirements, complexity, and VA availability.
                  </p>
                  <Button className="w-full" onClick={() => setShowResults(true)}>
                    Get Custom Quote
                  </Button>
                </div>
              </div>
            ) : null}
          </Card>

          {/* Package Options */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Popular Packages</h3>
            <div className="space-y-3">
              <div className="p-3 border border-border rounded-lg">
                <div className="font-medium">Starter Package</div>
                <div className="text-sm text-muted-foreground">10 hours/week • Admin + Customer Support</div>
                <div className="text-primary font-semibold">$250-320/month</div>
              </div>
              <div className="p-3 border border-border rounded-lg">
                <div className="font-medium">Growth Package</div>
                <div className="text-sm text-muted-foreground">25 hours/week • Admin + Social Media + Leads</div>
                <div className="text-primary font-semibold">$650-850/month</div>
              </div>
              <div className="p-3 border border-border rounded-lg">
                <div className="font-medium">Premium Package</div>
                <div className="text-sm text-muted-foreground">40 hours/week • All services available</div>
                <div className="text-primary font-semibold">$1100-1500/month</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}