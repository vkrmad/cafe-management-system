import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { MenuItem, OrderType } from '../types';
import MenuItemCard from '../components/common/MenuItemCard';
import OrderForm from '../components/forms/OrderForm';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

const CreateOrderPage: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('DINE_IN');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await api.get('/menu');
      setMenuItems(response.data.filter((item: MenuItem) => item.available));
    } catch (error: any) {
      toast.error('Failed to fetch menu items');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find((cartItem) => cartItem.menuItem.id === item.id);
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.menuItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { menuItem: item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(
      cart.map((cartItem) =>
        cartItem.menuItem.id === itemId
          ? { ...cartItem, quantity }
          : cartItem
      )
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter((cartItem) => cartItem.menuItem.id !== itemId));
  };

  const getTotal = () => {
    return cart.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );
  };

  const handleSubmitOrder = async (formData: any) => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    try {
      const orderData = {
        type: orderType,
        items: cart.map((item) => ({
          menuItemId: item.menuItem.id,
          quantity: item.quantity,
        })),
        ...(orderType === 'DINE_IN' && { tableNumber: formData.tableNumber }),
        ...(orderType === 'TAKEAWAY' && {
          customerName: formData.customerName,
          customerPhone: formData.customerPhone,
        }),
        notes: formData.notes || undefined,
      };

      await api.post('/orders', orderData);
      toast.success('Order created successfully!');
      setCart([]);
      setShowForm(false);
      navigate('/orders');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create order');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl">Loading menu...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Create New Order</h1>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Order Type
        </label>
        <div className="flex gap-4">
          <button
            onClick={() => setOrderType('DINE_IN')}
            className={`px-6 py-2 rounded-md font-semibold transition ${
              orderType === 'DINE_IN'
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Dine In
          </button>
          <button
            onClick={() => setOrderType('TAKEAWAY')}
            className={`px-6 py-2 rounded-md font-semibold transition ${
              orderType === 'TAKEAWAY'
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Takeaway
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Menu Items */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Menu Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto">
            {menuItems.map((item) => (
              <div
                key={item.id}
                onClick={() => addToCart(item)}
                className="cursor-pointer"
              >
                <MenuItemCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Cart */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-4 sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Cart</h2>
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Cart is empty</p>
            ) : (
              <>
                <div className="space-y-3 mb-4 max-h-[400px] overflow-y-auto">
                  {cart.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded"
                    >
                      <div className="flex-1">
                        <p className="font-semibold">{item.menuItem.name}</p>
                        <p className="text-sm text-gray-600">
                          ₹{item.menuItem.price.toFixed(2)} each
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                          className="w-8 h-8 bg-danger text-white rounded hover:bg-opacity-90"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                          className="w-8 h-8 bg-success text-white rounded hover:bg-opacity-90"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 mb-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total:</span>
                    <span className="text-primary">₹{getTotal().toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full py-3 bg-primary text-white rounded-md hover:bg-opacity-90 font-semibold"
                >
                  Proceed to Checkout
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Order Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Order Details</h2>
            <OrderForm
              orderType={orderType}
              onSubmit={handleSubmitOrder}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateOrderPage;

