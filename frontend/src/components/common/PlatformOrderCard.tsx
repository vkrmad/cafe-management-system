import React from 'react';
import { Order, Platform } from '../../types';

interface PlatformOrderCardProps {
  order: Order;
  onAccept?: (orderId: string) => void;
  onReject?: (orderId: string) => void;
}

const PlatformOrderCard: React.FC<PlatformOrderCardProps> = ({
  order,
  onAccept,
  onReject,
}) => {
  const platformColors: Record<Platform, string> = {
    SWIGGY: 'bg-orange-600',
    ZOMATO: 'bg-red-600',
    MAGICPIN: 'bg-purple-600',
  };

  const platformColor = order.platform ? platformColors[order.platform] : 'bg-gray-600';

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Platform header */}
      <div className={`${platformColor} text-white px-4 py-2 font-bold`}>
        {order.platform} - {order.orderNumber}
      </div>

      <div className="p-4">
        <div className="mb-3">
          <p className="font-semibold text-gray-800">{order.customerName || 'N/A'}</p>
          {order.customerPhone && (
            <p className="text-sm text-gray-600">{order.customerPhone}</p>
          )}
          {order.deliveryAddress && (
            <p className="text-xs text-gray-500 mt-1">{order.deliveryAddress}</p>
          )}
        </div>

        <div className="mt-3 space-y-1 mb-4">
          {order.orderItems.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.quantity}x {item.menuItem.name}
              </span>
              <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="border-t pt-3 mb-4">
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span className="text-primary">₹{order.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {order.status === 'PENDING' && (
          <div className="flex gap-2">
            {onAccept && (
              <button
                onClick={() => onAccept(order.id)}
                className="flex-1 bg-success text-white py-2 rounded font-semibold hover:bg-opacity-90 transition"
              >
                Accept
              </button>
            )}
            {onReject && (
              <button
                onClick={() => onReject(order.id)}
                className="flex-1 bg-danger text-white py-2 rounded font-semibold hover:bg-opacity-90 transition"
              >
                Reject
              </button>
            )}
          </div>
        )}

        {order.status !== 'PENDING' && (
          <div className="text-center">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                order.status === 'CONFIRMED'
                  ? 'bg-primary text-white'
                  : order.status === 'CANCELLED'
                  ? 'bg-danger text-white'
                  : 'bg-gray-300 text-gray-700'
              }`}
            >
              {order.status}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlatformOrderCard;

