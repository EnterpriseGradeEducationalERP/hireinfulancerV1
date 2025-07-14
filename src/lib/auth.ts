// Enhanced Authentication types and utilities
export type UserType = 'creator' | 'brand' | 'agency' | 'admin';

export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  type: UserType;
  avatar?: string;
  isVerified: boolean;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  lastLogin: string;
  status: 'active' | 'suspended' | 'pending';
  permissions: string[];
  role: string;
}

export interface Creator extends User {
  type: 'creator';
  username: string;
  bio: string;
  location: string;
  languages: string[];
  platforms: {
    name: string;
    icon: string;
    followers: string;
    handle: string;
    verified: boolean;
  }[];
  followers: {
    total: number;
    instagram?: number;
    youtube?: number;
    tiktok?: number;
    twitter?: number;
  };
  engagement: number;
  categories: string[];
  priceRange: {
    min: number;
    max: number;
  };
  completedCampaigns: number;
  rating: number;
  responseTime: string;
  totalEarnings: number;
  pendingPayments: number;
  bankDetails?: {
    accountNumber: string;
    ifscCode: string;
    accountHolderName: string;
  };
  taxInfo?: {
    panNumber: string;
    gstNumber?: string;
  };
}

export interface Brand extends User {
  type: 'brand';
  companyName: string;
  industry: string;
  website?: string;
  description?: string;
  budget: {
    min: number;
    max: number;
  };
  campaigns: string[];
  totalSpent: number;
  activeCampaigns: number;
  companyDetails?: {
    registrationNumber: string;
    gstNumber: string;
    address: string;
  };
}

export interface Agency extends User {
  type: 'agency';
  agencyName: string;
  industry: string;
  website?: string;
  description?: string;
  clients: string[];
  totalSpent: number;
  activeCampaigns: number;
  agencyDetails?: {
    registrationNumber: string;
    gstNumber: string;
    address: string;
  };
}

export interface Admin extends User {
  type: 'admin';
  role: 'super_admin' | 'admin' | 'moderator' | 'support';
  permissions: string[];
  accessLevel: 'full' | 'limited' | 'read_only';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}



// Enhanced authentication service
class AuthService {
  private currentUser: User | null = null;

  async login(email: string, password: string): Promise<User> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data based on email
    if (email.includes('creator')) {
      this.currentUser = {
        id: 'creator-1',
        email,
        phone: '+91-9876543210',
        name: 'Alex Johnson',
        type: 'creator',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        isPhoneVerified: true,
        isEmailVerified: true,
        createdAt: '2023-06-20',
        lastLogin: new Date().toISOString(),
        status: 'active',
        permissions: ['view_dashboard', 'manage_profile', 'view_payments', 'view_works'],
        role: 'creator',
        username: '@alexjohnson',
        bio: 'Lifestyle content creator sharing sustainable living tips and travel experiences.',
        location: 'Los Angeles, CA',
        languages: ['English', 'Spanish'],
        platforms: [
          { name: 'Instagram', icon: 'Instagram', followers: '850K', handle: '@alexjohnson', verified: true },
          { name: 'YouTube', icon: 'Youtube', followers: '320K', handle: 'Alex Johnson', verified: true },
          { name: 'Twitter', icon: 'Twitter', followers: '125K', handle: '@alexjohnson', verified: false }
        ],
        followers: {
          total: 850000,
          instagram: 850000,
          youtube: 320000,
          twitter: 125000
        },
        engagement: 8.5,
        categories: ['Lifestyle', 'Travel', 'Sustainability'],
        priceRange: { min: 500, max: 2000 },
        completedCampaigns: 47,
        rating: 4.9,
        responseTime: '< 2 hours',
        totalEarnings: 125000,
        pendingPayments: 8500,
        bankDetails: {
          accountNumber: '1234567890',
          ifscCode: 'SBIN0001234',
          accountHolderName: 'Alex Johnson'
        },
        taxInfo: {
          panNumber: 'ABCDE1234F',
          gstNumber: '27ABCDE1234F1Z5'
        }
      } as Creator;
    } else if (email.includes('brand')) {
      this.currentUser = {
        id: 'brand-1',
        email,
        phone: '+91-9876543211',
        name: 'Sarah Chen',
        type: 'brand',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b788?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        isPhoneVerified: true,
        isEmailVerified: true,
        createdAt: '2024-01-15',
        lastLogin: new Date().toISOString(),
        status: 'active',
        permissions: ['view_dashboard', 'manage_campaigns', 'view_influencers', 'manage_payments'],
        role: 'brand',
        companyName: 'StyleCo Fashion',
        industry: 'Fashion & Beauty',
        website: 'https://styleco.com',
        description: 'Sustainable fashion brand focused on eco-friendly clothing.',
        budget: { min: 1000, max: 10000 },
        campaigns: ['campaign-1', 'campaign-2'],
        totalSpent: 45000,
        activeCampaigns: 3,
        companyDetails: {
          registrationNumber: 'REG123456789',
          gstNumber: '27STYLECO1234F1Z5',
          address: '123 Fashion Street, Mumbai, Maharashtra'
        }
      } as Brand;
    } else if (email.includes('agency')) {
      this.currentUser = {
        id: 'agency-1',
        email,
        phone: '+91-9876543212',
        name: 'Marketing Pro Agency',
        type: 'agency',
        avatar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        isPhoneVerified: true,
        isEmailVerified: true,
        createdAt: '2023-03-10',
        lastLogin: new Date().toISOString(),
        status: 'active',
        permissions: ['view_dashboard', 'manage_campaigns', 'view_influencers', 'manage_payments', 'manage_clients'],
        role: 'agency',
        agencyName: 'Marketing Pro Agency',
        industry: 'Digital Marketing',
        website: 'https://marketingpro.com',
        description: 'Full-service digital marketing agency specializing in influencer marketing.',
        clients: ['client-1', 'client-2', 'client-3'],
        totalSpent: 125000,
        activeCampaigns: 8,
        agencyDetails: {
          registrationNumber: 'AGY987654321',
          gstNumber: '27AGENCY1234F1Z5',
          address: '456 Marketing Avenue, Delhi, NCR'
        }
      } as Agency;
    } else if (email.includes('admin')) {
      this.currentUser = {
        id: 'admin-1',
        email,
        phone: '+91-9876543213',
        name: 'Admin User',
        type: 'admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        isPhoneVerified: true,
        isEmailVerified: true,
        createdAt: '2023-01-01',
        lastLogin: new Date().toISOString(),
        status: 'active',
        permissions: ['manage_users', 'manage_campaigns', 'view_analytics', 'moderate_content', 'manage_payments', 'export_data', 'import_data'],
        role: 'super_admin',
        accessLevel: 'full'
      } as Admin;
    } else {
      throw new Error('Invalid credentials');
    }

