import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Instagram, Youtube, Twitter, ExternalLink, Users, TrendingUp, Star } from 'lucide-react';

const FeaturedInfluencers = () => {
  const influencers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      username: '@sarahjohnson',
      category: 'Lifestyle',
      followers: '850K',
      engagement: '8.5%',
      bio: 'Lifestyle content creator passionate about wellness, travel, and sustainable living.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b788?w=150&h=150&fit=crop&crop=face',
      platforms: [
        { name: 'Instagram', icon: Instagram, followers: '850K' },
        { name: 'YouTube', icon: Youtube, followers: '320K' },
        { name: 'Twitter', icon: Twitter, followers: '125K' },
      ],
      tags: ['Fashion', 'Travel', 'Wellness'],
      rating: 4.9,
      completedCampaigns: 47,
    },
    {
      id: 2,
      name: 'Alex Chen',
      username: '@alextech',
      category: 'Technology',
      followers: '1.2M',
      engagement: '7.2%',
      bio: 'Tech reviewer and gadget enthusiast helping people make informed purchase decisions.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      platforms: [
        { name: 'YouTube', icon: Youtube, followers: '1.2M' },
        { name: 'Instagram', icon: Instagram, followers: '450K' },
        { name: 'Twitter', icon: Twitter, followers: '280K' },
      ],
      tags: ['Gadgets', 'Reviews', 'AI'],
      rating: 4.8,
      completedCampaigns: 62,
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      username: '@mariacooks',
      category: 'Food & Cooking',
      followers: '650K',
      engagement: '9.1%',
      bio: 'Home chef sharing delicious recipes and cooking tips for busy families.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      platforms: [
        { name: 'Instagram', icon: Instagram, followers: '650K' },
        { name: 'YouTube', icon: Youtube, followers: '890K' },
      ],
      tags: ['Recipes', 'Family', 'Healthy'],
      rating: 4.9,
      completedCampaigns: 35,
    },
    {
      id: 4,
      name: 'David Park',
      username: '@davidfitness',
      category: 'Fitness',
      followers: '920K',
      engagement: '6.8%',
      bio: 'Personal trainer and nutrition coach helping people achieve their fitness goals.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      platforms: [
        { name: 'Instagram', icon: Instagram, followers: '920K' },
        { name: 'YouTube', icon: Youtube, followers: '520K' },
        { name: 'Twitter', icon: Twitter, followers: '180K' },
      ],
      tags: ['Workout', 'Nutrition', 'Motivation'],
      rating: 4.7,
      completedCampaigns: 53,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-purple-100 text-purple-700">
            Top Creators
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured Influencers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet some of our top-performing creators who are ready to amplify your brand
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {influencers.map((influencer) => (
            <Card key={influencer.id} className="group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden">
              <CardContent className="p-6">
                {/* Profile Image */}
                <div className="relative mb-4">
                  <img
                    src={influencer.image}
                    alt={influencer.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-white shadow-lg"
                  />
                  <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1">
                    Verified
                  </Badge>
                </div>

                {/* Basic Info */}
                <div className="text-center mb-4">
                  <h3 className="font-bold text-lg text-gray-900">{influencer.name}</h3>
                  <p className="text-sm text-gray-500">{influencer.username}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {influencer.category}
                  </Badge>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Users className="h-4 w-4 text-blue-500" />
                      <span className="font-semibold text-blue-600">{influencer.followers}</span>
                    </div>
                    <p className="text-xs text-gray-500">Followers</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="font-semibold text-green-600">{influencer.engagement}</span>
                    </div>
                    <p className="text-xs text-gray-500">Engagement</p>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {influencer.bio}
                </p>

                {/* Platforms */}
                <div className="flex justify-center space-x-2 mb-4">
                  {influencer.platforms.map((platform, index) => (
                    <Button key={index} variant="outline" size="sm" className="p-2 h-8 w-8">
                      <platform.icon className="h-3 w-3" />
                    </Button>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {influencer.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs px-2 py-1">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Rating & Campaigns */}
                <div className="flex justify-between items-center mb-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{influencer.rating}</span>
                  </div>
                  <span>{influencer.completedCampaigns} campaigns</span>
                </div>

                {/* CTA */}
                <Button className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                  View Profile
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button variant="outline" size="lg" className="px-8 py-3">
            View All Influencers
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedInfluencers;