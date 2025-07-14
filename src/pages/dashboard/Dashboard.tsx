import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { isCreator, isBrand, isAgency, isAdmin } from '@/lib/auth';
import CreatorDashboard from './CreatorDashboard';
import BrandDashboard from './BrandDashboard';
import AgencyDashboard from './AgencyDashboard';
import AdminDashboard from './AdminDashboard';
import Layout from '@/components/Layout/Layout';

const Dashboard = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated || !user) {
    return null; // Will redirect to login
  }

  // Route to appropriate dashboard based on user type
  if (isCreator(user)) {
    return (
      <Layout>
        <CreatorDashboard />
      </Layout>
    );
  }

  if (isBrand(user)) {
    return (
      <Layout>
        <BrandDashboard />
      </Layout>
    );
  }

  if (isAgency(user)) {
    return (
      <Layout>
        <AgencyDashboard />
      </Layout>
    );
  }

  if (isAdmin(user)) {
    return (
      <Layout>
        <AdminDashboard />
      </Layout>
    );
  }

  // Fallback for unknown user types
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-4">Your account type is not supported.</p>
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Login
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard; 