import Layout from '@/components/Layout/Layout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Globe, Award, Heart, Lightbulb, Shield, Zap } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: 'Authenticity',
      description: 'We believe in genuine connections between brands and creators that resonate with real audiences.',
      color: 'from-pink-500 to-red-500',
    },
    {
      icon: Shield,
      title: 'Trust & Safety',
      description: 'Our platform ensures secure transactions and verified profiles for peace of mind.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously evolve our platform with cutting-edge features and AI-powered matching.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Zap,
      title: 'Efficiency',
      description: 'Streamlined processes that save time and maximize results for both brands and creators.',
      color: 'from-purple-500 to-indigo-500',
    },
  ];

  const team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-Founder',
      bio: 'Former marketing executive with 10+ years in digital advertising and influencer partnerships.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b788?w=150&h=150&fit=crop&crop=face',
      linkedin: '#',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'CTO & Co-Founder',
      bio: 'Tech veteran who previously built scalable platforms for major social media companies.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      linkedin: '#',
    },
    {
      name: 'Emily Johnson',
      role: 'Head of Creator Relations',
      bio: 'Former influencer turned advocate, ensuring creators get fair opportunities and support.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      linkedin: '#',
    },
    {
      name: 'David Park',
      role: 'Head of Brand Partnerships',
      bio: 'Brand strategist with expertise in campaign development and performance optimization.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      linkedin: '#',
    },
  ];

  const milestones = [
    { year: '2023', event: 'Company Founded', description: 'Started with a vision to democratize influencer marketing' },
    { year: '2023', event: '1,000 Creators', description: 'Reached our first milestone of verified influencers' },
    { year: '2024', event: 'Series A Funding', description: 'Raised $5M to expand platform capabilities' },
    { year: '2024', event: '10,000 Campaigns', description: 'Facilitated over 10,000 successful collaborations' },
    { year: '2025', event: 'Global Expansion', description: 'Launched in 50+ countries worldwide' },
  ];

  return (
    <Layout>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-6 bg-blue-100 text-blue-700">
              Our Story
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Connecting Authentic
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Voices with Brands
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Hireinfulencer was born from the belief that authentic storytelling creates the most powerful marketing. 
              We're building the future of influencer marketing by connecting genuine creators with brands that share their values.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  To democratize influencer marketing by creating a transparent, efficient, and fair platform 
                  where creators of all sizes can monetize their influence while helping brands reach their 
                  target audiences authentically.
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Vision</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  A world where every creator has the opportunity to build a sustainable business from their 
                  passion, and every brand can find the perfect voice to tell their story.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                  alt="Team collaboration"
                  className="rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${value.color} flex items-center justify-center mx-auto mb-6`}>
                      <value.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Passionate individuals working to revolutionize influencer marketing
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover ring-4 ring-gray-100"
                    />
                    <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Journey</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Key milestones in building the future of influencer marketing
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
                
                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="relative flex items-start space-x-6">
                      <div className="relative z-10 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        {milestone.year}
                      </div>
                      <div className="flex-1 pb-8">
                        <h3 className="text-xl font-bold mb-2">{milestone.event}</h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">50K+</div>
                <div className="text-gray-600">Active Creators</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">10K+</div>
                <div className="text-gray-600">Campaigns Completed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">150+</div>
                <div className="text-gray-600">Countries Reached</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">$50M+</div>
                <div className="text-gray-600">Creator Earnings</div>
              </div>
            </div>
          </div>
        </section>
    </Layout>
  );
};

export default AboutPage;