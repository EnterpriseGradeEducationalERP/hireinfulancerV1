import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target, 
  Plus, 
  Eye, 
  MessageCircle,
  Calendar,
  BarChart3,
  Settings,
  Search,
  Star,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { isInfluencer, Influencer } from '@/lib/auth';

const InfluencerDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (!isInfluencer(user)) {
    return <div>Access denied</div>;
  }

  const influencer = user as Influencer;

  const stats = [
    {
      title: 'Total Followers',
      value: influencer.followers.total.toLocaleString(),
      change: '+2.3K',
      changeType: 'positive',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Avg. Engagement',
      value: `${influencer.engagement}%`,
      change: '+0.5%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Monthly Earnings',
      value: '₹2,59,200',
      change: '+12%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Completed Campaigns',
      value: influencer.completedCampaigns.toString(),
      change: '+3',
      changeType: 'positive',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const recentApplications = [
    {
      id: 1,
      campaignTitle: 'Summer Fashion Collection',
      brand: 'StyleCo Fashion',
              budget: '₹1,60,000',
      status: 'Applied',
      appliedDate: '2025-07-15',
      responseTime: '2 days'
    },
    {
      id: 2,
      campaignTitle: 'Tech Gadget Review',
      brand: 'TechInnovate',
              budget: '₹1,20,000',
      status: 'Shortlisted',
      appliedDate: '2025-07-10',
      responseTime: '1 day'
    },
    {
      id: 3,
      campaignTitle: 'Healthy Recipe Collaboration',
      brand: 'NutriFresh Foods',
              budget: '₹64,000',
      status: 'Accepted',
      appliedDate: '2025-07-05',
      responseTime: '3 days'
    }
  ];

  const recommendedCampaigns = [
    {
      id: 1,
      title: 'Fitness App Promotion',
      brand: 'FitLife App',
              budget: '₹96,000 - ₹2,00,000',
      category: 'Fitness & Health',
      requirements: 'Fitness content, 50K+ followers',
      deadline: '2025-07-30',
      applications: 23
    },
    {
      id: 2,
      title: 'Travel Vlog Series',
      brand: 'Wanderlust Co',
              budget: '₹64,000 - ₹1,44,000',
      category: 'Travel & Lifestyle',
      requirements: 'Travel content, 25K+ followers',
      deadline: '2025-08-05',
      applications: 15
    },
    {
      id: 3,
      title: 'Beauty Product Launch',
      brand: 'Glow Beauty',
              budget: '₹1,20,000 - ₹2,40,000',
      category: 'Beauty & Fashion',
      requirements: 'Beauty content, 100K+ followers',
      deadline: '2025-07-25',
      applications: 45
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {influencer.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                <Search className="h-4 w-4 mr-2" />
                Find Campaigns
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Update Profile
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className={`text-sm ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Applications */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Applications</CardTitle>
                    <CardDescription>Your latest campaign applications</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentApplications.map((application) => (
                    <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold">{application.campaignTitle}</h3>
                          <Badge 
                            variant={application.status === 'Accepted' ? 'default' : application.status === 'Shortlisted' ? 'secondary' : 'outline'}
                          >
                            {application.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Brand:</span> {application.brand}
                          </div>
                          <div>
                            <span className="font-medium">Budget:</span> {application.budget}
                          </div>
                          <div>
                            <span className="font-medium">Applied:</span> {application.appliedDate}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 mt-2 text-sm text-gray-500">
                          <Clock className="h-4 w-4" />
                          <span>Response time: {application.responseTime}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Stats */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Profile Stats</CardTitle>
                <CardDescription>Your performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Rating</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{influencer.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Response Time</span>
                    <span className="text-sm text-gray-600">{influencer.responseTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Categories</span>
                    <span className="text-sm text-gray-600">{influencer.categories.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Price Range</span>
                    <span className="text-sm text-gray-600">₹{influencer.priceRange.min} - ₹{influencer.priceRange.max}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recommended Campaigns */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recommended Campaigns</CardTitle>
                  <CardDescription>Campaigns that match your profile</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendedCampaigns.map((campaign) => (
                  <div key={campaign.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-sm">{campaign.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {campaign.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{campaign.brand}</p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Budget:</span>
                        <span className="font-medium">{campaign.budget}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Applications:</span>
                        <span className="font-medium">{campaign.applications}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Deadline:</span>
                        <span className="font-medium">{campaign.deadline}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-gray-600">{campaign.requirements}</p>
                      <Button size="sm" className="w-full">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex-col">
                  <Search className="h-6 w-6 mb-2" />
                  <span>Find Campaigns</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Plus className="h-6 w-6 mb-2" />
                  <span>Update Profile</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <BarChart3 className="h-6 w-6 mb-2" />
                  <span>View Analytics</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Settings className="h-6 w-6 mb-2" />
                  <span>Settings</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InfluencerDashboard; 