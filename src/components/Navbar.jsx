import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Megaphone, Users, Settings2, ShoppingCart, Image as ImageIcon, PieChart } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} strokeWidth={2} /> },
    { name: 'Campaigns', path: '/campaigns', icon: <Megaphone size={18} strokeWidth={2} /> },
    { name: 'Contacts', path: '/contacts', icon: <Users size={18} strokeWidth={2} /> },
    { name: 'Automation', path: '/automation', icon: <Settings2 size={18} strokeWidth={2} /> },
    { name: 'Ecommerce', path: '/ecommerce', icon: <ShoppingCart size={18} strokeWidth={2} /> },
    { name: 'Library', path: '/library', icon: <ImageIcon size={18} strokeWidth={2} /> },
    { name: 'Reports', path: '/reports', icon: <PieChart size={18} strokeWidth={2} /> },
  ];

  return (
    <div className="w-full bg-[#1a233a] flex items-center shrink-0 shadow-md z-20 h-14 px-8 overflow-x-auto">
      <nav className="flex w-full gap-2 items-center h-full">
        {links.map((link) => {
          const isActive = currentPath === link.path;
          return (
            <Link 
              key={link.name} 
              to={link.path}
              className={`flex items-center gap-2 px-4 h-full relative transition-colors duration-200 ${
                isActive 
                  ? 'bg-[#151c30] text-[#60a5fa]' 
                  : 'text-[#8c98b9] hover:text-white hover:bg-[#151c30]'
              }`}
            >
              {/* Active bottom border indicator */}
              {isActive && (
                <div className="absolute left-0 bottom-0 right-0 h-1 bg-[#60a5fa]"></div>
              )}
              
              <div>{link.icon}</div>
              <span className="text-[13px] font-medium tracking-wide whitespace-nowrap">
                {link.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
