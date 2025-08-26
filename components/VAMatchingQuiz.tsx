import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { CheckCircle, ArrowRight, ArrowLeft, User, Briefcase, Clock, Target } from 'lucide-react';

export function VAMatchingQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 'business_type',
      title: 'What type of business do you run?',
      icon: Briefcase,
      type: 'single',
      options: [
        { value: 'ecommerce', label: 'E-commerce/Online Store' },
        { value: 'saas', label: 'SaaS/Software Company' },
        { value: 'consulting', label: 'Consulting/Professional Services' },
        { value: 'healthcare', label: 'Healthcare/Medical Practice' },
        { value: 'realestate', label: 'Real Estate' },
        { value: 'agency', label: 'Marketing/Creative Agency' },
        { value: 'startup', label: 'Startup/Tech Company' },
        { value: 'other', label: 'Other' }
      ]
    },
    {
      id: 'primary_needs',
      title: 'What are your primary needs? (Select all that apply)',
      icon: Target,
      type: 'multiple',
      options: [
        { value: 'admin', label: 'Administrative tasks (email, scheduling, data entry)' },
        { value: 'customer_support', label: 'Customer support and communication' },
        { value: 'social_media', label: 'Social media management and content' },
        { value: 'bookkeeping', label: 'Bookkeeping and financial tasks' },
        { value: 'lead_generation', label: 'Lead generation and sales support' },
        { value: 'content_creation', label: 'Content writing and creation' },
        { value: 'technical', label: 'Technical support and maintenance' },
        { value: 'research', label: 'Market research and analysis' }
      ]
    },
    {
      id: 'time_commitment',
      title: 'How many hours per week do you need assistance?',
      icon: Clock,
      type: 'single',
      options: [
        { value: '5-10', label: '5-10 hours (Part-time, specific tasks)' },
        { value: '10-20', label: '10-20 hours (Regular support)' },
        { value: '20-30', label: '20-30 hours (Substantial support)' },
        { value: '30-40', label: '30-40 hours (Near full-time)' },
        { value: '40+', label: '40+ hours (Full-time dedicated VA)' }
      ]
    },
    {
      id: 'experience_level',
      title: 'What level of experience do you prefer?',
      icon: User,
      type: 'single',
      options: [
        { value: 'entry', label: 'Entry level (1-2 years) - More affordable' },
        { value: 'intermediate', label: 'Intermediate (3-5 years) - Good balance' },
        { value: 'senior', label: 'Senior (5+ years) - Highly experienced' },
        { value: 'expert', label: 'Expert/Specialist (8+ years) - Industry specialist' }
      ]
    },
    {
      id: 'communication_style',
      title: 'What\'s your preferred communication style?',
      icon: User,
      type: 'single',
      options: [
        { value: 'frequent', label: 'Frequent check-ins and updates' },
        { value: 'daily', label: 'Daily summary reports' },
        { value: 'weekly', label: 'Weekly progress meetings' },
        { value: 'minimal', label: 'Minimal communication, results-focused' }
      ]
    },
    {
      id: 'timezone',
      title: 'What timezone coverage do you need?',
      icon: Clock,
      type: 'single',
      options: [
        { value: 'us_business', label: 'US business hours (9 AM - 5 PM EST)' },
        { value: 'us_extended', label: 'Extended US hours (7 AM - 9 PM EST)' },
        { value: 'global', label: 'Global coverage (24/7 or different timezones)' },
        { value: 'flexible', label: 'Flexible, can work with any timezone' }
      ]
    },
    {
      id: 'budget_range',
      title: 'What\'s your monthly budget range?',
      icon: Target,
      type: 'single',
      options: [
        { value: 'under_500', label: 'Under $500/month' },
        { value: '500_1000', label: '$500 - $1,000/month' },
        { value: '1000_2000', label: '$1,000 - $2,000/month' },
        { value: '2000_3500', label: '$2,000 - $3,500/month' },
        { value: 'over_3500', label: 'Over $3,500/month' }
      ]
    }
  ];

  const handleAnswer = (questionId: string, value: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const nextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const generateRecommendation = () => {
    const { business_type, primary_needs, time_commitment, experience_level, budget_range } = answers;
    
    // Logic to determine the best VA match based on answers
    let recommendation = {
      vaType: '',
      description: '',
      skills: [] as string[],
      hourlyRate: '',
      experience: '',
      communicationStyle: '',
      availability: ''
    };

    // Determine VA type based on primary needs
    if (primary_needs?.includes('admin') && primary_needs?.includes('customer_support')) {
      recommendation.vaType = 'Administrative & Customer Support Specialist';
      recommendation.skills = ['Email Management', 'Scheduling', 'Customer Service', 'Data Entry'];
    } else if (primary_needs?.includes('social_media') || primary_needs?.includes('content_creation')) {
      recommendation.vaType = 'Digital Marketing Assistant';
      recommendation.skills = ['Social Media Management', 'Content Creation', 'Brand Management', 'Analytics'];
    } else if (primary_needs?.includes('bookkeeping') || primary_needs?.includes('technical')) {
      recommendation.vaType = 'Technical & Financial Specialist';
      recommendation.skills = ['Bookkeeping', 'Software Management', 'Technical Support', 'Reporting'];
    } else if (primary_needs?.includes('lead_generation') || primary_needs?.includes('research')) {
      recommendation.vaType = 'Sales & Research Assistant';
      recommendation.skills = ['Lead Generation', 'Market Research', 'CRM Management', 'Prospecting'];
    } else {
      recommendation.vaType = 'General Virtual Assistant';
      recommendation.skills = ['Administrative Support', 'Communication', 'Project Management', 'Research'];
    }

    // Set experience and rate based on answers
    const experienceMap = {
      'entry': { exp: '1-2 years experience', rate: '$8-12/hour' },
      'intermediate': { exp: '3-5 years experience', rate: '$12-18/hour' },
      'senior': { exp: '5+ years experience', rate: '$18-25/hour' },
      'expert': { exp: '8+ years specialist', rate: '$25-35/hour' }
    };

    const expData = experienceMap[experience_level as keyof typeof experienceMap] || experienceMap.intermediate;
    recommendation.experience = expData.exp;
    recommendation.hourlyRate = expData.rate;

    return recommendation;
  };

  const currentQuestion = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;
  const canProceed = answers[currentQuestion?.id];

  if (showResults) {
    const recommendation = generateRecommendation();
    
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Perfect Match Found!</h2>
          <p className="text-muted-foreground">Based on your answers, here's our recommendation:</p>
        </div>

        <Card className="p-8 mb-6">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-primary mb-2">{recommendation.vaType}</h3>
            <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
              <span>{recommendation.experience}</span>
              <span>•</span>
              <span>{recommendation.hourlyRate}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Key Skills</h4>
              <ul className="space-y-2">
                {recommendation.skills.map((skill, index) => (
                  <li key={index} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-3">Best Fit For</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• {answers.business_type?.replace('_', ' ').toUpperCase()} businesses</li>
                <li>• {answers.time_commitment} per week</li>
                <li>• {answers.budget_range?.replace('_', ' to $')} budget</li>
                <li>• {answers.communication_style} communication style</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Button size="lg" className="mr-4">
              Get Matched with This VA
            </Button>
            <Button variant="outline" onClick={() => {
              setShowResults(false);
              setCurrentStep(0);
              setAnswers({});
            }}>
              Retake Quiz
            </Button>
          </div>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>Our team will review your requirements and connect you with 2-3 pre-screened virtual assistants within 24 hours.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">Find Your Perfect VA Match</h2>
          <span className="text-sm text-muted-foreground">
            {currentStep + 1} of {questions.length}
          </span>
        </div>
        <div className="w-full bg-accent h-2 rounded-full">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <Card className="p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <currentQuestion.icon className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {currentQuestion.title}
          </h3>
        </div>

        <div className="space-y-3 mb-8">
          {currentQuestion.options.map((option) => {
            const isSelected = currentQuestion.type === 'multiple' 
              ? answers[currentQuestion.id]?.includes(option.value)
              : answers[currentQuestion.id] === option.value;

            return (
              <div
                key={option.value}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-primary bg-primary/10' 
                    : 'border-border hover:border-primary/50 hover:bg-accent/50'
                }`}
                onClick={() => {
                  if (currentQuestion.type === 'multiple') {
                    const current = answers[currentQuestion.id] || [];
                    const updated = current.includes(option.value)
                      ? current.filter((v: string) => v !== option.value)
                      : [...current, option.value];
                    handleAnswer(currentQuestion.id, updated);
                  } else {
                    handleAnswer(currentQuestion.id, option.value);
                  }
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option.label}</span>
                  {isSelected && (
                    <CheckCircle className="w-5 h-5 text-primary" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <Button
            onClick={nextStep}
            disabled={!canProceed}
            className="flex items-center"
          >
            {isLastStep ? 'Get My Match' : 'Next'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>
    </div>
  );
}