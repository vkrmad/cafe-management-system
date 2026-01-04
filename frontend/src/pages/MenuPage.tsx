import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { MenuItem, Category } from '../types';
import { CATEGORIES } from '../utils/constants';
import MenuItemCard from '../components/common/MenuItemCard';
import MenuItemForm from '../components/forms/MenuItemForm';
import { toast } from 'react-hot-toast';

const MenuPage: React.FC = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'ALL') {
      setFilteredItems(items);
    } else {
      setFilteredItems(items.filter((item) => item.category === selectedCategory));
    }
  }, [selectedCategory, items]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await api.get('/menu');
      setItems(response.data);
    } catch (error: any) {
      toast.error('Failed to fetch menu items');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/menu/${id}`);
      toast.success('Menu item deleted successfully');
      fetchItems();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to delete item');
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await api.patch(`/menu/${id}/toggle`);
      toast.success('Availability updated');
      fetchItems();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to update availability');
    }
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editingItem) {
        await api.put(`/menu/${editingItem.id}`, data);
        toast.success('Menu item updated successfully');
      } else {
        await api.post('/menu', data);
        toast.success('Menu item created successfully');
      }
      setShowForm(false);
      setEditingItem(null);
      fetchItems();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to save item');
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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Menu Management</h1>
        {user?.role === 'ADMIN' && (
          <button
            onClick={handleCreate}
            className="px-6 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 font-semibold"
          >
            + Add Item
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-4 py-2 rounded-md font-medium transition ${
            selectedCategory === 'ALL'
              ? 'bg-primary text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-md font-medium transition ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onEdit={user?.role === 'ADMIN' ? handleEdit : undefined}
            onDelete={user?.role === 'ADMIN' ? handleDelete : undefined}
            onToggle={user?.role === 'ADMIN' ? handleToggle : undefined}
            isAdmin={user?.role === 'ADMIN'}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No menu items found in this category.
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              {editingItem ? 'Edit Menu Item' : 'Create Menu Item'}
            </h2>
            <MenuItemForm
              item={editingItem}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingItem(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuPage;

