import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: 'primary' | 'secondary' | 'accent' | 'warning' | 'success' | 'danger';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
  const colorClasses = {
    primary: 'border-primary bg-gradient-to-br from-orange-50 to-orange-100',
    secondary: 'border-secondary bg-gradient-to-br from-green-50 to-green-100',
    accent: 'border-accent bg-gradient-to-br from-pink-50 to-pink-100',
    warning: 'border-warning bg-gradient-to-br from-yellow-50 to-yellow-100',
    success: 'border-success bg-gradient-to-br from-emerald-50 to-emerald-100',
    danger: 'border-danger bg-gradient-to-br from-red-50 to-red-100',
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 border-l-4 ${colorClasses[color]} transition transform hover:scale-105`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <p className={`text-3xl font-bold text-${color === 'primary' ? 'primary' : color === 'secondary' ? 'secondary' : color === 'accent' ? 'accent' : color === 'warning' ? 'warning' : color === 'success' ? 'success' : 'danger'}`}>
            {typeof value === 'number' ? `₹${value.toLocaleString()}` : value}
          </p>
        </div>
        <div className="text-5xl opacity-50">{icon}</div>
      </div>
    </div>
  );
};

export default StatCard;

