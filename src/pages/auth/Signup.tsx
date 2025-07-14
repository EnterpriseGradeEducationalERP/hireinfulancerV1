import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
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
  MessageCircle,
  UserCheck,
  Shield,
  Globe,
  Target,
  Award
} from 'lucide-react';

const Signup = () => {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    companyName: '',
    userType: '' as UserType
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedType, setSelectedType] = useState<UserType | ''>('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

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
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!selectedType) {
      errors.userType = 'Please select your user type';
    }

    // Company name required for brands and agencies
    if ((selectedType === 'brand' || selectedType === 'agency') && !formData.companyName.trim()) {
      errors.companyName = 'Company name is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        userType: selectedType as UserType,
        ...(selectedType === 'brand' && { companyName: formData.companyName }),
        ...(selectedType === 'agency' && { companyName: formData.companyName }),
      };

      await register(userData);
      navigate('/dashboard');
    } catch (error) {
      // Error is handled by the auth context
    }
  };

  const getBaseFields = () => [
    { name: 'name', label: 'Full Name', type: 'text', required: true },
    { name: 'email', label: 'Email Address', type: 'email', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: false },
  ];

  const getPasswordFields = () => [
    { name: 'password', label: 'Password', type: 'password', required: true },
    { name: 'confirmPassword', label: 'Confirm Password', type: 'password', required: true },
  ];

  const baseFields = getBaseFields();
  const passwordFields = getPasswordFields();

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Signup Form */}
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
                <CardTitle className="text-2xl">Create Your Account</CardTitle>
                <CardDescription>
                  Join thousands of creators, brands, and agencies already using our platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* User Type Selection */}
                <div className="space-y-4 mb-6">
                  <Label>I am a:</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {userTypes.map((userType) => (
                      <div
                        key={userType.type}
                        onClick={() => {
                          setSelectedType(userType.type);
                          setFormData(prev => ({ ...prev, userType: userType.type }));
                          if (formErrors.userType) {
                            setFormErrors(prev => ({ ...prev, userType: '' }));
                          }
                        }}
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
                  {formErrors.userType && (
                    <p className="text-sm text-red-600">{formErrors.userType}</p>
                  )}
                </div>

                {/* Signup Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Base Fields */}
                  {baseFields.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <Label htmlFor={field.name}>{field.label}</Label>
                      <div className="relative">
                        {field.name === 'email' && (
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        )}
                        {field.name === 'phone' && (
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        )}
                        <Input
                          id={field.name}
                          type={field.type}
                          placeholder={`Enter your ${field.label.toLowerCase()}`}
                          value={formData[field.name as keyof typeof formData] as string}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          className={field.name === 'email' || field.name === 'phone' ? 'pl-10' : ''}
                          required={field.required}
                        />
                      </div>
                      {formErrors[field.name] && (
                        <p className="text-sm text-red-600">{formErrors[field.name]}</p>
                      )}
                    </div>
                  ))}

                  {/* Company Name for Brands and Agencies */}
                  {(selectedType === 'brand' || selectedType === 'agency') && (
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="companyName"
                          type="text"
                          placeholder="Enter your company name"
                          value={formData.companyName}
                          onChange={(e) => handleInputChange('companyName', e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                      {formErrors.companyName && (
                        <p className="text-sm text-red-600">{formErrors.companyName}</p>
                      )}
                    </div>
                  )}

                  {/* Password Fields */}
                  {passwordFields.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <Label htmlFor={field.name}>{field.label}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id={field.name}
                          type={field.name === 'password' ? (showPassword ? 'text' : 'password') : (showConfirmPassword ? 'text' : 'password')}
                          placeholder={`Enter your ${field.label.toLowerCase()}`}
                          value={formData[field.name as keyof typeof formData] as string}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (field.name === 'password') {
                              setShowPassword(!showPassword);
                            } else {
                              setShowConfirmPassword(!showConfirmPassword);
                            }
                          }}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {field.name === 'password' ? (
                            showPassword ? (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-gray-400" />
                            )
                          ) : (
                            showConfirmPassword ? (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-gray-400" />
                            )
                          )}
                        </button>
                      </div>
                      {formErrors[field.name] && (
                        <p className="text-sm text-red-600">{formErrors[field.name]}</p>
                      )}
                    </div>
                  ))}

                  {/* Terms and Conditions */}
                  <div className="flex items-start space-x-2">
                    <input
                      type="checkbox"
                      id="terms"
                      className="mt-1"
                      required
                    />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the{' '}
                      <Link to="/terms" className="text-blue-600 hover:text-blue-700">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy" className="text-blue-600 hover:text-blue-700">
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Creating account...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>Create Account</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </Button>
                </form>

                {/* Error Alert */}
                {error && (
                  <Alert variant="destructive" className="mt-4">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* Login Link */}
                <div className="text-center mt-6">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                      Sign in here
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Right Side - Features & Benefits */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Join the Future of{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Influencer Marketing
                  </span>
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Connect with authentic voices, scale your campaigns, and grow your business with our comprehensive platform.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Smart Matching</h3>
                  <p className="text-gray-600 text-sm">
                    AI-powered creator discovery and campaign matching for optimal results
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Verified Creators</h3>
                  <p className="text-gray-600 text-sm">
                    All creators are verified and vetted for quality and authenticity
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Analytics & Insights</h3>
                  <p className="text-gray-600 text-sm">
                    Comprehensive analytics and performance tracking for all campaigns
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Secure Payments</h3>
                  <p className="text-gray-600 text-sm">
                    Safe and transparent payment processing with escrow protection
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Platform Statistics</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">10K+</div>
                    <div className="text-sm text-gray-600">Creators</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">500+</div>
                    <div className="text-sm text-gray-600">Brands</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">₹5Cr+</div>
                    <div className="text-sm text-gray-600">Revenue</div>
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

export default Signup; 