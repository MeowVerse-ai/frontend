import api from './api';

export const authService = {
  register: async (email, username, password, referralCode, legalConsent) => {
    const response = await api.post('/auth/register', {
      email,
      username,
      password,
      referralCode,
      legalConsent,
    });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  googleOAuth: async (accessToken, referralCode) => {
    const response = await api.post('/auth/oauth/google', {
      accessToken,
      referralCode,
    });
    return response.data;
  },
  googleOAuthCheck: async (accessToken) => {
    const response = await api.post('/auth/oauth/google/check', {
      accessToken,
    });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('accessToken');
  },
};
