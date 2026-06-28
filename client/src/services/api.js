import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true,
});

// Attach token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiry
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const verifyEmail = (token) => API.get(`/auth/verify-email/${token}`);
export const forgotPassword = (data) => API.post('/auth/forgot-password', data);
export const resetPassword = (token, data) => API.put(`/auth/reset-password/${token}`, data);
export const getMe = () => API.get('/auth/me');

// Profile
export const getMyProfile = () => API.get('/profile/me');
export const updateProfile = (data) => API.put('/profile/update', data);
export const uploadAvatar = (data) => API.post('/profile/avatar', data);
export const getFreelancers = (params) => API.get('/profile/freelancers', { params });
export const getUserProfile = (id) => API.get(`/profile/${id}`);

// Gigs
export const getGigs = (params) => API.get('/gigs', { params });
export const getGig = (id) => API.get(`/gigs/${id}`);
export const createGig = (data) => API.post('/gigs', data);
export const updateGig = (id, data) => API.put(`/gigs/${id}`, data);
export const deleteGig = (id) => API.delete(`/gigs/${id}`);
export const getMyGigs = () => API.get('/gigs/my-gigs');

// Proposals
export const submitProposal = (gigId, data) => API.post(`/proposals/${gigId}`, data);
export const getGigProposals = (gigId) => API.get(`/proposals/gig/${gigId}`);
export const getMyProposals = () => API.get('/proposals/my-proposals');
export const acceptProposal = (id) => API.put(`/proposals/${id}/accept`);
export const rejectProposal = (id) => API.put(`/proposals/${id}/reject`);
export const withdrawProposal = (id) => API.put(`/proposals/${id}/withdraw`);

// Search
export const search = (params) => API.get('/search', { params });
export const getTrendingSkills = () => API.get('/search/trending-skills');
export const getCategories = () => API.get('/search/categories');

// Chat
export const getConversations = () => API.get('/chat/conversations');
export const getMessages = (conversationId) => API.get(`/chat/${conversationId}/messages`);
export const sendMessage = (conversationId, data) => API.post(`/chat/${conversationId}/messages`, data);
export const getOrCreateConversation = (data) => API.post('/chat/conversation', data);

// Reviews
export const createReview = (gigId, data) => API.post(`/reviews/${gigId}`, data);
export const getUserReviews = (userId) => API.get(`/reviews/user/${userId}`);

// Notifications
export const getNotifications = () => API.get('/notifications');
export const markAsRead = (id) => API.put(`/notifications/${id}/read`);
export const markAllAsRead = () => API.put('/notifications/read-all');

export default API;