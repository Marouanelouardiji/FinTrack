import React, { useState, useEffect } from 'react';
import { profileAPI, transactionsAPI } from '../api';
import { DollarSign, TrendingDown, Calendar, AlertCircle, CheckCircle } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    salary: '',
    fixedExpenses: '',
    payday: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProfile();
    loadTransactions();
    // Reload every 5 seconds to see updated balance
    const interval = setInterval(() => {
      loadTransactions();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadProfile = async () => {
    try {
      const data = await profileAPI.get();
      if (data.profile) {
        setProfile(data.profile);
        setFormData({
          salary: data.profile.monthly_salary || '',
          fixedExpenses: data.profile.fixed_expenses || '',
          payday: data.profile.next_payday || ''
        });
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadTransactions = async () => {
    try {
      const data = await transactionsAPI.getAll();
      setTransactions(data.transactions || []);
    } catch (err) {
      console.error('Failed to load transactions:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await profileAPI.update({
        salary: parseFloat(formData.salary),
        fixedExpenses: parseFloat(formData.fixedExpenses),
        payday: formData.payday
      });
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
      await loadProfile();
    } catch (err) {
      setMessage('Failed to update profile: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-300">Loading...</div>;
  }

  const salary = parseFloat(formData.salary) || 0;
  const fixedExpenses = parseFloat(formData.fixedExpenses) || 0;
  const totalTransactions = transactions.reduce((sum, tx) => sum + parseFloat(tx.amount), 0);
  const remainingBudget = salary - fixedExpenses - totalTransactions;
  const healthPercentage = salary > 0 ? Math.max(0, (remainingBudget / salary) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-white">Financial Profile</h2>
        <p className="text-gray-400 mt-2">Manage your salary, expenses, and track your budget</p>
      </div>

      {message && (
        <div className={`p-4 rounded-xl flex items-center gap-3 ${message.includes('success') ? 'bg-green-500/20 text-green-300 border border-green-500/50' : 'bg-red-500/20 text-red-300 border border-red-500/50'}`}>
          {message.includes('success') ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          {message}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 rounded-2xl shadow-2xl p-7 text-white transform hover:scale-105 hover:shadow-3xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-semibold uppercase tracking-wide">Monthly Salary</p>
              <p className="text-5xl font-black mt-3">{formatCurrency(salary)}</p>
            </div>
            <div className="bg-white/20 backdrop-blur p-5 rounded-xl">
              <DollarSign className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-2xl shadow-2xl p-7 text-white transform hover:scale-105 hover:shadow-3xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-semibold uppercase tracking-wide">Total Spent</p>
              <p className="text-5xl font-black mt-3">{formatCurrency(totalTransactions)}</p>
              <p className="text-xs text-orange-100 mt-3 font-medium">Fixed: {formatCurrency(fixedExpenses)}</p>
            </div>
            <div className="bg-white/20 backdrop-blur p-5 rounded-xl">
              <TrendingDown className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>

        <div className={`rounded-2xl shadow-2xl p-7 text-white transform hover:scale-105 hover:shadow-3xl transition-all duration-300 ${
          remainingBudget >= 0
            ? 'bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-600'
            : 'bg-gradient-to-br from-red-500 via-red-600 to-pink-600'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide opacity-90">Remaining Budget</p>
              <p className="text-5xl font-black mt-3">{formatCurrency(remainingBudget)}</p>
              <div className="flex items-center gap-2 mt-3">
                {remainingBudget >= 0 ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <p className="text-xs font-medium">Healthy ({healthPercentage.toFixed(0)}%)</p>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4" />
                    <p className="text-xs font-medium">Over budget</p>
                  </>
                )}
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur p-5 rounded-xl">
              <DollarSign className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl shadow-2xl p-8">
        <h3 className="text-2xl font-bold text-white mb-8">Update Your Profile</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3">Monthly Salary</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-4 w-5 h-5 text-emerald-400" />
                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  step="0.01"
                  className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3">Fixed Expenses</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-4 w-5 h-5 text-orange-400" />
                <input
                  type="number"
                  name="fixedExpenses"
                  value={formData.fixedExpenses}
                  onChange={handleChange}
                  step="0.01"
                  className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none transition-all"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3">Next Payday</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-4 w-5 h-5 text-blue-400" />
              <input
                type="date"
                name="payday"
                value={formData.payday}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition-all transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg mt-8"
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}
