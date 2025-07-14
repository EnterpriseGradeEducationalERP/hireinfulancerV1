import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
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
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  UserCheck,
  UserX,
  LayoutDashboard,
  CreditCard,
  FileText,
  Download,
  Upload,
  Trash2,
  Edit,
  Ban,
  CheckCircle2,
  X,
  Save,
  UserPlus,
  Activity,
  Globe,
  Database,
  Bell,
  Mail,
  Phone,
  MapPin,
  User,
  Filter,
  MoreHorizontal,
  Star,
  TrendingDown,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { isAdmin, Admin } from '@/lib/auth';
import { getAnalytics, getCampaigns, getPayments, getTodos, getInfluencers } from '@/lib/clientData';
import type { Analytics, Campaign, Payment, TodoItem, Influencer } from '@/lib/data';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [isModerating, setIsModerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Modal states
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showReviewCampaignsModal, setShowReviewCampaignsModal] = useState(false);
  const [showModerationQueueModal, setShowModerationQueueModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showUserDetailsModal, setShowUserDetailsModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // Data state
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);

  // User Management State
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    userType: 'creator' as 'creator' | 'brand' | 'agency' | 'admin',
    companyName: '',
    role: 'user'
  });

  // Profile Settings State
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    role: '',
    permissions: [] as string[]
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [analyticsData, campaignsData, paymentsData, todosData, influencersData] = await Promise.all([
          getAnalytics(),
          getCampaigns(),
          getPayments(),
          getTodos(),
          getInfluencers()
        ]);
        
        setAnalytics(analyticsData);
        setCampaigns(campaignsData);
        setPayments(paymentsData);
        setTodos(todosData);
        setInfluencers(influencersData);
      } catch (error) {
        console.error('Error loading data:', error);
        setMessage({ type: 'error', text: 'Failed to load dashboard data' });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (!isAdmin(user)) {
    return <div>Access denied</div>;
  }

  const admin = user as Admin;

  // Calculate stats from real data
  const stats = [
    {
      title: 'Total Users',
      value: analytics ? analytics.totalUsers.toLocaleString() : '0',
      change: analytics ? `+${analytics.monthlyGrowth.users}` : '+0',
      changeType: 'positive' as const,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Active Campaigns',
      value: analytics ? analytics.totalCampaigns.toLocaleString() : '0',
      change: analytics ? `+${analytics.monthlyGrowth.campaigns}` : '+0',
      changeType: 'positive' as const,
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Platform Revenue',
      value: analytics ? `₹${analytics.totalRevenue.toLocaleString()}` : '₹0',
      change: analytics ? `+${analytics.monthlyGrowth.revenue}%` : '+0%',
      changeType: 'positive' as const,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Active Creators',
      value: analytics ? analytics.activeCreators.toLocaleString() : '0',
      change: '+12',
      changeType: 'positive' as const,
      icon: UserCheck,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  // Recent users from influencers data
  const recentUsers = influencers.slice(0, 5).map((influencer, index) => ({
    id: influencer.id,
    name: influencer.name,
    email: `${influencer.username}@example.com`,
    type: 'influencer' as const,
    status: influencer.verified ? 'verified' as const : 'pending' as const,
    joinedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    lastActive: `${Math.floor(Math.random() * 24)} hours ago`
  }));

  // Pending moderation from campaigns
  const pendingModeration = campaigns
    .filter(campaign => campaign.status === 'Open')
    .slice(0, 3)
    .map((campaign, index) => ({
      id: campaign.id,
      type: 'campaign' as const,
      title: campaign.title,
      brand: campaign.brand,
      submittedBy: campaign.brand,
      submittedDate: campaign.postedDate,
      priority: index === 0 ? 'high' as const : 'medium' as const
    }));

  const platformMetrics = [
    {
      metric: 'User Growth',
      value: analytics ? `${analytics.monthlyGrowth.users}%` : '0%',
      change: '+2.1%',
      trend: 'up' as const
    },
    {
      metric: 'Campaign Success Rate',
      value: '87.3%',
      change: '+1.5%',
      trend: 'up' as const
    },
    {
      metric: 'Average Response Time',
      value: '2.4 hours',
      change: '-0.3 hours',
      trend: 'up' as const
    },
    {
      metric: 'Platform Uptime',
      value: '99.9%',
      change: '0%',
      trend: 'stable' as const
    }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'campaigns', label: 'Campaigns', icon: Target },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'moderation', label: 'Moderation', icon: Shield },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  // Functions
  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddingUser(true);
    setMessage(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: 'User added successfully!' });
      setNewUser({
        name: '',
        email: '',
        phone: '',
        userType: 'creator',
        companyName: '',
        role: 'user'
      });
      setShowAddUserModal(false);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add user' });
    } finally {
      setIsAddingUser(false);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setMessage(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditingProfile(false);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const approveItem = (itemId: number) => {
    setMessage({ type: 'success', text: 'Item approved successfully!' });
  };

  const rejectItem = (itemId: number) => {
    setMessage({ type: 'success', text: 'Item rejected successfully!' });
  };

  const suspendUser = (userId: number) => {
    setMessage({ type: 'success', text: 'User suspended successfully!' });
  };

  const verifyUser = (userId: number) => {
    setMessage({ type: 'success', text: 'User verified successfully!' });
  };

  const handleViewUserDetails = (user: any) => {
    setSelectedUser(user);
    setShowUserDetailsModal(true);
  };

  const handleNotifications = () => {
    setMessage({ type: 'success', text: 'Notifications panel opened!' });
  };

  const handleDownloadReport = () => {
    setMessage({ type: 'success', text: 'Report downloaded successfully!' });
  };

  const handleExportData = () => {
    setMessage({ type: 'success', text: 'Data exported successfully!' });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={handleNotifications}>
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{admin.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <span className={`text-sm font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                      <TrendingUp className={`h-4 w-4 ml-1 ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`} />
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest platform activities and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics?.recentActivity.slice(0, 5).map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(activity.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" size="sm" onClick={() => setShowAddUserModal(true)}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New User
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => setShowReviewCampaignsModal(true)}>
                  <Target className="h-4 w-4 mr-2" />
                  Review Campaigns
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => setShowModerationQueueModal(true)}>
                  <Shield className="h-4 w-4 mr-2" />
                  Moderation Queue
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => setShowAnalyticsModal(true)}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Platform Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Platform Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {platformMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{metric.metric}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">{metric.value}</span>
                        <span className={`text-xs ${
                          metric.trend === 'up' ? 'text-green-600' : 
                          metric.trend === 'stable' ? 'text-gray-600' : 'text-red-600'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Users */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Latest registered users on the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Joined</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Last Active</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                            <User className="h-4 w-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="capitalize">
                          {user.type}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant={user.status === 'verified' ? 'default' : 'secondary'}
                          className="capitalize"
                        >
                          {user.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{user.joinedDate}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{user.lastActive}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" onClick={() => handleViewUserDetails(user)}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => verifyUser(user.id)}>
                            <CheckCircle className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => suspendUser(user.id)}>
                            <Ban className="h-3 w-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Add User Modal */}
        <Dialog open={showAddUserModal} onOpenChange={setShowAddUserModal}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
              <DialogDescription>
                Create a new user account on the platform.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddUser} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userType">User Type</Label>
                <Select value={newUser.userType} onValueChange={(value: any) => setNewUser({ ...newUser, userType: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="creator">Creator</SelectItem>
                    <SelectItem value="brand">Brand</SelectItem>
                    <SelectItem value="agency">Agency</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={newUser.companyName}
                  onChange={(e) => setNewUser({ ...newUser, companyName: e.target.value })}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setShowAddUserModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isAddingUser}>
                  {isAddingUser ? 'Adding...' : 'Add User'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Review Campaigns Modal */}
        <Dialog open={showReviewCampaignsModal} onOpenChange={setShowReviewCampaignsModal}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Review Campaigns</DialogTitle>
              <DialogDescription>
                Review and approve pending campaigns.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {campaigns.filter(c => c.status === 'Open').slice(0, 5).map((campaign) => (
                <div key={campaign.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{campaign.title}</h4>
                    <Badge variant="outline">{campaign.category}</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{campaign.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <p>Brand: {campaign.brand}</p>
                      <p>Budget: ₹{campaign.totalBudget}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={() => approveItem(campaign.id)}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => rejectItem(campaign.id)}>
                        <X className="h-3 w-3 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Moderation Queue Modal */}
        <Dialog open={showModerationQueueModal} onOpenChange={setShowModerationQueueModal}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Moderation Queue</DialogTitle>
              <DialogDescription>
                Review content that needs moderation.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {pendingModeration.map((item) => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{item.title}</h4>
                    <Badge variant={item.priority === 'high' ? 'destructive' : 'secondary'}>
                      {item.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Submitted by: {item.submittedBy}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <p>Type: {item.type}</p>
                      <p>Date: {item.submittedDate}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={() => approveItem(item.id)}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => rejectItem(item.id)}>
                        <X className="h-3 w-3 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Analytics Modal */}
        <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
          <DialogContent className="sm:max-w-[800px]">
            <DialogHeader>
              <DialogTitle>Platform Analytics</DialogTitle>
              <DialogDescription>
                Detailed analytics and insights.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">User Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">+12.5%</div>
                    <p className="text-sm text-gray-600">vs last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">₹36,18,400</div>
                    <p className="text-sm text-gray-600">this month</p>
                  </CardContent>
                </Card>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={handleDownloadReport}>
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
                <Button variant="outline" onClick={handleExportData}>
                  <Upload className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* User Details Modal */}
        <Dialog open={showUserDetailsModal} onOpenChange={setShowUserDetailsModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>User Details</DialogTitle>
              <DialogDescription>
                Detailed information about the selected user.
              </DialogDescription>
            </DialogHeader>
            {selectedUser && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{selectedUser.name}</h3>
                    <p className="text-sm text-gray-600">{selectedUser.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Type</Label>
                    <p className="text-sm text-gray-600 capitalize">{selectedUser.type}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Status</Label>
                    <Badge variant={selectedUser.status === 'verified' ? 'default' : 'secondary'}>
                      {selectedUser.status}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Joined</Label>
                    <p className="text-sm text-gray-600">{selectedUser.joinedDate}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Last Active</Label>
                    <p className="text-sm text-gray-600">{selectedUser.lastActive}</p>
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => verifyUser(selectedUser.id)}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Verify User
                  </Button>
                  <Button variant="outline" onClick={() => suspendUser(selectedUser.id)}>
                    <Ban className="h-4 w-4 mr-2" />
                    Suspend User
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Message Display */}
        {message && (
          <Alert className={`mt-4 ${message.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <CheckCircle2 className={`h-4 w-4 ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`} />
            <AlertDescription className={message.type === 'success' ? 'text-green-800' : 'text-red-800'}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard; 