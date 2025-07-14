import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Search, 
  MessageSquare, 
  CheckCircle, 
  TrendingUp,
  Users,
  Target,
  Calendar,
  DollarSign,
  Star,
  ArrowRight,
  Play
} from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      title: 'Create Your Campaign',
      description: 'Define your goals, budget, and requirements. Our AI will help you craft the perfect campaign brief.',
      icon: Target,
      color: 'from-blue-500 to-blue-600',
      features: ['Set your budget range', 'Define target audience', 'Choose content requirements', 'Set campaign timeline']
    },
    {
      step: '02',
      title: 'Discover Perfect Matches',
      description: 'Our AI-powered matching system finds influencers who align with your brand values and audience.',
      icon: Search,
      color: 'from-purple-500 to-purple-600',
      features: ['AI-powered matching', 'Verified influencer profiles', 'Engagement rate analysis', 'Audience demographics']
    },
    {
      step: '03',
      title: 'Connect & Collaborate',
      description: 'Communicate directly with influencers, review proposals, and negotiate terms all in one place.',
      icon: MessageSquare,
      color: 'from-green-500 to-green-600',
      features: ['Direct messaging', 'Proposal reviews', 'Contract management', 'Payment protection']
    },
    {
      step: '04',
      title: 'Track & Optimize',
      description: 'Monitor campaign performance in real-time with detailed analytics and ROI tracking.',
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600',
      features: ['Real-time analytics', 'ROI tracking', 'Performance reports', 'Optimization insights']
    }
  ];

  const benefits = [
    {
      icon: Users,
      title: '15,000+ Verified Influencers',
      description: 'Access to a diverse network of creators across all niches and platforms.'
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'No hidden fees. Clear pricing with secure payment protection for both parties.'
    },
    {
      icon: Star,
      title: 'Quality Guaranteed',
      description: 'All influencers are manually verified with proven track records and authentic engagement.'
    },
    {
      icon: Calendar,
      title: 'Fast Turnaround',
      description: 'From campaign creation to influencer matching in under 24 hours.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-purple-100 text-purple-700">
            Simple Process
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started in minutes. Our streamlined process makes influencer marketing 
            simple, transparent, and effective for everyone.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {steps.map((step, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  {/* Step Number */}
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {step.step}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-4">
                      <step.icon className="h-6 w-6 text-gray-600" />
                      <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Features */}
                    <ul className="space-y-2">
                      {step.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Why Choose HireInfluencer?</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of brands and creators who trust our platform for successful collaborations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <benefit.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of brands and creators already growing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                Start Your Campaign
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks; 