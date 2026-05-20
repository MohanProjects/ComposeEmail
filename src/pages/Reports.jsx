import React from 'react';
import { PieChart } from 'lucide-react';

export default function Reports() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {['Total Sent', 'Avg Open Rate', 'Avg Click Rate'].map((stat) => (
          <div key={stat} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium mb-1">{stat}</h3>
            <p className="text-2xl font-bold text-gray-800">0</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center">
        <PieChart className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-lg font-bold text-gray-800 mb-2">No data to display</h3>
        <p className="text-gray-500">Send a campaign to see your analytics here.</p>
      </div>
    </div>
  );
}
