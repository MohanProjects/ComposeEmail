import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, Plus, HelpCircle, Grid, LogOut, Settings, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Topbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Get initials of the logged in user
  const getInitials = () => {
    if (!user || !user.name) return 'MM';
    const parts = user.name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return user.name.substring(0, 2).toUpperCase();
  };

  return (
    <header className="h-16 bg-white flex items-center justify-between px-8 border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center gap-6">
        <div className="w-8 h-8 bg-[#ff7043] rounded-md flex items-center justify-center shadow-sm">
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Promotional Email</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-sm font-medium">
          <button 
            onClick={() => navigate('/create-email-campaign')}
            className="bg-[#ff7043] text-white w-8 h-8 rounded flex items-center justify-center hover:bg-[#e64a19] transition shadow-sm"
          >
            <Plus size={20} />
          </button>
        </div>
        
        <div className="flex items-center gap-5 text-gray-500 border-l border-gray-200 pl-6 relative">
          <button className="hover:text-gray-700 transition"><Search size={20} /></button>
          <button className="hover:text-gray-700 transition relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-[#ff7043] rounded-full border-2 border-white"></span>
          </button>
          <button className="hover:text-gray-700 transition"><HelpCircle size={20} /></button>
          <button className="hover:text-gray-700 transition"><Grid size={20} /></button>
          
          {/* Avatar Dropdown Trigger */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-8 h-8 bg-[#ff7043] hover:bg-[#e64a19] text-white rounded-full flex items-center justify-center font-bold text-sm ml-2 cursor-pointer border border-transparent transition shadow-sm"
            >
              {getInitials()}
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <>
                {/* Click outside overlay */}
                <div 
                  className="fixed inset-0 z-40 cursor-default" 
                  onClick={() => setDropdownOpen(false)}
                />
                
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  {/* User Profile Header */}
                  <div className="px-4 py-2.5 border-b border-gray-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account</p>
                    <p className="text-sm font-bold text-gray-800 truncate mt-0.5">{user?.name || 'Mohan Munigadapa'}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.email || 'mohan@gmail.com'}</p>
                  </div>
                  
                  {/* Action Links */}
                  <div className="py-1">
                    <button
                      onClick={() => { setDropdownOpen(false); navigate('/settings'); }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition"
                    >
                      <Settings size={16} className="text-gray-400" />
                      Settings
                    </button>
                  </div>
                  
                  <div className="border-t border-gray-100 my-1"></div>
                  
                  {/* Logout Button */}
                  <div className="px-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-md flex items-center gap-2.5 transition font-medium"
                    >
                      <LogOut size={16} />
                      Log out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
