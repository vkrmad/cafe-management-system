import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Order, Platform } from '../types';
import { PLATFORMS } from '../utils/constants';
import PlatformOrderCard from '../components/common/PlatformOrderCard';
import { toast } from 'react-hot-toast';

const IntegrationsPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'ALL'>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlatformOrders();
    const interval = setInterval(fetchPlatformOrders, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedPlatform === 'ALL') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter((order) => order.platform === selectedPlatform));
    }
  }, [selectedPlatform, orders]);

  const fetchPlatformOrders = async () => {
    try {
      const response = await api.get('/integrations/platform-orders');
      setOrders(response.data);
    } catch (error: any) {
      toast.error('Failed to fetch platform orders');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (orderId: string) => {
    try {
      await api.patch(`/integrations/platform-orders/${orderId}/accept`);
      toast.success('Order accepted successfully');
      fetchPlatformOrders();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to accept order');
    }
  };

  const handleReject = async (orderId: string) => {
    try {
      await api.patch(`/integrations/platform-orders/${orderId}/reject`);
      toast.success('Order rejected');
      fetchPlatformOrders();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to reject order');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl">Loading platform orders...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Platform Orders</h1>

      {/* Platform Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Filter by Platform
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedPlatform('ALL')}
            className={`px-4 py-2 rounded-md font-medium transition ${
              selectedPlatform === 'ALL'
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Platforms
          </button>
          {PLATFORMS.map((platform) => (
            <button
              key={platform}
              onClick={() => setSelectedPlatform(platform)}
              className={`px-4 py-2 rounded-md font-medium transition ${
                selectedPlatform === platform
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrders.map((order) => (
          <PlatformOrderCard
            key={order.id}
            order={order}
            onAccept={handleAccept}
            onReject={handleReject}
          />
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No platform orders found.
        </div>
      )}
    </div>
  );
};

export default IntegrationsPage;

