import React from 'react';
import { MenuItem } from '../../types';

interface MenuItemCardProps {
  item: MenuItem;
  onEdit?: (item: MenuItem) => void;
  onDelete?: (id: string) => void;
  onToggle?: (id: string) => void;
  isAdmin?: boolean;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  onEdit,
  onDelete,
  onToggle,
  isAdmin = false,
}) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-xl transition cursor-pointer border-l-4 border-primary overflow-hidden">
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-40 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      )}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
          <span
            className={`px-2 py-1 text-xs rounded-full ${
              item.available
                ? 'bg-success text-white'
                : 'bg-gray-300 text-gray-700'
            }`}
          >
            {item.available ? 'Available' : 'Unavailable'}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {item.description || 'No description'}
        </p>
        <div className="flex justify-between items-center">
          <p className="text-primary text-xl font-bold">₹{item.price.toFixed(2)}</p>
          {isAdmin && (
            <div className="flex space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggle?.(item.id);
                }}
                className={`px-3 py-1 text-xs rounded ${
                  item.available
                    ? 'bg-warning text-gray-800'
                    : 'bg-success text-white'
                } hover:opacity-90`}
              >
                {item.available ? 'Disable' : 'Enable'}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit?.(item);
                }}
                className="px-3 py-1 text-xs bg-primary text-white rounded hover:bg-opacity-90"
              >
                Edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm('Are you sure you want to delete this item?')) {
                    onDelete?.(item.id);
                  }
                }}
                className="px-3 py-1 text-xs bg-danger text-white rounded hover:bg-opacity-90"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;

