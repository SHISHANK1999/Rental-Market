// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import {
//   LayoutDashboard,
//   Package,
//   ShoppingCart,
//   LogOut,
//   Menu,
//   X,
//   Home
// } from 'lucide-react';
// import { useState } from 'react';
// import { useCart } from '../context/CartContext';
// import Footer from './Footer';

// const SellerLayout = ({ children }) => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { logout, user, isSeller } = useAuth();
//   const { getCartCount } = useCart();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const cartCount = getCartCount();

//   const menuItems = [
//     { path: '/seller/dashboard', label: 'Dashboard', icon: LayoutDashboard },
//     { path: '/seller/products', label: 'Products', icon: Package },
//     { path: '/seller/orders', label: 'Orders', icon: ShoppingCart },
//   ];

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   const isActive = (path) => location.pathname === path;

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header - Fixed at top */}
      

//       {/* Main Content Container - Flex row */}
//       <div className="flex flex-1">
//         {/* Sidebar - Desktop: static, Mobile: slide-in */}
//         <aside className="w-64 bg-white border-r border-slate-200 flex-shrink-0 hidden lg:block">
//           <div className="flex flex-col h-full">
//             {/* User Info */}
//             <div className="p-4 border-b border-slate-100">
//               <p className="text-sm text-slate-500">Welcome back,</p>
//               <p className="font-semibold text-slate-900">{user?.name}</p>
//               <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
//             </div>

//             {/* Navigation */}
//             <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
//               {menuItems.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(item.path)
//                       ? 'bg-brand text-white'
//                       : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
//                       }`}
//                   >
//                     <Icon size={20} />
//                     {item.label}
//                   </Link>
//                 );
//               })}
//             </nav>
//           </div>
//         </aside>

//         {/* Mobile Sidebar Overlay */}
//         {sidebarOpen && (
//           <div
//             className="fixed inset-0 bg-black/50 z-30 lg:hidden"
//             onClick={() => setSidebarOpen(false)}
//           />
//         )}

//         {/* Mobile Sidebar */}
//         <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-slate-200 z-40 transform transition-transform duration-300 ease-in-out lg:hidden ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
//           <div className="flex flex-col h-full">
//             {/* User Info */}
//             <div className="p-4 border-b border-slate-100">
//               <p className="text-sm text-slate-500">Welcome back,</p>
//               <p className="font-semibold text-slate-900">{user?.name}</p>
//               <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
//             </div>

//             {/* Navigation */}
//             <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
//               {menuItems.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     onClick={() => setSidebarOpen(false)}
//                     className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(item.path)
//                       ? 'bg-brand text-white'
//                       : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
//                       }`}
//                   >
//                     <Icon size={20} />
//                     {item.label}
//                   </Link>
//                 );
//               })}
//             </nav>
//           </div>
//         </aside>

//         {/* Main Content Area */}
//         <main className="flex-1 overflow-auto p-6 bg-slate-50">
//           {children}
//         </main>
//       </div>

     
//     </div>
//   );
// };

// export default SellerLayout;

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  LogOut,
  Menu,
  X,
  Home
} from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Footer from './Footer';

const SellerLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user, isSeller } = useAuth();
  const { getCartCount } = useCart();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const cartCount = getCartCount();

  const menuItems = [
    { path: '/seller/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/seller/products', label: 'Products', icon: Package },
    { path: '/seller/orders', label: 'Orders', icon: ShoppingCart },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">

      {/* MAIN SECTION */}
      <div className="flex flex-1">

        {/* DESKTOP SIDEBAR */}
        <aside className="hidden lg:flex lg:w-64 bg-white border-r border-slate-200 flex-col">
          
          {/* User Info */}
          <div className="p-4 border-b">
            <p className="text-sm text-slate-500">Welcome back,</p>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
          </div>

          {/* Menu */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition
                  ${isActive(item.path)
                      ? 'bg-brand text-white'
                      : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MOBILE SIDEBAR */}
        <aside
          className={`fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-slate-200 z-50 transform transition-transform duration-300 lg:hidden
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex flex-col h-full">

            <div className="p-4 border-b">
              <p className="text-sm text-slate-500">Welcome back,</p>
              <p className="font-semibold">{user?.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition
                    ${isActive(item.path)
                        ? 'bg-brand text-white'
                        : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-6">
          {children}
        </main>

      </div>


    </div>
  );
};

export default SellerLayout;