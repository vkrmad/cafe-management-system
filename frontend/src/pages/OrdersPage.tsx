import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Order, OrderStatus, OrderType, Platform } from '../types';
import { ORDER_STATUSES, ORDER_TYPES, PLATFORMS } from '../utils/constants';
import OrderCard from '../components/common/OrderCard';
import { toast } from 'react-hot-toast';

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<OrderStatus | 'ALL'>('ALL');
  const [filterType, setFilterType] = useState<OrderType | 'ALL'>('ALL');
  const [filterPlatform, setFilterPlatform] = useState<Platform | 'ALL'>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    filterOrders();
  }, [orders, activeTab, filterType, filterPlatform]);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error: any) {
      toast.error('Failed to fetch orders');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filterOrders = () => {
    let filtered = orders;

    if (activeTab !== 'ALL') {
      filtered = filtered.filter((order) => order.status === activeTab);
    }

    if (filterType !== 'ALL') {
      filtered = filtered.filter((order) => order.type === filterType);
    }

    if (filterPlatform !== 'ALL') {
      filtered = filtered.filter((order) => order.platform === filterPlatform);
    }

    setFilteredOrders(filtered);
  };

  const handleStatusUpdate = async (orderId: string, status: string) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status });
      toast.success('Order status updated');
      fetchOrders();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl">Loading orders...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Orders</h1>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Type
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterType('ALL')}
              className={`px-4 py-2 rounded-md font-medium transition ${
                filterType === 'ALL'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Types
            </button>
            {ORDER_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-md font-medium transition ${
                  filterType === type
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {type.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Platform
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterPlatform('ALL')}
              className={`px-4 py-2 rounded-md font-medium transition ${
                filterPlatform === 'ALL'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Platforms
            </button>
            {PLATFORMS.map((platform) => (
              <button
                key={platform}
                onClick={() => setFilterPlatform(platform)}
                className={`px-4 py-2 rounded-md font-medium transition ${
                  filterPlatform === platform
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b">
        <button
          onClick={() => setActiveTab('ALL')}
          className={`px-4 py-2 font-medium transition border-b-2 ${
            activeTab === 'ALL'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          All
        </button>
        {ORDER_STATUSES.map((status) => (
          <button
            key={status}
            onClick={() => setActiveTab(status)}
            className={`px-4 py-2 font-medium transition border-b-2 ${
              activeTab === status
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            onStatusUpdate={handleStatusUpdate}
          />
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No orders found with the selected filters.
        </div>
      )}
    </div>
  );
};

export default OrdersPage;

