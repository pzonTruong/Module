import axiosClient from './axiosClient';

export const authApi = {
  register: (data) => axiosClient.post('/auth/register', data),
  login: (data) => axiosClient.post('/auth/login', data),
  forgotPassword: (data) => axiosClient.post('/auth/forgot-password', data),
  resetPassword: (token, data) => axiosClient.post(`/auth/reset-password/${token}`, data),
  getMe: () => axiosClient.get('/auth/me'),
};

export const userApi = {
  getProfile: () => axiosClient.get('/users/profile'),
  updateProfile: (data) => axiosClient.put('/users/profile', data),
  changePassword: (data) => axiosClient.put('/users/change-password', data),
  requestDeletion: (data) => axiosClient.post('/users/request-deletion', data),
  registerProvider: (data) => axiosClient.post('/users/register-provider', data),
};

export const courseApi = {
  getCourses: (params) => axiosClient.get('/courses', { params }),
  getCourse: (id) => axiosClient.get(`/courses/${id}`),
  getCategories: () => axiosClient.get('/courses/categories'),
  enrollCourse: (id, data) => axiosClient.post(`/courses/${id}/enroll`, data),
  getEnrolledCourses: () => axiosClient.get('/courses/enrolled'),
  getProviderCourses: () => axiosClient.get('/courses/provider/my-courses'),
  createCourse: (data) => axiosClient.post('/courses', data),
  updateCourse: (id, data) => axiosClient.put(`/courses/${id}`, data),
  deleteCourse: (id) => axiosClient.delete(`/courses/${id}`),
};

export const lessonApi = {
  getLessons: (courseId) => axiosClient.get(`/courses/${courseId}/lessons`),
  getLesson: (courseId, lessonId) => axiosClient.get(`/courses/${courseId}/lessons/${lessonId}`),
  createLesson: (courseId, data) => axiosClient.post(`/courses/${courseId}/lessons`, data),
  updateLesson: (courseId, lessonId, data) => axiosClient.put(`/courses/${courseId}/lessons/${lessonId}`, data),
  deleteLesson: (courseId, lessonId) => axiosClient.delete(`/courses/${courseId}/lessons/${lessonId}`),
};

export const reviewApi = {
  getReviews: (courseId) => axiosClient.get(`/courses/${courseId}/reviews`),
  createReview: (courseId, data) => axiosClient.post(`/courses/${courseId}/reviews`, data),
};

export const discountApi = {
  getDiscounts: () => axiosClient.get('/discounts'),
  createDiscount: (data) => axiosClient.post('/discounts', data),
  updateDiscount: (id, data) => axiosClient.put(`/discounts/${id}`, data),
  deleteDiscount: (id) => axiosClient.delete(`/discounts/${id}`),
  verifyDiscount: (data) => axiosClient.post('/discounts/verify', data),
};

export const promotionApi = {
  getPromotions: () => axiosClient.get('/promotions'),
  createPromotion: (data) => axiosClient.post('/promotions', data),
  updatePromotion: (id, data) => axiosClient.put(`/promotions/${id}`, data),
  deletePromotion: (id) => axiosClient.delete(`/promotions/${id}`),
};

export const giftApi = {
  getGifts: () => axiosClient.get('/gifts'),
  createGift: (data) => axiosClient.post('/gifts', data),
  updateGift: (id, data) => axiosClient.put(`/gifts/${id}`, data),
  deleteGift: (id) => axiosClient.delete(`/gifts/${id}`),
};

export const notificationApi = {
  getNotifications: () => axiosClient.get('/notifications'),
  markAsRead: (id) => axiosClient.put(`/notifications/${id}/read`),
  markAllAsRead: () => axiosClient.put('/notifications/read-all'),
};

export const reportApi = {
  getProviderRevenue: () => axiosClient.get('/reports/provider/revenue'),
  getProviderRevenueDetail: (courseId) => axiosClient.get(`/reports/provider/revenue/${courseId}`),
  getAdminOverview: () => axiosClient.get('/reports/admin/overview'),
  getAdminFinancial: () => axiosClient.get('/reports/admin/financial'),
};

export const adminApi = {
  getProviders: () => axiosClient.get('/admin/providers'),
  getPendingProviders: () => axiosClient.get('/admin/providers/pending'),
  approveProvider: (id, data) => axiosClient.put(`/admin/providers/${id}/approve`, data),
  rejectProvider: (id, data) => axiosClient.put(`/admin/providers/${id}/reject`, data),
  disableProvider: (id) => axiosClient.put(`/admin/providers/${id}/disable`),
  getProviderReviews: (id) => axiosClient.get(`/admin/providers/${id}/reviews`),
  getCourses: (params) => axiosClient.get('/admin/courses', { params }),
  getPendingCourses: () => axiosClient.get('/admin/courses/pending'),
  approveCourse: (id) => axiosClient.put(`/admin/courses/${id}/approve`),
  rejectCourse: (id, data) => axiosClient.put(`/admin/courses/${id}/reject`, data),
  disableCourse: (id) => axiosClient.put(`/admin/courses/${id}/disable`),
  getCourseContent: (id) => axiosClient.get(`/admin/courses/${id}/content`),
  getCustomers: () => axiosClient.get('/admin/customers'),
  disableCustomer: (id) => axiosClient.put(`/admin/customers/${id}/disable`),
  getPayments: () => axiosClient.get('/admin/payments'),
  sendNotification: (data) => axiosClient.post('/admin/notifications', data),
  getAccessRoles: () => axiosClient.get('/admin/access-roles'),
  updateAccessRole: (userId, data) => axiosClient.put(`/admin/access-roles/${userId}`, data),
};
