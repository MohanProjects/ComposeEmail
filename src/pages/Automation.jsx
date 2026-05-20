import React from 'react';
import { Settings2 } from 'lucide-react';

export default function Automation() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Automation</h1>
        <button className="bg-accent text-white px-5 py-2.5 rounded-lg font-medium hover:bg-orange-600 transition shadow-sm">
          Create Workflow
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {['Welcome Series', 'Abandoned Cart', 'Re-engagement'].map((template) => (
          <div key={template} className="bg-white p-6 rounded-xl border border-gray-200 hover:border-accent hover:shadow-md transition cursor-pointer">
            <h3 className="font-bold text-gray-800 mb-2">{template}</h3>
            <p className="text-sm text-gray-500 mb-4">Start with our pre-built template to get up and running quickly.</p>
            <span className="text-accent text-sm font-semibold">Use Template &rarr;</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center">
        <Settings2 className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-lg font-bold text-gray-800 mb-2">No active workflows</h3>
        <p className="text-gray-500 max-w-sm mb-6">Create automated emails based on user behavior or specific dates.</p>
      </div>
    </div>
  );
}
