import React from 'react';
import { Users, Upload } from 'lucide-react';

export default function Contacts() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Contacts</h1>
        <button className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition shadow-sm flex items-center gap-2">
          <Upload size={18} /> Import Contacts
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {['Total Contacts', 'Active', 'Unsubscribed', 'Bounced'].map((stat) => (
          <div key={stat} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium mb-1">{stat}</h3>
            <p className="text-2xl font-bold text-gray-800">0</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center">
        <Users className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-lg font-bold text-gray-800 mb-2">Your contact list is empty</h3>
        <p className="text-gray-500 max-w-sm mb-6">Start building your audience by importing contacts from a CSV file or integrating with other apps.</p>
        <button className="bg-accent text-white px-5 py-2.5 rounded-lg font-medium hover:bg-orange-600 transition shadow-sm">
          Add Contacts
        </button>
      </div>
    </div>
  );
}
