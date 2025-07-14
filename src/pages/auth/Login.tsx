import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { UserType } from '@/lib/auth';
import Layout from '@/components/Layout/Layout';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Building2, 
  User, 
  Shield,
  ArrowRight,
  CheckCircle,
  Phone,
  Calendar,
  CreditCard,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  Smartphone,
  MessageCircle
} from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login, loginWithGoogle, isLoading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedType, setSelectedType] = useState<UserType>('creator');
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone' | 'google'>('email');
  const [showOtpInput, setShowOtpInput] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Add user type to email for demo purposes
      const demoEmail = `${selectedType}@demo.com`;
      await login(demoEmail, password);
      navigate('/dashboard');
    } catch (error) {
      // Error is handled by the auth context
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      // Error is handled by the auth context
    }
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!showOtpInput) {
      // Send OTP
      setShowOtpInput(true);
      return;
    }

    // Verify OTP and login
    try {
      const demoPhone = `+91-9876543210`;
      // Mock phone verification
      if (otp === '123456') {
        const demoEmail = `${selectedType}@demo.com`;
        await login(demoEmail, 'password123');
        navigate('/dashboard');
      } else {
        throw new Error('Invalid OTP');
      }
    } catch (error) {
      // Error is handled by the auth context
    }
  };

  const userTypes = [
    {
      type: 'creator' as UserType,
      title: 'Creator',
      description: 'I create content and want to find campaigns',
      icon: User,
      color: 'from-purple-500 to-purple-600',
      features: ['Find campaigns', 'Track earnings', 'Manage portfolio', 'Get paid']
    },
    {
      type: 'brand' as UserType,
      title: 'Brand',
      description: 'I want to create campaigns and find creators',
      icon: Building2,
      color: 'from-blue-500 to-blue-600',
      features: ['Create campaigns', 'Find creators', 'Track performance', 'Manage budgets']
    },
    {
      type: 'agency' as UserType,
      title: 'Agency',
      description: 'I manage campaigns for multiple brands',
      icon: Users,
      color: 'from-green-500 to-green-600',
      features: ['Manage clients', 'Create campaigns', 'Track ROI', 'Team collaboration']
    },
    {
      type: 'admin' as UserType,
      title: 'Admin',
      description: 'I manage the platform and support users',
      icon: Shield,
      color: 'from-red-500 to-red-600',
      features: ['Manage users', 'Moderate content', 'View analytics', 'Support users']
    }
  ];

  const loginMethods = [
    {
      id: 'email' as const,
      title: 'Email',
      icon: Mail,
      description: 'Login with email and password'
    },
    {
      id: 'phone' as const,
      title: 'Phone',
      icon: Phone,
      description: 'Login with phone number and OTP'
    },
    {
      id: 'google' as const,
      title: 'Google',
      icon: Mail,
      description: 'Quick login with Google account'
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Login Form */}
            <Card className="shadow-xl border-0">
              <CardHeader className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">H</span>
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    HireInfluencer
                  </span>
                </div>
                <CardTitle className="text-2xl">Welcome Back</CardTitle>
                <CardDescription>
                  Sign in to your account to continue
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* User Type Selection */}
                <div className="space-y-4 mb-6">
                  <Label>I am a:</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {userTypes.map((userType) => (
                      <div
                        key={userType.type}
                        onClick={() => setSelectedType(userType.type)}
                        className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all duration-200 ${
                          selectedType === userType.type
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 bg-gradient-to-r ${userType.color} rounded-lg flex items-center justify-center`}>
                            <userType.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm">{userType.title}</h3>
                            <p className="text-xs text-gray-500">{userType.description}</p>
                          </div>
                          {selectedType === userType.type && (
                            <CheckCircle className="h-5 w-5 text-blue-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Login Method Selection */}
                <div className="space-y-4 mb-6">
                  <Label>Login Method:</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {loginMethods.map((method) => (
                      <div
                        key={method.id}
                        onClick={() => setLoginMethod(method.id)}
                        className={`relative cursor-pointer rounded-lg border-2 p-3 transition-all duration-200 ${
                          loginMethod === method.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <method.icon className="h-4 w-4" />
                          <span className="text-sm font-medium">{method.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Login Forms */}
                {loginMethod === 'email' && (
                  <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Demo Credentials */}
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-medium text-sm mb-2">Demo Credentials:</h4>
                      <div className="text-xs space-y-1">
                        <p><strong>Email:</strong> {selectedType}@demo.com</p>
                        <p><strong>Password:</strong> password123</p>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Signing in...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span>Sign In</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      )}
                    </Button>
                  </form>
                )}

                {loginMethod === 'phone' && (
                  <form onSubmit={handlePhoneLogin} className="space-y-4">
                    {!showOtpInput ? (
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="Enter your phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          disabled={isLoading}
                        >
                          Send OTP
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label htmlFor="otp">Enter OTP</Label>
                        <div className="relative">
                          <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="otp"
                            type="text"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            className="pl-10"
                            maxLength={6}
                            required
                          />
                        </div>
                        <div className="text-xs text-gray-500">
                          Demo OTP: <strong>123456</strong>
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          disabled={isLoading}
                        >
                          Verify & Login
                        </Button>
                      </div>
                    )}
                  </form>
                )}

                {loginMethod === 'google' && (
                  <div className="space-y-4">
                    <Button 
                      onClick={handleGoogleLogin}
                      variant="outline"
                      className="w-full border-2 border-gray-300 hover:border-gray-400"
                      disabled={isLoading}
                    >
                      <Mail className="h-5 w-5 mr-2" />
                      Continue with Google
                    </Button>
                  </div>
                )}

                {/* Error Alert */}
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* Sign Up Link */}
                <div className="text-center mt-6">
                  <p className="text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
                      Sign up here
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Right Side - Features & Benefits */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  The Future of{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Influencer Marketing
                  </span>
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Connect authentic voices with brands. Transparent, efficient, and fair for everyone.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold">Track Performance</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Real-time analytics and insights to measure campaign success and ROI.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-green-600" />
                    </div>
                    <h3 className="font-semibold">Secure Payments</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Integrated payment system with Razorpay for safe and transparent transactions.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-purple-600" />
                    </div>
                    <h3 className="font-semibold">Smart Scheduling</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Automated calendar integration and task management for better productivity.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Settings className="h-5 w-5 text-orange-600" />
                    </div>
                    <h3 className="font-semibold">Role-Based Access</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Granular permissions and access control for teams and organizations.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
                <h3 className="text-xl font-semibold mb-3">Platform Statistics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold">10,000+</div>
                    <div className="text-sm opacity-90">Active Creators</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">5,000+</div>
                    <div className="text-sm opacity-90">Brands & Agencies</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">50,000+</div>
                    <div className="text-sm opacity-90">Successful Campaigns</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">₹50Cr+</div>
                    <div className="text-sm opacity-90">Total Revenue</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login; 