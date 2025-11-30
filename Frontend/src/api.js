const API_URL = 'http://localhost:5001/api';

let token = null;

export const setAuthToken = (newToken) => {
  token = newToken;
  if (token) {
    localStorage.setItem('fintrack_token', token);
  } else {
    localStorage.removeItem('fintrack_token');
  }
};

// Load token on startup
token = localStorage.getItem('fintrack_token');

const api = async (endpoint, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const authAPI = {
  register: async (data) => {
    const result = await api('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (result.token) {
      setAuthToken(result.token);
    }
    return result;
  },
  
  login: async (data) => {
    const result = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (result.token) {
      setAuthToken(result.token);
    }
    return result;
  }
};

export const profileAPI = {
  get: () => api('/profile'),
  
  update: (data) => api('/profile', {
    method: 'POST',
    body: JSON.stringify({
      monthly_salary: data.salary,
      fixed_expenses: data.fixedExpenses,
      next_payday: data.payday
    })
  })
};

export const transactionsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api(`/transactions${query ? `?${query}` : ''}`);
  },
  
  create: (data) => api('/transactions', {
    method: 'POST',
    body: JSON.stringify({
      amount: data.amount,
      category: data.category,
      item: data.item,
      description: data.description,
      transaction_date: data.date
    })
  }),
  
  delete: (id) => api(`/transactions/${id}`, {
    method: 'DELETE'
  }),
  
  getAnalytics: () => api('/transactions/analytics')
};