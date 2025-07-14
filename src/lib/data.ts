// Enhanced Types for the application
export interface Influencer {
  id: number;
  name: string;
  username: string;
  category: string;
  followers: number;
  followersText: string;
  engagement: number;
  bio: string;
  image: string;
  location: string;
  languages: string[];
  platforms: Platform[];
  tags: string[];
  rating: number;
  completedCampaigns: number;
  priceRange: string;
  verified: boolean;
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

export interface Platform {
  name: string;
  icon: string;
  followers: string;
  handle: string;
  verified: boolean;
}

export interface Campaign {
  id: number;
  title: string;
  brand: string;
  brandLogo: string;
  category: string;
  budget: string;
  description: string;
  requirements: string[];
  deliverables: string[];
  timeline: string;
  location: string;
  applications: number;
  status: 'Open' | 'In Progress' | 'Completed' | 'Draft' | 'Paused' | 'Cancelled';
  deadline: string;
  postedDate: string;
  tags: string[];
  targetAudience: string;
  campaignGoals: string[];
  brandId: string;
  agencyId?: string;
  assignedCreators: string[];
  totalBudget: number;
  spentBudget: number;
  paymentStatus: 'pending' | 'partial' | 'completed';
  analytics: {
    impressions: number;
    clicks: number;
    conversions: number;
    roi: number;
  };
}

export interface CampaignApplication {
  id: string;
  campaignId: string;
  creatorId: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'in_progress';
  proposedPrice: number;
  message: string;
  portfolio: string[];
  appliedAt: string;
  reviewedAt?: string;
  completedAt?: string;
  deliverables: string[];
  timeline: string;
  creator: {
    name: string;
    username: string;
    avatar: string;
    rating: number;
    followers: number;
  };
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded' | 'processing';
  method: 'razorpay' | 'cash' | 'bank_transfer' | 'admin_manual' | 'upi';
  type: 'payout' | 'payment' | 'refund' | 'commission';
  description: string;
  transactionId?: string;
  invoiceId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: string;
  processedAt?: string;
  recipient: {
    name: string;
    email: string;
    phone?: string;
  };
  payer: {
    name: string;
    email: string;
    company?: string;
  };
  campaignId?: string;
  campaignTitle?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  userId: string;
  campaignId?: string;
  amount: number;
  currency: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  dueDate: string;
  issuedDate: string;
  paidDate?: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes?: string;
  recipient: {
    name: string;
    email: string;
    address: string;
    gstNumber?: string;
  };
  issuer: {
    name: string;
    email: string;
    address: string;
    gstNumber: string;
  };
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Paycheck {
  id: string;
  paycheckNumber: string;
  creatorId: string;
  period: {
    start: string;
    end: string;
  };
  grossAmount: number;
  deductions: {
    tax: number;
    platformFee: number;
    other: number;
  };
  netAmount: number;
  status: 'pending' | 'processed' | 'paid';
  paymentMethod: string;
  issuedDate: string;
  paidDate?: string;
  campaigns: {
    id: string;
    title: string;
    amount: number;
  }[];
}

export interface TodoItem {
  id: string;
  title: string;
  description?: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  assignedTo?: string;
  createdBy: string;
  createdAt: string;
  category: 'personal' | 'work' | 'campaign' | 'payment' | 'admin';
  tags: string[];
  reminder?: {
    email: boolean;
    calendar: boolean;
    sms: boolean;
  };
}

export interface Analytics {
  totalUsers: number;
  totalCampaigns: number;
  totalRevenue: number;
  activeCreators: number;
  activeBrands: number;
  activeAgencies: number;
  monthlyGrowth: {
    users: number;
    revenue: number;
    campaigns: number;
  };
  topCategories: {
    name: string;
    count: number;
    revenue: number;
  }[];
  recentActivity: {
    type: string;
    description: string;
    timestamp: string;
    userId?: string;
  }[];
}

// Import client-side data functions (no server-side imports)
import { 
  getInfluencers, 
  getCampaigns, 
  getPayments, 
  getTodos, 
  getAnalytics,
  filterInfluencers,
  filterCampaigns,
  categories,
  budgetRanges,
  statuses
} from './clientData';

// Export client-side functions
export {
  getInfluencers,
  getCampaigns,
  getPayments,
  getTodos,
  getAnalytics,
  filterInfluencers,
  filterCampaigns,
  categories,
  budgetRanges,
  statuses
};

// Legacy exports for backward compatibility
export const influencers = getInfluencers;
export const campaigns = getCampaigns;
export const payments = getPayments;
export const todos = getTodos;
export const analytics = getAnalytics;

// Additional exports for components that need them
export const invoices: Invoice[] = [];
export const paychecks: Paycheck[] = []; 