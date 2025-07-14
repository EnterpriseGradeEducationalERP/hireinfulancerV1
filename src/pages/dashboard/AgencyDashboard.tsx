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
  Award
} from 'lucide-react';
import { getCampaigns, getPayments, getTodos } from '@/lib/clientData';
import type { Campaign, Payment, TodoItem } from '@/lib/data';
import { format } from 'date-fns';

const AgencyDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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
        
        // Filter todos for agency
        const agencyTodos = todosData.filter(t => t.assignedTo === 'agency1' || t.createdBy === 'agency1');
        setTodoList(agencyTodos);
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

  const agencyPayments = payments.filter(p => p.userId === 'agency1');
  const agencyCampaigns = campaigns.filter(c => c.agencyId === 'agency1');

  // Calculate stats from real data
  const totalRevenue = agencyPayments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const activeCampaigns = agencyCampaigns.filter(c => c.status === 'In Progress').length;
  const clientBrands = new Set(agencyCampaigns.map(c => c.brandId)).size;

  const stats = [
    {
      title: 'Total Revenue',
      value: `₹${totalRevenue.toLocaleString()}`,
      change: '+15.3%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Active Campaigns',
      value: activeCampaigns.toString(),
      change: `${agencyCampaigns.filter(c => c.assignedCreators.length > 0).length} creators`,
      icon: Target,
      color: 'text-blue-600'
    },
    {
      title: 'Client Brands',
      value: clientBrands.toString(),
      change: '+3 this month',
      icon: Building2,
      color: 'text-purple-600'
    },
    {
      title: 'Success Rate',
      value: '94%',
      change: '⭐',
      icon: Award,
      color: 'text-orange-600'
    }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', icon: Target },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'creators', label: 'Creators', icon: UserPlus },
    { id: 'payments', label: 'Payments', icon: CreditCard },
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
      assignedTo: 'agency1',
      createdBy: 'agency1',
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
    setIsAddingTodo(false);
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
              <h1 className="text-2xl font-bold text-gray-900">Agency Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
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
          {/* Recent Campaigns */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Campaigns</CardTitle>
                <CardDescription>Your latest managed campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agencyCampaigns.slice(0, 5).map((campaign) => (
                    <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex-1">
                        <h3 className="font-semibold">{campaign.title}</h3>
                        <p className="text-sm text-gray-600">{campaign.brand}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline">{campaign.status}</Badge>
                          <Badge variant="outline">{campaign.category}</Badge>
                          <span className="text-sm text-gray-500">
                            ${campaign.totalBudget}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {new Date(campaign.postedDate).toLocaleDateString()}
                        </p>
                        <Button variant="outline" size="sm" className="mt-2">
                          <Eye className="h-3 w-3" />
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
                <Button className="w-full" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Campaign
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  Manage Clients
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Find Creators
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Recent Payments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agencyPayments.slice(0, 3).map((payment) => (
                    <div key={payment.id} className="border rounded-lg p-3">
                      <h4 className="font-semibold text-sm">₹{payment.amount}</h4>
                      <p className="text-xs text-gray-600 mb-2">{payment.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {payment.status}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {new Date(payment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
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
              <Button onClick={() => setIsAddingTodo(true)} size="sm">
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

export default AgencyDashboard; 