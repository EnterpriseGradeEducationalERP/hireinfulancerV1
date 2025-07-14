import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Users, Globe, DollarSign, Target, Award, Clock, Shield } from 'lucide-react';

const PlatformStats = () => {
  const mainStats = [
    {
      icon: Users,
      value: '50,000+',
      label: 'Active Influencers',
      description: 'Verified creators across all niches',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Target,
      value: '10,000+',
      label: 'Successful Campaigns',
      description: 'Completed with measurable results',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Globe,
      value: '150+',
      label: 'Countries Reached',
      description: 'Global influencer network',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: DollarSign,
      value: '$50M+',
      label: 'Creator Earnings',
      description: 'Paid to influencers to date',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const performanceStats = [
    {
      icon: TrendingUp,
      value: '385%',
      label: 'Average ROI',
      sublabel: 'Campaign Performance',
    },
    {
      icon: Award,
      value: '98%',
      label: 'Success Rate',
      sublabel: 'Campaign Completion',
    },
    {
      icon: Clock,
      value: '3.2 Days',
      label: 'Average Match Time',
      sublabel: 'Brand to Influencer',
    },
    {
      icon: Shield,
      value: '99.9%',
      label: 'Payment Security',
      sublabel: 'Transaction Success',
    },
  ];

  const industryBreakdown = [
    { category: 'Fashion & Beauty', percentage: 28, color: 'bg-pink-500' },
    { category: 'Technology', percentage: 22, color: 'bg-blue-500' },
    { category: 'Food & Beverage', percentage: 18, color: 'bg-green-500' },
    { category: 'Fitness & Health', percentage: 15, color: 'bg-purple-500' },
    { category: 'Travel & Lifestyle', percentage: 12, color: 'bg-orange-500' },
    { category: 'Others', percentage: 5, color: 'bg-gray-500' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700">
            Platform Impact
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Powering Global Influence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real numbers that showcase the impact and reach of our influencer marketing platform
          </p>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {mainStats.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {performanceStats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="font-semibold text-gray-700">{stat.label}</div>
              <div className="text-sm text-gray-500">{stat.sublabel}</div>
            </div>
          ))}
        </div>

        {/* Industry Breakdown */}
        <Card className="max-w-6xl mx-auto">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Industry Distribution</h3>
              <p className="text-gray-600">Our diverse creator ecosystem spans across all major industries</p>
            </div>
            
            <div className="space-y-4">
              {industryBreakdown.map((industry, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className={`w-4 h-4 rounded-full ${industry.color}`}></div>
                    <span className="font-medium text-gray-700">{industry.category}</span>
                  </div>
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${industry.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${industry.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-600 w-12 text-right">
                      {industry.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Global Reach */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Reach</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              <div>
                <div className="text-xl font-bold text-blue-600">North America</div>
                <div className="text-sm text-gray-600">12,500+ creators</div>
              </div>
              <div>
                <div className="text-xl font-bold text-purple-600">Europe</div>
                <div className="text-sm text-gray-600">15,200+ creators</div>
              </div>
              <div>
                <div className="text-xl font-bold text-green-600">Asia Pacific</div>
                <div className="text-sm text-gray-600">18,800+ creators</div>
              </div>
              <div>
                <div className="text-xl font-bold text-orange-600">Latin America</div>
                <div className="text-sm text-gray-600">2,100+ creators</div>
              </div>
              <div>
                <div className="text-xl font-bold text-red-600">Others</div>
                <div className="text-sm text-gray-600">1,400+ creators</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformStats;