import API from './api';

export const authService = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  getMe: () => API.get('/auth/me'),
};

export const userService = {
  getProfile: () => API.get('/users/profile'),
  updateProfile: (data) => API.put('/users/profile', data),
  changePassword: (data) => API.put('/users/change-password', data),
  getNotifications: () => API.get('/users/notifications'),
};

export const dashboardService = {
  getAll: () => API.get('/dashboards'),
  create: (data) => API.post('/dashboards', data),
  getById: (id) => API.get(`/dashboards/${id}`),
  update: (id, data) => API.put(`/dashboards/${id}`, data),
  delete: (id) => API.delete(`/dashboards/${id}`),
  share: (id, data) => API.post(`/dashboards/${id}/share`, data),
  getWidgets: (id) => API.get(`/dashboards/${id}/widgets`),
  addWidget: (id, data) => API.post(`/dashboards/${id}/widgets`, data),
};

export const widgetService = {
  update: (id, data) => API.put(`/widgets/${id}`, data),
  delete: (id) => API.delete(`/widgets/${id}`),
};

export const featureService = {
  getReports: () => API.get('/reports'),
  createReport: (data) => API.post('/reports', data),
  deleteReport: (id) => API.delete(`/reports/${id}`),
  getIntegrations: () => API.get('/integrations'),
  createIntegration: (data) => API.post('/integrations', data),
  deleteIntegration: (id) => API.delete(`/integrations/${id}`),
  getTickets: () => API.get('/support'),
  createTicket: (data) => API.post('/support', data),
  getActivity: () => API.get('/activity'),
};

export const adminService = {
  getStats: () => API.get('/admin/stats'),
  getUsers: (params) => API.get('/admin/users', { params }),
  createUser: (data) => API.post('/admin/users', data),
  updateUser: (id, data) => API.put(`/admin/users/${id}`, data),
  deleteUser: (id) => API.delete(`/admin/users/${id}`),
  getLogs: (params) => API.get('/admin/logs', { params }),
  getNotifications: () => API.get('/admin/notifications'),
  createNotification: (data) => API.post('/admin/notifications', data),
  getTickets: () => API.get('/admin/tickets'),
  updateTicket: (id, data) => API.put(`/admin/tickets/${id}`, data),
  getIntegrations: () => API.get('/admin/integrations'),
  getDashboards: () => API.get('/admin/dashboards'),
  getReports: () => API.get('/admin/reports'),
};
