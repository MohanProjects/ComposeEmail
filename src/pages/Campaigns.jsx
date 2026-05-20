import React from 'react';
import { Megaphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Campaigns() {
  const navigate = useNavigate();
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Campaigns</h1>
        <button
          onClick={() => navigate('/create-email-campaign')}
          className="bg-accent text-white px-5 py-2.5 rounded-lg font-medium hover:bg-orange-600 transition shadow-sm"
        >
          Create Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {['Total Sent', 'Open Rate', 'Click Rate', 'Bounced'].map((stat) => (
          <div key={stat} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium mb-1">{stat}</h3>
            <p className="text-2xl font-bold text-gray-800">
              {stat.includes('Rate') ? '0%' : '0'}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center">
        <Megaphone className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-lg font-bold text-gray-800 mb-2">No campaigns yet</h3>
        <p className="text-gray-500 max-w-sm mb-6">You haven't created any campaigns. Click the button above to get started.</p>
      </div>
    </div>
  );
}
