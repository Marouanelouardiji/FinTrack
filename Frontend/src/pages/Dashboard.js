import React, { useState, useEffect } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import Profile from '../components/Profile';
import Transactions from '../components/Transactions';
import Analytics from '../components/Analytics';

export default function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'analytics', label: 'Analytics' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-600 to-emerald-700 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:text-emerald-100 transition-colors"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div>
              <h1 className="text-3xl font-bold text-white">FinTrack Pro</h1>
              <p className="text-emerald-100 text-xs">Smart Financial Management</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all transform hover:scale-105 font-medium"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-56' : 'w-0'} bg-gradient-to-b from-slate-800 to-slate-900 transition-all duration-300 overflow-hidden shadow-2xl`}>
          <nav className="p-6 space-y-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all transform ${
                  activeTab === tab.id
                    ? 'bg-emerald-500 text-white shadow-lg scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'profile' && <Profile />}
            {activeTab === 'transactions' && <Transactions />}
            {activeTab === 'analytics' && <Analytics />}
          </div>
        </main>
      </div>
    </div>
  );
}
