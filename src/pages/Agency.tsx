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
  Rocket
} from 'lucide-react';

const Agency = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { icon: TrendingUp, value: '₹2.5Cr+', label: 'Total Revenue Generated', color: 'text-green-600' },
    { icon: Users, value: '500+', label: 'Active Clients', color: 'text-blue-600' },
    { icon: Star, value: '4.8', label: 'Client Satisfaction', color: 'text-yellow-600' },
    { icon: DollarSign, value: '₹50L+', label: 'Average Monthly Revenue', color: 'text-purple-600' }
  ];

  const services = [
    {
      icon: Target,
      title: 'Campaign Management',
      description: 'End-to-end campaign management from strategy to execution',
      color: 'from-blue-500 to-blue-600',
      features: ['Strategy Planning', 'Creator Selection', 'Performance Tracking', 'ROI Optimization']
    },
    {
      icon: Users2,
      title: 'Talent Management',
      description: 'Access to verified creators across all platforms and niches',
      color: 'from-green-500 to-green-600',
      features: ['Creator Discovery', 'Vetting Process', 'Performance Analytics', 'Relationship Management']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Comprehensive analytics and detailed performance reports',
      color: 'from-purple-500 to-purple-600',
      features: ['Real-time Analytics', 'Custom Reports', 'ROI Tracking', 'Performance Insights']
    },
    {
      icon: Shield,
      title: 'Brand Safety',
      description: 'Ensure your campaigns align with brand values and guidelines',
      color: 'from-orange-500 to-orange-600',
      features: ['Content Moderation', 'Brand Guidelines', 'Risk Assessment', 'Quality Control']
    }
  ];

  const testimonials = [
    {
      name: 'Digital Marketing Pro',
      company: 'Tech Solutions Ltd',
      revenue: '₹2.5Cr+',
      content: 'HireInfluencer helped us scale our influencer marketing from ₹10L to ₹2.5Cr in just 18 months. The platform is game-changing!',
      rating: 5,
      avatar: 'DMP'
    },
    {
      name: 'Creative Connect',
      company: 'Fashion Forward',
      revenue: '₹1.8Cr+',
      content: 'Managing 200+ creators across multiple campaigns has never been easier. The analytics are incredible!',
      rating: 5,
      avatar: 'CC'
    },
    {
      name: 'Brand Boosters',
      company: 'Lifestyle Brands',
      revenue: '₹3.2Cr+',
      content: 'The platform\'s creator discovery and campaign management tools have revolutionized our approach to influencer marketing.',
      rating: 5,
      avatar: 'BB'
    }
  ];

  const features = [
    {
      icon: Rocket,
      title: 'Scale Your Business',
      description: 'Manage multiple clients and campaigns efficiently',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Quick Setup',
      description: 'Get started with campaigns in under 24 hours',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      title: 'Premium Support',
      description: 'Dedicated account manager and priority support',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Access creators and brands worldwide',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className={`relative overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-blue-600/10"></div>
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-green-600 to-blue-600 text-white border-0">
                For Agencies
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Scale Your{' '}
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  Agency
                </span>{' '}
                With{' '}
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  Confidence
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Join leading agencies managing ₹2.5Cr+ in influencer campaigns. 
                Streamline operations, boost ROI, and grow your client base.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                    Start Scaling Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                  Schedule Demo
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
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Comprehensive Agency Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage successful influencer campaigns at scale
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

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Agencies Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for agencies to scale their influencer marketing operations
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
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Agency Success Stories</h2>
            <p className="text-xl text-gray-600">
              Hear from agencies that transformed their business with HireInfluencer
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
                    <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription>
                        {testimonial.company} • {testimonial.revenue} revenue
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
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Scale Your Agency?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading agencies managing millions in influencer campaigns. 
            Get started today and see results within your first month!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-green-600">
              Book Demo
            </Button>
          </div>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
};

export default Agency; 