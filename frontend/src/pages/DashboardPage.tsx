import React, { useState, useEffect } from 'react';
import api from '../services/api';
import StatCard from '../components/common/StatCard';
import { toast } from 'react-hot-toast';

interface DashboardStats {
  todaySales: number;
  pendingOrders: number;
  completedOrders: number;
  platformOrders: number;
}

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    todaySales: 0,
    pendingOrders: 0,
    completedOrders: 0,
    platformOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      
      // Get today's date range
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      // Fetch orders
      const [ordersRes, platformOrdersRes] = await Promise.all([
        api.get('/orders'),
        api.get('/integrations/platform-orders'),
      ]);

      const orders = ordersRes.data;
      const platformOrders = platformOrdersRes.data;

      // Calculate today's sales from completed orders
      const todaySales = orders
        .filter((order: any) => {
          const orderDate = new Date(order.createdAt);
          return orderDate >= today && orderDate < tomorrow && order.status === 'COMPLETED';
        })
        .reduce((sum: number, order: any) => sum + order.totalAmount, 0);

      // Count orders by status
      const pendingOrders = orders.filter((o: any) => o.status === 'PENDING').length;
      const completedOrders = orders.filter((o: any) => o.status === 'COMPLETED').length;

      setStats({
        todaySales,
        pendingOrders,
        completedOrders,
        platformOrders: platformOrders.length,
      });
    } catch (error: any) {
      toast.error('Failed to fetch dashboard stats');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Sales"
          value={stats.todaySales}
          icon="💰"
          color="primary"
        />
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          icon="⏳"
          color="warning"
        />
        <StatCard
          title="Completed Orders"
          value={stats.completedOrders}
          icon="✅"
          color="success"
        />
        <StatCard
          title="Platform Orders"
          value={stats.platformOrders}
          icon="📱"
          color="accent"
        />
      </div>
    </div>
  );
};

export default DashboardPage;

