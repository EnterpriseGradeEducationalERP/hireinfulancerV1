// Client-side data layer - No server-side imports
// This file provides data for client-side components without importing database code

import type { 
  Influencer, 
  Campaign, 
  Payment, 
  TodoItem, 
  Analytics,
  Platform 
} from './data';

// Enhanced mock data for client-side components
const mockInfluencers: Influencer[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    username: "@sarahjohnson",
    category: "Fashion & Beauty",
    followers: 125000,
    followersText: "125K",
    engagement: 4.2,
    bio: "Fashion enthusiast and lifestyle blogger sharing the latest trends and beauty tips.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    location: "Los Angeles, CA",
    languages: ["English", "Spanish"],
    platforms: [
      {
        name: "Instagram",
        icon: "instagram",
        followers: "125K",
        handle: "@sarahjohnson",
        verified: true
      },
      {
        name: "TikTok",
        icon: "tiktok",
        followers: "89K",
        handle: "@sarahjohnson",
        verified: false
      }
    ],
    tags: ["Fashion", "Beauty", "Lifestyle"],
    rating: 4.8,
    completedCampaigns: 45,
    priceRange: "₹40,000 - ₹1,60,000",
    verified: true,
    responseTime: "< 24 hours",
    totalEarnings: 12500,
    pendingPayments: 1200
  },
  {
    id: 2,
    name: "Mike Chen",
    username: "@mikechen",
    category: "Technology",
    followers: 89000,
    followersText: "89K",
    engagement: 3.8,
    bio: "Tech reviewer and gadget enthusiast. Sharing the latest in tech and innovation.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    location: "San Francisco, CA",
    languages: ["English", "Mandarin"],
    platforms: [
      {
        name: "YouTube",
        icon: "youtube",
        followers: "89K",
        handle: "@mikechen",
        verified: true
      },
      {
        name: "Instagram",
        icon: "instagram",
        followers: "45K",
        handle: "@mikechen",
        verified: false
      }
    ],
    tags: ["Technology", "Gadgets", "Reviews"],
    rating: 4.6,
    completedCampaigns: 32,
    priceRange: "₹64,000 - ₹2,40,000",
    verified: true,
    responseTime: "< 12 hours",
    totalEarnings: 8900,
    pendingPayments: 800
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    username: "@emmarodriguez",
    category: "Food & Beverage",
    followers: 156000,
    followersText: "156K",
    engagement: 5.1,
    bio: "Food blogger and recipe creator. Sharing delicious recipes and cooking tips.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    location: "Miami, FL",
    languages: ["English", "Spanish"],
    platforms: [
      {
        name: "Instagram",
        icon: "instagram",
        followers: "156K",
        handle: "@emmarodriguez",
        verified: true
      },
      {
        name: "YouTube",
        icon: "youtube",
        followers: "78K",
        handle: "@emmarodriguez",
        verified: true
      }
    ],
    tags: ["Food", "Cooking", "Recipes"],
    rating: 4.9,
    completedCampaigns: 67,
    priceRange: "₹48,000 - ₹2,00,000",
    verified: true,
    responseTime: "< 6 hours",
    totalEarnings: 18900,
    pendingPayments: 2100
  },
  {
    id: 4,
    name: "Alex Thompson",
    username: "@alexthompson",
    category: "Fitness & Health",
    followers: 234000,
    followersText: "234K",
    engagement: 4.7,
    bio: "Fitness coach and wellness advocate. Helping people achieve their health goals.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    location: "Austin, TX",
    languages: ["English"],
    platforms: [
      {
        name: "Instagram",
        icon: "instagram",
        followers: "234K",
        handle: "@alexthompson",
        verified: true
      },
      {
        name: "TikTok",
        icon: "tiktok",
        followers: "189K",
        handle: "@alexthompson",
        verified: true
      }
    ],
    tags: ["Fitness", "Health", "Wellness"],
    rating: 4.7,
    completedCampaigns: 89,
    priceRange: "₹80,000 - ₹3,20,000",
    verified: true,
    responseTime: "< 8 hours",
    totalEarnings: 25600,
    pendingPayments: 3200
  },
  {
    id: 5,
    name: "Priya Patel",
    username: "@priyapatel",
    category: "Travel",
    followers: 189000,
    followersText: "189K",
    engagement: 4.4,
    bio: "Travel blogger and adventure seeker. Exploring the world one destination at a time.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    location: "New York, NY",
    languages: ["English", "Hindi"],
    platforms: [
      {
        name: "Instagram",
        icon: "instagram",
        followers: "189K",
        handle: "@priyapatel",
        verified: true
      },
      {
        name: "YouTube",
        icon: "youtube",
        followers: "95K",
        handle: "@priyapatel",
        verified: false
      }
    ],
    tags: ["Travel", "Adventure", "Lifestyle"],
    rating: 4.5,
    completedCampaigns: 34,
    priceRange: "₹64,000 - ₹2,80,000",
    verified: true,
    responseTime: "< 48 hours",
    totalEarnings: 14200,
    pendingPayments: 1800
  },
  {
    id: 6,
    name: "David Kim",
    username: "@davidkim",
    category: "Gaming",
    followers: 456000,
    followersText: "456K",
    engagement: 3.9,
    bio: "Gaming content creator and streamer. Sharing epic gameplay and gaming tips.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    location: "Seattle, WA",
    languages: ["English", "Korean"],
    platforms: [
      {
        name: "Twitch",
        icon: "twitch",
        followers: "456K",
        handle: "@davidkim",
        verified: true
      },
      {
        name: "YouTube",
        icon: "youtube",
        followers: "234K",
        handle: "@davidkim",
        verified: true
      }
    ],
    tags: ["Gaming", "Streaming", "Esports"],
    rating: 4.3,
    completedCampaigns: 123,
    priceRange: "₹1,20,000 - ₹4,00,000",
    verified: true,
    responseTime: "< 24 hours",
    totalEarnings: 45600,
    pendingPayments: 5400
  }
];

