import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Emily Carter',
      role: 'Marketing Director',
      company: 'FreshStyle Co.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b788?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      content: 'Hireinfulencer transformed our influencer marketing strategy. We saw a 300% increase in engagement and 150% boost in sales within the first campaign. The platform makes finding the right creators effortless.',
      campaign: 'Summer Fashion Campaign',
      results: '+300% Engagement',
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      role: 'Founder & CEO',
      company: 'TechGadget Pro',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      content: 'The quality of influencers on this platform is outstanding. We launched our product with 15 tech reviewers and achieved 2M+ impressions. The analytics dashboard helped us track ROI in real-time.',
      campaign: 'Product Launch',
      results: '2M+ Impressions',
    },
    {
      id: 3,
      name: 'Sarah Williams',
      role: 'Brand Manager',
      company: 'Wellness First',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      content: 'As a wellness brand, authenticity is crucial. Hireinfulencer helped us connect with genuine health advocates who truly resonate with our values. Our community grew by 400% in 3 months.',
      campaign: 'Wellness Awareness',
      results: '+400% Community Growth',
    },
    {
      id: 4,
      name: 'Alex Rodriguez',
      role: 'Digital Marketing Lead',
      company: 'Urban Eats',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      content: 'The platform\'s filtering system is incredible. We found food bloggers in specific cities for our restaurant chain launch. The campaign management tools made coordinating 50+ influencers seamless.',
      campaign: 'Restaurant Chain Launch',
      results: '50+ Influencers Coordinated',
    },
    {
      id: 5,
      name: 'Jessica Park',
      role: 'Content Creator',
      company: '@jessicaparks (890K followers)',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      content: 'From an influencer perspective, this platform is a game-changer. The brands are legitimate, payments are on time, and the collaboration process is smooth. I\'ve completed 15+ successful campaigns here.',
      campaign: 'Multiple Collaborations',
      results: '15+ Successful Campaigns',
    },
    {
      id: 6,
      name: 'David Chen',
      role: 'E-commerce Director',
      company: 'SportGear Plus',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      content: 'We used Hireinfulencer for our fitness equipment launch and the results exceeded expectations. The influencer matching algorithm connected us with perfect fitness enthusiasts. ROI was 450%.',
      campaign: 'Fitness Equipment Launch',
      results: '450% ROI',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-green-100 text-green-700">
            Success Stories
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of brands and creators who have achieved remarkable results through our platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-30 transition-opacity">
                  <Quote className="h-8 w-8 text-blue-600" />
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Campaign Results */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 mb-6">
                  <div className="text-sm font-medium text-gray-600">{testimonial.campaign}</div>
                  <div className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {testimonial.results}
                  </div>
                </div>

                {/* Author */}
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                    <div className="text-sm font-medium text-blue-600">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-gray-600">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">50K+</div>
            <div className="text-gray-600">Active Creators</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">10K+</div>
            <div className="text-gray-600">Successful Campaigns</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">$50M+</div>
            <div className="text-gray-600">Creator Earnings</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;