    // Store in localStorage
    localStorage.setItem('user', JSON.stringify(this.currentUser));
    return this.currentUser;
  }

  async loginWithGoogle(): Promise<User> {
    // Simulate Google OAuth
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock Google user (creator by default)
    this.currentUser = {
      id: 'google-creator-1',
      email: 'alex.johnson@gmail.com',
      phone: '+91-9876543210',
      name: 'Alex Johnson',
      type: 'creator',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      isVerified: true,
      isPhoneVerified: true,
      isEmailVerified: true,
      createdAt: '2023-06-20',
      lastLogin: new Date().toISOString(),
      status: 'active',
      permissions: ['view_dashboard', 'manage_profile', 'view_payments', 'view_works'],
      role: 'creator',
      username: '@alexjohnson',
      bio: 'Lifestyle content creator sharing sustainable living tips and travel experiences.',
      location: 'Los Angeles, CA',
      languages: ['English', 'Spanish'],
      platforms: [
        { name: 'Instagram', icon: 'Instagram', followers: '850K', handle: '@alexjohnson', verified: true },
        { name: 'YouTube', icon: 'Youtube', followers: '320K', handle: 'Alex Johnson', verified: true }
      ],
      followers: {
        total: 850000,
        instagram: 850000,
        youtube: 320000
      },
      engagement: 8.5,
      categories: ['Lifestyle', 'Travel', 'Sustainability'],
      priceRange: { min: 500, max: 2000 },
      completedCampaigns: 47,
      rating: 4.9,
      responseTime: '< 2 hours',
      totalEarnings: 125000,
      pendingPayments: 8500
    } as Creator;

    localStorage.setItem('user', JSON.stringify(this.currentUser));
    return this.currentUser;
  }

  async register(userData: Partial<User>): Promise<User> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: userData.email!,
      phone: userData.phone,
      name: userData.name!,
      type: userData.type!,
      isVerified: false,
      isPhoneVerified: false,
      isEmailVerified: false,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      status: 'pending',
      permissions: this.getDefaultPermissions(userData.type!),
      role: userData.type!,
      ...userData
    } as User;

    this.currentUser = newUser;
    localStorage.setItem('user', JSON.stringify(newUser));
    return newUser;
  }

  private getDefaultPermissions(userType: UserType): string[] {
    switch (userType) {
      case 'creator':
        return ['view_dashboard', 'manage_profile', 'view_payments', 'view_works'];
      case 'brand':
        return ['view_dashboard', 'manage_campaigns', 'view_influencers', 'manage_payments'];
      case 'agency':
        return ['view_dashboard', 'manage_campaigns', 'view_influencers', 'manage_payments', 'manage_clients'];
      case 'admin':
        return ['manage_users', 'manage_campaigns', 'view_analytics', 'moderate_content', 'manage_payments'];
      default:
        return [];
    }
  }

  async verifyPhone(phone: string, otp: string): Promise<boolean> {
    // Simulate OTP verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    return otp === '123456'; // Mock OTP
  }

  async verifyEmail(email: string, token: string): Promise<boolean> {
    // Simulate email verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    return token === 'valid-token'; // Mock token
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('user');
  }

  async getCurrentUser(): Promise<User | null> {
    if (this.currentUser) {
      return this.currentUser;
    }

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
      return this.currentUser;
    }

    return null;
  }

  async updateProfile(userData: Partial<User>): Promise<User> {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    const updatedUser = { ...this.currentUser, ...userData };
    this.currentUser = updatedUser;
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return updatedUser;
  }
}

export const authService = new AuthService();

// Route protection utilities
export const isCreator = (user: User | null): user is Creator => {
  return user?.type === 'creator';
};

export const isBrand = (user: User | null): user is Brand => {
  return user?.type === 'brand';
};

export const isAgency = (user: User | null): user is Agency => {
  return user?.type === 'agency';
};

export const isAdmin = (user: User | null): user is Admin => {
  return user?.type === 'admin';
};

export const hasPermission = (user: User | null, permission: string): boolean => {
  if (!user) return false;
  return user.permissions.includes(permission);
};

export const hasRole = (user: User | null, role: string): boolean => {
  if (!user) return false;
  return user.role === role;
}; 