const mockCampaigns: Campaign[] = [
  {
    id: 1,
    title: "Summer Fashion Collection Launch",
    brand: "StyleCo",
    brandLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=50&h=50&fit=crop",
    category: "Fashion & Beauty",
    budget: "₹1,60,000 - ₹4,00,000",
    description: "Launch campaign for our new summer fashion collection. Looking for influencers to showcase our latest styles.",
    requirements: ["Instagram posts", "Stories", "Reels"],
    deliverables: ["3 Instagram posts", "5 Stories", "2 Reels"],
    timeline: "2 weeks",
    location: "Remote",
    applications: 12,
    status: "Open",
    deadline: "2024-06-15",
    postedDate: "2024-05-01",
    tags: ["Fashion", "Summer", "Collection"],
    targetAudience: "Women 18-35",
    campaignGoals: ["Brand awareness", "Sales", "Engagement"],
    brandId: "brand1",
    assignedCreators: [],
    totalBudget: 5000,
    spentBudget: 0,
    paymentStatus: "pending",
    analytics: {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      roi: 0
    }
  },
  {
    id: 2,
    title: "Tech Gadget Review Campaign",
    brand: "TechPro",
    brandLogo: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=50&h=50&fit=crop",
    category: "Technology",
    budget: "₹1,20,000 - ₹2,40,000",
    description: "Review campaign for our latest wireless earbuds. Looking for tech influencers to create authentic reviews.",
    requirements: ["YouTube video", "Instagram post", "Honest review"],
    deliverables: ["1 YouTube video", "2 Instagram posts", "1 TikTok"],
    timeline: "3 weeks",
    location: "Remote",
    applications: 8,
    status: "In Progress",
    deadline: "2024-06-20",
    postedDate: "2024-04-25",
    tags: ["Technology", "Audio", "Review"],
    targetAudience: "Tech enthusiasts 18-45",
    campaignGoals: ["Product reviews", "Sales", "Brand trust"],
    brandId: "brand2",
    assignedCreators: ["creator1"],
    totalBudget: 3000,
    spentBudget: 1500,
    paymentStatus: "partial",
    analytics: {
      impressions: 25000,
      clicks: 1200,
      conversions: 45,
      roi: 2.1
    }
  },
  {
    id: 3,
    title: "Healthy Snack Brand Campaign",
    brand: "NutriSnack",
    brandLogo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=50&h=50&fit=crop",
    category: "Food & Beverage",
    budget: "₹80,000 - ₹2,00,000",
    description: "Promote our new line of healthy snacks. Looking for food and fitness influencers.",
    requirements: ["Instagram posts", "Recipe videos", "Honest reviews"],
    deliverables: ["2 Instagram posts", "1 Recipe video", "3 Stories"],
    timeline: "2 weeks",
    location: "Remote",
    applications: 15,
    status: "Open",
    deadline: "2024-06-10",
    postedDate: "2024-05-02",
    tags: ["Food", "Health", "Snacks"],
    targetAudience: "Health-conscious adults 25-45",
    campaignGoals: ["Brand awareness", "Product trials", "Sales"],
    brandId: "brand3",
    assignedCreators: [],
    totalBudget: 2500,
    spentBudget: 0,
    paymentStatus: "pending",
    analytics: {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      roi: 0
    }
  },
  {
    id: 4,
    title: "Travel Destination Promotion",
    brand: "ExploreWorld",
    brandLogo: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=50&h=50&fit=crop",
    category: "Travel",
    budget: "₹2,40,000 - ₹6,40,000",
    description: "Promote our new travel destinations. Looking for travel influencers to showcase beautiful locations.",
    requirements: ["Travel content", "Instagram posts", "YouTube videos"],
    deliverables: ["5 Instagram posts", "2 YouTube videos", "Travel blog"],
    timeline: "4 weeks",
    location: "Multiple destinations",
    applications: 6,
    status: "In Progress",
    deadline: "2024-07-15",
    postedDate: "2024-04-20",
    tags: ["Travel", "Adventure", "Destinations"],
    targetAudience: "Travel enthusiasts 25-55",
    campaignGoals: ["Destination awareness", "Bookings", "Brand visibility"],
    brandId: "brand4",
    assignedCreators: ["creator2"],
    totalBudget: 8000,
    spentBudget: 4000,
    paymentStatus: "partial",
    analytics: {
      impressions: 45000,
      clicks: 2300,
      conversions: 89,
      roi: 3.2
    }
  },
  {
    id: 5,
    title: "Gaming Headset Launch",
    brand: "GameAudio",
    brandLogo: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=50&h=50&fit=crop",
    category: "Gaming",
    budget: "₹2,00,000 - ₹4,80,000",
    description: "Launch campaign for our new gaming headset. Looking for gaming influencers to review and promote.",
    requirements: ["Gaming streams", "YouTube reviews", "Social media posts"],
    deliverables: ["3 Gaming streams", "2 YouTube reviews", "5 Social posts"],
    timeline: "3 weeks",
    location: "Remote",
    applications: 10,
    status: "Open",
    deadline: "2024-06-25",
    postedDate: "2024-05-03",
    tags: ["Gaming", "Audio", "Hardware"],
    targetAudience: "Gamers 16-35",
    campaignGoals: ["Product awareness", "Sales", "Community engagement"],
    brandId: "brand5",
    assignedCreators: [],
    totalBudget: 6000,
    spentBudget: 0,
    paymentStatus: "pending",
    analytics: {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      roi: 0
    }
  }
];

