import React from 'react';
import { Order } from '../../types';
import { ORDER_STATUSES } from '../../utils/constants';

interface OrderCardProps {
  order: Order;
  onStatusUpdate?: (orderId: string, status: string) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onStatusUpdate }) => {
  const statusColors: Record<string, string> = {
    PENDING: 'bg-warning text-gray-800',
    CONFIRMED: 'bg-primary text-white',
    PREPARING: 'bg-accent text-white',
    READY: 'bg-secondary text-gray-800',
    COMPLETED: 'bg-success text-white',
    CANCELLED: 'bg-danger text-white',
  };

  const typeColors: Record<string, string> = {
    DINE_IN: 'bg-primary text-white',
    TAKEAWAY: 'bg-secondary text-gray-800',
    ONLINE: 'bg-accent text-white',
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 border-l-4 border-warning">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{order.orderNumber}</h3>
          <div className="flex gap-2 mt-2">
            <span className={`inline-block px-3 py-1 ${typeColors[order.type]} text-xs rounded-full font-semibold`}>
              {order.type.replace('_', ' ')}
            </span>
            {order.platform && (
              <span className="inline-block px-3 py-1 bg-accent text-white text-xs rounded-full font-semibold">
                {order.platform}
              </span>
            )}
          </div>
        </div>
        <span className={`px-3 py-1 ${statusColors[order.status]} text-sm font-semibold rounded`}>
          {order.status}
        </span>
      </div>

      {order.tableNumber && (
        <p className="text-sm text-gray-600 mb-2">Table: {order.tableNumber}</p>
      )}

      {order.customerName && (
        <p className="text-sm text-gray-600 mb-2">Customer: {order.customerName}</p>
      )}

      <div className="space-y-2 mb-3">
        {order.orderItems.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span>
              {item.quantity}x {item.menuItem.name}
            </span>
            <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="border-t pt-3 mt-3 flex justify-between items-center">
        <span className="text-xl font-bold text-primary">
          Total: ₹{order.totalAmount.toFixed(2)}
        </span>
        {onStatusUpdate && order.status !== 'COMPLETED' && order.status !== 'CANCELLED' && (
          <select
            value={order.status}
            onChange={(e) => onStatusUpdate(order.id, e.target.value)}
            className="px-4 py-2 bg-success text-white rounded hover:bg-opacity-90 font-semibold cursor-pointer"
          >
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};

export default OrderCard;

