import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Star, 
  Building2, 
  Target, 
  BarChart3, 
  Globe,
  ArrowRight,
  CheckCircle,
  Zap,
  Award,
  Calendar,
  MapPin,
  Heart,
  MessageCircle,
  Share2,
  Briefcase,
  Users2,
  PieChart,
  TrendingDown,
  Shield,
  Rocket,
  Search,
  Filter,
  Eye,
  MousePointer
} from 'lucide-react';

const Brand = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { icon: TrendingUp, value: '₹5Cr+', label: 'Total Campaign Value', color: 'text-blue-600' },
    { icon: Users, value: '10K+', label: 'Verified Creators', color: 'text-green-600' },
    { icon: Star, value: '4.9', label: 'Average ROI', color: 'text-yellow-600' },
    { icon: DollarSign, value: '₹25L+', label: 'Average Campaign Budget', color: 'text-purple-600' }
  ];

  const services = [
    {
      icon: Search,
      title: 'Creator Discovery',
      description: 'Find the perfect creators for your brand and campaign goals',
      color: 'from-blue-500 to-blue-600',
      features: ['Advanced Filters', 'Audience Analysis', 'Performance Metrics', 'Direct Contact']
    },
    {
      icon: Target,
      title: 'Campaign Management',
      description: 'End-to-end campaign management with real-time tracking',
      color: 'from-green-500 to-green-600',
      features: ['Campaign Planning', 'Content Guidelines', 'Performance Tracking', 'ROI Analytics']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Comprehensive analytics to measure campaign success',
      color: 'from-purple-500 to-purple-600',
      features: ['Real-time Analytics', 'Custom Reports', 'ROI Tracking', 'Audience Insights']
    },
    {
      icon: Shield,
      title: 'Brand Safety',
      description: 'Ensure your brand values are protected throughout campaigns',
      color: 'from-orange-500 to-orange-600',
      features: ['Content Moderation', 'Brand Guidelines', 'Quality Control', 'Risk Assessment']
    }
  ];

  const testimonials = [
    {
      name: 'FreshStyle Co.',
      industry: 'Fashion & Lifestyle',
      revenue: '₹2.8Cr+',
      content: 'HireInfluencer helped us increase our brand awareness by 300% and sales by 150% in just 6 months!',
      rating: 5,
      avatar: 'FS'
    },
    {
      name: 'TechGadget Pro',
      industry: 'Technology',
      revenue: '₹1.5Cr+',
      content: 'The platform\'s creator discovery and campaign management tools are exceptional. ROI exceeded our expectations.',
      rating: 5,
      avatar: 'TG'
    },
    {
      name: 'Wellness First',
      industry: 'Health & Wellness',
      revenue: '₹3.2Cr+',
      content: 'Managing influencer campaigns has never been easier. The analytics and reporting features are game-changing.',
      rating: 5,
      avatar: 'WF'
    }
  ];

  const features = [
    {
      icon: MousePointer,
      title: 'Easy Campaign Creation',
      description: 'Create campaigns in minutes with our intuitive interface',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Quick Results',
      description: 'See results within days of launching your campaign',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      title: 'Verified Creators',
      description: 'All creators are verified and vetted for quality',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Access creators from around the world',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const industries = [
    { name: 'Fashion & Beauty', icon: Heart, color: 'from-pink-500 to-purple-500' },
    { name: 'Technology', icon: Building2, color: 'from-blue-500 to-blue-600' },
    { name: 'Food & Beverage', icon: MessageCircle, color: 'from-orange-500 to-orange-600' },
    { name: 'Fitness & Wellness', icon: TrendingUp, color: 'from-green-500 to-green-600' }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className={`relative overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
                For Brands
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Connect With{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Authentic
                </span>{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Voices
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Join leading brands achieving 300%+ ROI with authentic influencer partnerships. 
                Find creators who truly connect with your audience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                    Start Your Campaign
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                  Browse Creators
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className={`text-center transform transition-all duration-700 delay-${index * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className={`inline-flex p-4 rounded-full bg-gray-100 mb-4 ${stat.color}`}>
                  <stat.icon className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Complete Brand Solutions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to run successful influencer marketing campaigns
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index}
                className={`transform transition-all duration-700 delay-${index * 100} hover:scale-105 hover:shadow-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center mb-4`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Brands Across Industries</h2>
            <p className="text-xl text-gray-600">
              From startups to Fortune 500 companies, we help brands of all sizes succeed
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div 
                key={index}
                className={`text-center transform transition-all duration-700 delay-${index * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${industry.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <industry.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold">{industry.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Brands Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for brands to maximize their influencer marketing ROI
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className={`text-center transform transition-all duration-700 delay-${index * 100} hover:scale-105 hover:shadow-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Brand Success Stories</h2>
            <p className="text-xl text-gray-600">
              Hear from brands that achieved remarkable results with HireInfluencer
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className={`transform transition-all duration-700 delay-${index * 100} hover:scale-105 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription>
                        {testimonial.industry} • {testimonial.revenue} revenue
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{testimonial.content}</p>
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Boost Your Brand?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join leading brands achieving exceptional ROI with authentic influencer partnerships. 
            Start your campaign today and see results within weeks!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-blue-600">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
};

export default Brand; 