const mockPayments: Payment[] = [
  {
    id: "1",
    userId: "user1",
    amount: 1200,
    currency: "INR",
    status: "completed",
    method: "razorpay",
    type: "payout",
    description: "Payment for Summer Fashion Campaign",
    transactionId: "txn_123456",
    createdAt: "2024-05-01T10:00:00Z",
    processedAt: "2024-05-01T10:05:00Z",
    recipient: {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "+1234567890"
    },
    payer: {
      name: "StyleCo",
      email: "payments@styleco.com",
      company: "StyleCo Inc."
    },
    campaignId: "campaign1",
    campaignTitle: "Summer Fashion Collection Launch"
  },
  {
    id: "2",
    userId: "user2",
    amount: 800,
    currency: "INR",
    status: "completed",
    method: "razorpay",
    type: "payout",
    description: "Payment for Tech Gadget Review",
    transactionId: "txn_123457",
    createdAt: "2024-05-02T14:30:00Z",
    processedAt: "2024-05-02T14:35:00Z",
    recipient: {
      name: "Mike Chen",
      email: "mike@example.com",
      phone: "+1234567891"
    },
    payer: {
      name: "TechPro",
      email: "payments@techpro.com",
      company: "TechPro Inc."
    },
    campaignId: "campaign2",
    campaignTitle: "Tech Gadget Review Campaign"
  },
  {
    id: "3",
    userId: "user3",
    amount: 2100,
    currency: "INR",
    status: "pending",
    method: "razorpay",
    type: "payout",
    description: "Payment for Healthy Snack Campaign",
    transactionId: "txn_123458",
    createdAt: "2024-05-03T09:00:00Z",
    recipient: {
      name: "Emma Rodriguez",
      email: "emma@example.com",
      phone: "+1234567892"
    },
    payer: {
      name: "NutriSnack",
      email: "payments@nutrisnack.com",
      company: "NutriSnack Inc."
    },
    campaignId: "campaign3",
    campaignTitle: "Healthy Snack Brand Campaign"
  }
];

