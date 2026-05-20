import React from 'react';
import { Folder } from 'lucide-react';

export default function Library() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Library</h1>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center">
        <Folder className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-lg font-bold text-gray-800 mb-2">Your library is empty</h3>
        <p className="text-gray-500">Upload images, templates, and files here.</p>
      </div>
    </div>
  );
}
