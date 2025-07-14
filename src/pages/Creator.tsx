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
  Camera, 
  Video, 
  Instagram, 
  Youtube, 
  Twitter,
  ArrowRight,
  CheckCircle,
  Zap,
  Target,
  Award,
  Calendar,
  MapPin,
  Globe,
  Heart,
  MessageCircle,
  Share2
} from 'lucide-react';

const Creator = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { icon: TrendingUp, value: '₹50K+', label: 'Average Monthly Earnings', color: 'text-green-600' },
    { icon: Users, value: '2.5M+', label: 'Total Followers', color: 'text-blue-600' },
    { icon: Star, value: '4.9', label: 'Average Rating', color: 'text-yellow-600' },
    { icon: DollarSign, value: '₹15L+', label: 'Total Earnings', color: 'text-purple-600' }
  ];

  const features = [
    {
      icon: Target,
      title: 'Find Perfect Campaigns',
      description: 'Discover campaigns that match your niche and audience',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Quick Payments',
      description: 'Get paid within 48 hours of campaign completion',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      title: 'Build Your Brand',
      description: 'Showcase your work and grow your personal brand',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Globe,
      title: 'Global Opportunities',
      description: 'Connect with brands from around the world',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      handle: '@priyasharma',
      followers: '890K',
      platform: 'Instagram',
      content: 'HireInfluencer helped me earn ₹2.5L+ in just 6 months. The platform is incredibly user-friendly!',
      rating: 5,
      avatar: 'PS'
    },
    {
      name: 'Rahul Verma',
      handle: '@rahulverma',
      followers: '1.2M',
      platform: 'YouTube',
      content: 'Best platform for creators! Transparent payments and amazing brand collaborations.',
      rating: 5,
      avatar: 'RV'
    },
    {
      name: 'Anjali Patel',
      handle: '@anjalipatel',
      followers: '650K',
      platform: 'TikTok',
      content: 'Started with 10K followers, now earning ₹80K monthly. This platform changed my life!',
      rating: 5,
      avatar: 'AP'
    }
  ];

  const platforms = [
    { name: 'Instagram', icon: Instagram, color: 'from-pink-500 to-purple-500' },
    { name: 'YouTube', icon: Youtube, color: 'from-red-500 to-red-600' },
    { name: 'TikTok', icon: Video, color: 'from-black to-gray-800' },
    { name: 'Twitter', icon: Twitter, color: 'from-blue-400 to-blue-500' }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Hero Section */}
      <section className={`relative overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"></div>
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                For Creators
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Turn Your{' '}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Passion
                </span>{' '}
                Into{' '}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Profit
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Join thousands of creators who are earning ₹50K+ monthly by connecting with amazing brands. 
                Start your influencer journey today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg">
                    Start Earning Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                  Watch Demo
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

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose HireInfluencer?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to succeed as a creator, all in one platform
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className={`transform transition-all duration-700 delay-${index * 100} hover:scale-105 hover:shadow-xl ${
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

      {/* Platforms Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Supporting All Major Platforms</h2>
            <p className="text-xl text-gray-600">
              Whether you're on Instagram, YouTube, TikTok, or Twitter, we've got you covered
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {platforms.map((platform, index) => (
              <div 
                key={index}
                className={`text-center transform transition-all duration-700 delay-${index * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${platform.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <platform.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold">{platform.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">
              Hear from creators who transformed their lives with HireInfluencer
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
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription>
                        {testimonial.handle} • {testimonial.followers} followers
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{testimonial.content}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Badge variant="outline">{testimonial.platform}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Creator Journey?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already earning with HireInfluencer. 
            Sign up today and get your first campaign within 24 hours!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-purple-600">
              Learn More
            </Button>
          </div>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
};

export default Creator; 