const mockTodos: TodoItem[] = [
  {
    id: "1",
    title: "Review campaign proposals",
    description: "Review and respond to pending campaign applications",
    dueDate: "2024-05-10",
    priority: "high",
    status: "pending",
    assignedTo: "user1",
    createdBy: "user1",
    createdAt: "2024-05-01T09:00:00Z",
    category: "work",
    tags: ["campaign", "review"],
    reminder: {
      email: true,
      calendar: true,
      sms: false
    }
  },
  {
    id: "2",
    title: "Update influencer profiles",
    description: "Update and verify influencer profile information",
    dueDate: "2024-05-12",
    priority: "medium",
    status: "in_progress",
    assignedTo: "user2",
    createdBy: "user1",
    createdAt: "2024-05-02T10:00:00Z",
    category: "work",
    tags: ["profiles", "verification"],
    reminder: {
      email: true,
      calendar: false,
      sms: false
    }
  },
  {
    id: "3",
    title: "Process pending payments",
    description: "Review and process all pending payment requests",
    dueDate: "2024-05-08",
    priority: "high",
    status: "pending",
    assignedTo: "user3",
    createdBy: "user1",
    createdAt: "2024-05-03T11:00:00Z",
    category: "payment",
    tags: ["payments", "finance"],
    reminder: {
      email: true,
      calendar: true,
      sms: true
    }
  }
];

const mockAnalytics: Analytics = {
  totalUsers: 1250,
  totalCampaigns: 89,
  totalRevenue: 125000,
  activeCreators: 450,
  activeBrands: 120,
  activeAgencies: 35,
  monthlyGrowth: {
    users: 15,
    revenue: 25,
    campaigns: 20
  },
  topCategories: [
    { name: "Fashion & Beauty", count: 25, revenue: 125000 },
    { name: "Technology", count: 18, revenue: 95000 },
    { name: "Food & Beverage", count: 15, revenue: 75000 },
    { name: "Fitness & Health", count: 12, revenue: 60000 },
    { name: "Travel", count: 10, revenue: 45000 },
    { name: "Gaming", count: 9, revenue: 38000 }
  ],
  recentActivity: [
    {
      type: "campaign_created",
      description: "New campaign created: Summer Fashion Collection",
      timestamp: "2024-05-01T10:00:00Z",
      userId: "brand1"
    },
    {
      type: "payment_completed",
      description: "Payment completed for Tech Gadget Review",
      timestamp: "2024-05-01T09:30:00Z",
      userId: "creator1"
    },
    {
      type: "influencer_joined",
      description: "New influencer joined: Emma Rodriguez",
      timestamp: "2024-05-02T14:00:00Z",
      userId: "creator3"
    },
    {
      type: "campaign_completed",
      description: "Campaign completed: Travel Destination Promotion",
      timestamp: "2024-05-03T16:00:00Z",
      userId: "brand4"
    }
  ]
};

// Client-side API functions
export const getInfluencers = async (): Promise<Influencer[]> => {
  // In a real app, this would make an API call
  // For now, return mock data
  return mockInfluencers;
};

export const getCampaigns = async (): Promise<Campaign[]> => {
  return mockCampaigns;
};

export const getPayments = async (userId?: string): Promise<Payment[]> => {
  if (userId) {
    return mockPayments.filter(payment => payment.userId === userId);
  }
  return mockPayments;
};

export const getTodos = async (userId?: string): Promise<TodoItem[]> => {
  if (userId) {
    return mockTodos.filter(todo => todo.assignedTo === userId || todo.createdBy === userId);
  }
  return mockTodos;
};

export const getAnalytics = async (): Promise<Analytics> => {
  return mockAnalytics;
};

export const filterInfluencers = async (
  searchTerm: string,
  selectedCategory: string,
  followersRange: number[],
  engagementRange: number[]
): Promise<Influencer[]> => {
  return mockInfluencers.filter(influencer => {
    const matchesSearch = !searchTerm || 
      influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      influencer.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      influencer.bio.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !selectedCategory || influencer.category === selectedCategory;
    
    const matchesFollowers = followersRange.length === 0 || 
      (influencer.followers >= followersRange[0] && influencer.followers <= followersRange[1]);
    
    const matchesEngagement = engagementRange.length === 0 || 
      (influencer.engagement >= engagementRange[0] && influencer.engagement <= engagementRange[1]);
    
    return matchesSearch && matchesCategory && matchesFollowers && matchesEngagement;
  });
};

export const filterCampaigns = async (
  searchTerm: string,
  selectedCategory: string,
  selectedStatus: string
): Promise<Campaign[]> => {
  return mockCampaigns.filter(campaign => {
    const matchesSearch = !searchTerm || 
      campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !selectedCategory || campaign.category === selectedCategory;
    const matchesStatus = !selectedStatus || campaign.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });
};

// Export filter options
export const categories = [
  "Fashion & Beauty",
  "Technology", 
  "Food & Beverage",
  "Fitness & Health",
  "Travel",
  "Gaming"
];

export const budgetRanges = [
  "$500 - $1,000",
  "$1,000 - $2,500", 
  "$2,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000+"
];

export const statuses = [
  "Open",
  "In Progress", 
  "Completed",
  "Draft",
  "Paused",
  "Cancelled"
]; 