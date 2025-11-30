import React, { useState, useEffect } from 'react';
import { transactionsAPI } from '../api';
import { BarChart3, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await transactionsAPI.getAnalytics();
      setAnalytics(data);
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (!analytics) {
    return <div className="text-center py-8 text-gray-500">No data available</div>;
  }

  const categoryBreakdown = analytics.categoryBreakdown || [];
  const totalSpent = analytics.totalSpent || 0;

  const maxAmount = categoryBreakdown.length > 0
    ? Math.max(...categoryBreakdown.map(item => parseFloat(item.total)))
    : 0;

  const colors = {
    'Food': '#EF4444',
    'Transport': '#F97316',
    'Entertainment': '#EAB308',
    'Utilities': '#3B82F6',
    'Health': '#10B981',
    'Other': '#8B5CF6'
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-white">Expense Analytics</h2>
        <p className="text-gray-400 mt-2">30-day spending breakdown and insights</p>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 rounded-2xl shadow-2xl p-8 text-white transform hover:scale-105 transition-all duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-100 text-sm font-semibold uppercase tracking-wide">Total Spent (Last 30 Days)</p>
            <p className="text-5xl font-black mt-3">{formatCurrency(totalSpent)}</p>
          </div>
          <div className="bg-white/20 backdrop-blur p-5 rounded-xl">
            <TrendingUp className="w-10 h-10 text-white" />
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl shadow-2xl p-8">
        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-emerald-500" />
          Spending by Category
        </h3>

        {categoryBreakdown.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No transaction data for the last 30 days</p>
        ) : (
          <div className="space-y-4">
            {categoryBreakdown.map((item, index) => {
              const amount = parseFloat(item.total);
              const percentage = maxAmount > 0 ? (amount / maxAmount) * 100 : 0;
              const category = item.category || 'Other';

              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded"
                        style={{
                          backgroundColor: colors[category] || '#8B5CF6'
                        }}
                      />
                      <span className="font-semibold text-gray-200">{category}</span>
                    </div>
                    <span className="text-lg font-bold text-white">
                      {formatCurrency(amount)}
                    </span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full transition-all duration-500 rounded-full shadow-lg"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: colors[category] || '#8B5CF6'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Statistics */}
      {categoryBreakdown.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl shadow-2xl p-6 text-white transform hover:scale-105 transition-all">
            <p className="text-blue-100 text-sm font-semibold uppercase tracking-wide mb-3">Average Expense</p>
            <p className="text-4xl font-black">
              {formatCurrency(totalSpent / categoryBreakdown.length)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-2xl p-6 text-white transform hover:scale-105 transition-all">
            <p className="text-purple-100 text-sm font-semibold uppercase tracking-wide mb-3">Top Category</p>
            <p className="text-4xl font-black">
              {categoryBreakdown.length > 0 ? categoryBreakdown[0].category : 'N/A'}
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-2xl p-6 text-white transform hover:scale-105 transition-all">
            <p className="text-orange-100 text-sm font-semibold uppercase tracking-wide mb-3">Transaction Count</p>
            <p className="text-4xl font-black">
              {categoryBreakdown.reduce((sum, item) => sum + (item.count || 1), 0)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
