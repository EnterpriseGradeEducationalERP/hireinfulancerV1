import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  LayoutDashboard, 
  CreditCard, 
  Briefcase, 
  CheckSquare,
  TrendingUp,
  Users,
  Calendar as CalendarIcon,
  Settings,
  LogOut,
  Plus,
  Eye,
  Download,
  Star,
  Clock,
  DollarSign,
  BarChart3,
  FileText,
  Bell,
  Edit,
  Trash2,
  Filter,
  Search,
  CalendarDays,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Building2,
  Save,
  X,
  CheckCircle,
  AlertCircle,
  Clock as ClockIcon,
  Target,
  Megaphone,
  UserPlus,
  Handshake,
  Award,
  Upload,
  Send,
  MessageCircle,
  Heart,
  Share2,
  Bookmark
} from 'lucide-react';
import { getCampaigns, getPayments, getTodos } from '@/lib/clientData';
import type { Campaign, Payment, TodoItem } from '@/lib/data';
import { format } from 'date-fns';

const CreatorDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Modal states
  const [showCreateCampaignModal, setShowCreateCampaignModal] = useState(false);
  const [showRequestPaymentModal, setShowRequestPaymentModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showAddTodoModal, setShowAddTodoModal] = useState(false);
  const [showCampaignDetailsModal, setShowCampaignDetailsModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  // Data state
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [todos, setTodos] = useState<TodoItem[]>([]);

  // Todo List State
  const [todoList, setTodoList] = useState<TodoItem[]>([]);
  const [newTodo, setNewTodo] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    category: 'work' as 'personal' | 'work' | 'campaign' | 'payment'
  });
  const [isAddingTodo, setIsAddingTodo] = useState(false);

  // Campaign Creation State
  const [newCampaign, setNewCampaign] = useState({
    title: '',
    description: '',
    category: 'social_media' as 'social_media' | 'video' | 'blog' | 'podcast' | 'other',
    budget: '',
    deadline: '',
    requirements: ''
  });
  const [isCreatingCampaign, setIsCreatingCampaign] = useState(false);

  // Payment Request State
  const [paymentRequest, setPaymentRequest] = useState({
    amount: '',
    description: '',
    campaignId: '',
    paymentMethod: 'bank_transfer' as 'bank_transfer' | 'paypal' | 'stripe' | 'crypto'
  });
  const [isRequestingPayment, setIsRequestingPayment] = useState(false);

  // Profile Settings State
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: '',
    location: '',
    website: '',
    companyName: '',
    industry: ''
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Calendar State
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [calendarEvents, setCalendarEvents] = useState<Array<{ id: string; title: string; date: Date }>>([]);

  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [campaignsData, paymentsData, todosData] = await Promise.all([
          getCampaigns(),
          getPayments(),
          getTodos()
        ]);
        
        setCampaigns(campaignsData);
        setPayments(paymentsData);
        setTodos(todosData);
        
        // Filter todos for creator
        const creatorTodos = todosData.filter(t => t.assignedTo === 'user1' || t.createdBy === 'user1');
        setTodoList(creatorTodos);
      } catch (error) {
        console.error('Error loading data:', error);
        setMessage({ type: 'error', text: 'Failed to load dashboard data' });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  const creatorPayments = payments.filter(p => p.userId === 'user1');
  const creatorCampaigns = campaigns.filter(c => c.assignedCreators.includes('creator1'));

  // Calculate stats from real data
  const totalEarnings = creatorPayments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingPayments = creatorPayments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const completedCampaigns = creatorCampaigns.filter(c => c.status === 'Completed').length;

  const stats = [
    {
      title: 'Total Earnings',
      value: `₹${totalEarnings.toLocaleString()}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Pending Payments',
      value: `₹${pendingPayments.toLocaleString()}`,
      change: `${creatorPayments.filter(p => p.status === 'pending').length} campaigns`,
      icon: Clock,
      color: 'text-orange-600'
    },
    {
      title: 'Completed Campaigns',
      value: completedCampaigns.toString(),
      change: '+3 this month',
      icon: CheckSquare,
      color: 'text-blue-600'
    },
    {
      title: 'Average Rating',
      value: '4.9',
      change: '⭐',
      icon: Star,
      color: 'text-yellow-600'
    }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'works', label: 'Works', icon: Briefcase },
    { id: 'todos', label: 'Todo List', icon: CheckSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  // Todo List Functions
  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.title.trim()) return;

    const todo: TodoItem = {
      id: `todo-${Date.now()}`,
      title: newTodo.title,
      description: newTodo.description,
      dueDate: newTodo.dueDate,
      priority: newTodo.priority,
      status: 'pending',
      category: newTodo.category,
      assignedTo: 'user1',
      createdBy: 'user1',
      createdAt: new Date().toISOString(),
      tags: []
    };

    setTodoList(prev => [todo, ...prev]);
    setNewTodo({
      title: '',
      description: '',
      dueDate: '',
      priority: 'medium',
      category: 'work'
    });
    setShowAddTodoModal(false);
    setMessage({ type: 'success', text: 'Todo added successfully!' });
  };

  const toggleTodoStatus = (todoId: string) => {
    setTodoList(prev => prev.map(todo => 
      todo.id === todoId 
        ? { ...todo, status: todo.status === 'completed' ? 'pending' : 'completed' }
        : todo
    ));
  };

  const deleteTodo = (todoId: string) => {
    setTodoList(prev => prev.filter(todo => todo.id !== todoId));
    setMessage({ type: 'success', text: 'Todo deleted successfully!' });
  };

  // Campaign Functions
  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreatingCampaign(true);
    setMessage(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: 'Campaign created successfully!' });
      setNewCampaign({
        title: '',
        description: '',
        category: 'social_media',
        budget: '',
        deadline: '',
        requirements: ''
      });
      setShowCreateCampaignModal(false);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to create campaign' });
    } finally {
      setIsCreatingCampaign(false);
    }
  };

  // Payment Functions
  const handleRequestPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRequestingPayment(true);
    setMessage(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: 'Payment request submitted successfully!' });
      setPaymentRequest({
        amount: '',
        description: '',
        campaignId: '',
        paymentMethod: 'bank_transfer'
      });
      setShowRequestPaymentModal(false);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to submit payment request' });
    } finally {
      setIsRequestingPayment(false);
    }
  };

  // Profile Functions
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

  const addCalendarEvent = (event: { id: string; title: string; date: Date }) => {
    setCalendarEvents(prev => [...prev, event]);
  };

  const handleViewCampaignDetails = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setShowCampaignDetailsModal(true);
  };

  const handleNotifications = () => {
    setMessage({ type: 'success', text: 'Notifications panel opened!' });
  };

  const handleDownloadInvoice = (paymentId: string) => {
    setMessage({ type: 'success', text: 'Invoice downloaded successfully!' });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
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
              <h1 className="text-2xl font-bold text-gray-900">Creator Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={handleNotifications}>
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-gray-700">{user?.name}</span>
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
                      <span className="text-sm font-medium text-green-600">
                        {stat.change}
                      </span>
                      <TrendingUp className="h-4 w-4 ml-1 text-green-600" />
                    </div>
                  </div>
                  <div className="p-3 rounded-full bg-gray-100">
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Payments */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Payments</CardTitle>
                <CardDescription>Your latest payment transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {creatorPayments.slice(0, 5).map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex-1">
                        <h3 className="font-semibold">₹{payment.amount}</h3>
                        <p className="text-sm text-gray-600">{payment.description}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant={payment.status === 'completed' ? 'default' : 'secondary'}>
                            {payment.status}
                          </Badge>
                          <Badge variant="outline">{payment.method}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {new Date(payment.createdAt).toLocaleDateString()}
                        </p>
                        <Button variant="outline" size="sm" className="mt-2" onClick={() => handleDownloadInvoice(payment.id)}>
                          <Download className="h-3 w-3" />
                        </Button>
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
                <Button className="w-full" size="sm" onClick={() => setShowCreateCampaignModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Campaign
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => setShowRequestPaymentModal(true)}>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Request Payment
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => setShowReportsModal(true)}>
                  <FileText className="h-4 w-4 mr-2" />
                  View Reports
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => setShowAnalyticsModal(true)}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Active Campaigns */}
            <Card>
              <CardHeader>
                <CardTitle>Active Campaigns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {creatorCampaigns.slice(0, 3).map((campaign) => (
                    <div key={campaign.id} className="border rounded-lg p-3">
                      <h4 className="font-semibold text-sm">{campaign.title}</h4>
                      <p className="text-xs text-gray-600 mb-2">{campaign.brand}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {campaign.status}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          ${campaign.totalBudget}
                        </span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full mt-2"
                        onClick={() => handleViewCampaignDetails(campaign)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Todo List */}
        <Card className="mt-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Todo List</CardTitle>
                <CardDescription>Manage your tasks and deadlines</CardDescription>
              </div>
              <Button onClick={() => setShowAddTodoModal(true)} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Todo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todoList.map((todo) => (
                <div key={todo.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                  <Checkbox 
                    checked={todo.status === 'completed'}
                    onCheckedChange={() => toggleTodoStatus(todo.id)}
                  />
                  <div className="flex-1">
                    <h4 className={`font-medium ${todo.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                      {todo.title}
                    </h4>
                    {todo.description && (
                      <p className="text-sm text-gray-600">{todo.description}</p>
                    )}
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className={`text-xs ${getPriorityColor(todo.priority)}`}>
                        {todo.priority}
                      </Badge>
                      <Badge variant="outline" className={`text-xs ${getStatusColor(todo.status)}`}>
                        {todo.status}
                      </Badge>
                      {todo.dueDate && (
                        <span className="text-xs text-gray-500">
                          Due: {todo.dueDate}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Create Campaign Modal */}
        <Dialog open={showCreateCampaignModal} onOpenChange={setShowCreateCampaignModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Campaign</DialogTitle>
              <DialogDescription>
                Create a new campaign to showcase your work.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="campaignTitle">Campaign Title</Label>
                <Input
                  id="campaignTitle"
                  value={newCampaign.title}
                  onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="campaignDescription">Description</Label>
                <Textarea
                  id="campaignDescription"
                  value={newCampaign.description}
                  onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="campaignCategory">Category</Label>
                  <Select value={newCampaign.category} onValueChange={(value: any) => setNewCampaign({ ...newCampaign, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="social_media">Social Media</SelectItem>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="blog">Blog</SelectItem>
                      <SelectItem value="podcast">Podcast</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="campaignBudget">Budget</Label>
                  <Input
                    id="campaignBudget"
                    type="number"
                    value={newCampaign.budget}
                    onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="campaignDeadline">Deadline</Label>
                <Input
                  id="campaignDeadline"
                  type="date"
                  value={newCampaign.deadline}
                  onChange={(e) => setNewCampaign({ ...newCampaign, deadline: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="campaignRequirements">Requirements</Label>
                <Textarea
                  id="campaignRequirements"
                  value={newCampaign.requirements}
                  onChange={(e) => setNewCampaign({ ...newCampaign, requirements: e.target.value })}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setShowCreateCampaignModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isCreatingCampaign}>
                  {isCreatingCampaign ? 'Creating...' : 'Create Campaign'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Request Payment Modal */}
        <Dialog open={showRequestPaymentModal} onOpenChange={setShowRequestPaymentModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Request Payment</DialogTitle>
              <DialogDescription>
                Submit a payment request for your completed work.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleRequestPayment} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="paymentAmount">Amount</Label>
                <Input
                  id="paymentAmount"
                  type="number"
                  value={paymentRequest.amount}
                  onChange={(e) => setPaymentRequest({ ...paymentRequest, amount: e.target.value })}
                  required
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentDescription">Description</Label>
                <Textarea
                  id="paymentDescription"
                  value={paymentRequest.description}
                  onChange={(e) => setPaymentRequest({ ...paymentRequest, description: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="paymentCampaign">Campaign (Optional)</Label>
                  <Select value={paymentRequest.campaignId} onValueChange={(value) => setPaymentRequest({ ...paymentRequest, campaignId: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select campaign" />
                    </SelectTrigger>
                    <SelectContent>
                      {creatorCampaigns.map((campaign) => (
                        <SelectItem key={campaign.id} value={campaign.id.toString()}>
                          {campaign.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <Select value={paymentRequest.paymentMethod} onValueChange={(value: any) => setPaymentRequest({ ...paymentRequest, paymentMethod: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                              <SelectItem value="razorpay">Razorpay</SelectItem>
        <SelectItem value="paytm">Paytm</SelectItem>
        <SelectItem value="upi">UPI</SelectItem>
        <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setShowRequestPaymentModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isRequestingPayment}>
                  {isRequestingPayment ? 'Submitting...' : 'Submit Request'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Reports Modal */}
        <Dialog open={showReportsModal} onOpenChange={setShowReportsModal}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Reports & Analytics</DialogTitle>
              <DialogDescription>
                View your performance reports and analytics.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Earnings Report</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">₹{totalEarnings}</div>
                    <p className="text-sm text-gray-600">Total earnings</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Campaign Success</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">{completedCampaigns}</div>
                    <p className="text-sm text-gray-600">Completed campaigns</p>
                  </CardContent>
                </Card>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setMessage({ type: 'success', text: 'Report downloaded!' })}>
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
                <Button variant="outline" onClick={() => setShowReportsModal(false)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Analytics Modal */}
        <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
          <DialogContent className="sm:max-w-[700px]">
            <DialogHeader>
              <DialogTitle>Analytics Dashboard</DialogTitle>
              <DialogDescription>
                Detailed analytics and performance metrics.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Engagement Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">4.8%</div>
                    <p className="text-sm text-gray-600">Average</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Reach</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">125K</div>
                    <p className="text-sm text-gray-600">Total reach</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Conversion</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">3.2%</div>
                    <p className="text-sm text-gray-600">Rate</p>
                  </CardContent>
                </Card>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setMessage({ type: 'success', text: 'Analytics exported!' })}>
                  <Upload className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
                <Button variant="outline" onClick={() => setShowAnalyticsModal(false)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add Todo Modal */}
        <Dialog open={showAddTodoModal} onOpenChange={setShowAddTodoModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Todo</DialogTitle>
              <DialogDescription>
                Create a new task to track your work.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={addTodo} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="todoTitle">Title</Label>
                <Input
                  id="todoTitle"
                  value={newTodo.title}
                  onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="todoDescription">Description</Label>
                <Textarea
                  id="todoDescription"
                  value={newTodo.description}
                  onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="todoPriority">Priority</Label>
                  <Select value={newTodo.priority} onValueChange={(value: any) => setNewTodo({ ...newTodo, priority: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="todoCategory">Category</Label>
                  <Select value={newTodo.category} onValueChange={(value: any) => setNewTodo({ ...newTodo, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="personal">Personal</SelectItem>
                      <SelectItem value="work">Work</SelectItem>
                      <SelectItem value="campaign">Campaign</SelectItem>
                      <SelectItem value="payment">Payment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="todoDueDate">Due Date</Label>
                <Input
                  id="todoDueDate"
                  type="date"
                  value={newTodo.dueDate}
                  onChange={(e) => setNewTodo({ ...newTodo, dueDate: e.target.value })}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setShowAddTodoModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isAddingTodo}>
                  {isAddingTodo ? 'Adding...' : 'Add Todo'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Campaign Details Modal */}
        <Dialog open={showCampaignDetailsModal} onOpenChange={setShowCampaignDetailsModal}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Campaign Details</DialogTitle>
              <DialogDescription>
                Detailed information about the selected campaign.
              </DialogDescription>
            </DialogHeader>
            {selectedCampaign && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{selectedCampaign.title}</h3>
                  <p className="text-sm text-gray-600">{selectedCampaign.brand}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Status</Label>
                    <Badge variant="outline" className="mt-1">{selectedCampaign.status}</Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Category</Label>
                    <Badge variant="outline" className="mt-1">{selectedCampaign.category}</Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Budget</Label>
                    <p className="text-sm text-gray-600">₹{selectedCampaign.totalBudget}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Posted Date</Label>
                    <p className="text-sm text-gray-600">{new Date(selectedCampaign.postedDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <p className="text-sm text-gray-600 mt-1">{selectedCampaign.description}</p>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setShowCampaignDetailsModal(false)}>
                    Close
                  </Button>
                  <Button onClick={() => setMessage({ type: 'success', text: 'Campaign action completed!' })}>
                    Take Action
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Message Display */}
        {message && (
          <Alert className={`mt-4 ${message.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <CheckCircle className={`h-4 w-4 ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`} />
            <AlertDescription className={message.type === 'success' ? 'text-green-800' : 'text-red-800'}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default CreatorDashboard; 