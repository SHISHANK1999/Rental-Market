import { useSeller } from '../../context/SellerContext';
import { MapPin, Calendar, ChevronDown } from 'lucide-react';

const Orders = () => {
  const { getSellerOrders, updateOrderStatus } = useSeller();
  const orders = getSellerOrders();

  const statusOptions = ['pending', 'confirmed', 'in_use', 'completed'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'in_use':
        return 'bg-orange-100 text-orange-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Orders</h1>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-100 bg-white shadow-soft">
        <table className="w-full">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Order ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Product</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Customer</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Location</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Dates</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <span className="font-medium text-slate-900">{order.id}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-slate-600">{order.productName}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-slate-900">{order.customerName}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-sm text-slate-600">
                    <MapPin size={14} />
                    {order.eventLocation}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-sm text-slate-600">
                    <Calendar size={14} />
                    {order.startDate} - {order.endDate}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="relative">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`appearance-none rounded-full px-3 py-1.5 pr-8 text-xs font-medium cursor-pointer ${getStatusColor(order.status)}`}
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={14}
                      className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                    />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-slate-900">₹{order.totalAmount.toLocaleString()}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-slate-500">No orders found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;

