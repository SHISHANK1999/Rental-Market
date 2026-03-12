import { useSeller } from '../../context/SellerContext';
import { Package, ShoppingCart, CheckCircle, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const { getDashboardStats } = useSeller();
  const stats = getDashboardStats();

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Orders',
      value: stats.activeOrders,
      icon: ShoppingCart,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Completed Orders',
      value: stats.completedOrders,
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Revenue',
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Seller Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="rounded-xl border border-slate-100 bg-white p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">{stat.value}</p>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}>
                  <Icon className={stat.color} size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-soft">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Quick Actions</h2>
          <div className="space-y-3">
            <a
              href="/seller/products"
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 transition-colors hover:border-brand hover:bg-brand/5"
            >
              <span className="font-medium text-slate-700">Add New Product</span>
              <Package className="text-brand" size={20} />
            </a>
            <a
              href="/seller/orders"
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 transition-colors hover:border-brand hover:bg-brand/5"
            >
              <span className="font-medium text-slate-700">View Orders</span>
              <ShoppingCart className="text-brand" size={20} />
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-soft">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span className="text-slate-600">New order received for LED Wall Panel</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="h-2 w-2 rounded-full bg-blue-500"></div>
              <span className="text-slate-600">Product "Spotlight Setup" updated</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="h-2 w-2 rounded-full bg-purple-500"></div>
              <span className="text-slate-600">Order #ORD-003 completed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

