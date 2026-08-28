import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Layouts
import MainLayout from './components/Layout/MainLayout';
import AdminLayout from './components/Layout/AdminLayout';
import ProviderLayout from './components/Layout/ProviderLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import ForgotPasswordPage from './pages/public/ForgotPasswordPage';
import AllCoursesPage from './pages/public/AllCoursesPage';
import CourseDetailPage from './pages/public/CourseDetailPage';

// Customer Pages
import ProfilePage from './pages/customer/ProfilePage';
import RegisteredCoursesPage from './pages/customer/RegisteredCoursesPage';
import LessonPage from './pages/customer/LessonPage';
import CourseRegistrationPage from './pages/customer/CourseRegistrationPage';
import CourseReviewPage from './pages/customer/CourseReviewPage';
import NotificationsPage from './pages/customer/NotificationsPage';
import ProviderRegistrationPage from './pages/customer/ProviderRegistrationPage';
import AccountDeletionPage from './pages/customer/AccountDeletionPage';
import GameshowPage from './pages/customer/GameshowPage';

// Provider Pages
import CourseManagementPage from './pages/provider/CourseManagementPage';
import CourseFormPage from './pages/provider/CourseFormPage';
import LessonManagementPage from './pages/provider/LessonManagementPage';
import LessonFormPage from './pages/provider/LessonFormPage';
import DiscountManagementPage from './pages/provider/DiscountManagementPage';
import PromotionManagementPage from './pages/provider/PromotionManagementPage';
import GiftManagementPage from './pages/provider/GiftManagementPage';
import RevenueReportPage from './pages/provider/RevenueReportPage';
import RevenueDetailPage from './pages/provider/RevenueDetailPage';

// Admin Pages
import DashboardPage from './pages/admin/DashboardPage';
import ProviderManagementPage from './pages/admin/ProviderManagementPage';
import ProviderApprovalPage from './pages/admin/ProviderApprovalPage';
import ProviderReviewsPage from './pages/admin/ProviderReviewsPage';
import AdminCourseManagementPage from './pages/admin/AdminCourseManagementPage';
import CourseApprovalPage from './pages/admin/CourseApprovalPage';
import CourseContentManagementPage from './pages/admin/CourseContentManagementPage';
import CustomerManagementPage from './pages/admin/CustomerManagementPage';
import PaymentManagementPage from './pages/admin/PaymentManagementPage';
import OverviewReportPage from './pages/admin/OverviewReportPage';
import NotificationManagementPage from './pages/admin/NotificationManagementPage';
import FinancialManagementPage from './pages/admin/FinancialManagementPage';
import SupportManagementPage from './pages/admin/SupportManagementPage';
import ContentManagementPage from './pages/admin/ContentManagementPage';
import AccessManagementPage from './pages/admin/AccessManagementPage';

function App() {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#667eea',
          borderRadius: 8,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial',
        },
      }}
    >
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Layout */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="forgot-password" element={<ForgotPasswordPage />} />
              <Route path="courses" element={<AllCoursesPage />} />
              <Route path="courses/:id" element={<CourseDetailPage />} />

              {/* Customer Protected Routes */}
              <Route path="profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="my-courses" element={<ProtectedRoute><RegisteredCoursesPage /></ProtectedRoute>} />
              <Route path="my-courses/:id/review" element={<ProtectedRoute><CourseReviewPage /></ProtectedRoute>} />
              <Route path="courses/:id/enroll" element={<ProtectedRoute><CourseRegistrationPage /></ProtectedRoute>} />
              <Route path="notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
              <Route path="register-provider" element={<ProtectedRoute><ProviderRegistrationPage /></ProtectedRoute>} />
              <Route path="delete-account" element={<ProtectedRoute><AccountDeletionPage /></ProtectedRoute>} />
              <Route path="gameshow" element={<ProtectedRoute><GameshowPage /></ProtectedRoute>} />
            </Route>

            {/* Standalone Lesson Page Layout */}
            <Route path="my-courses/:id/lessons" element={<ProtectedRoute><LessonPage /></ProtectedRoute>} />

            {/* Provider Protected Routes */}
            <Route path="/provider" element={<ProtectedRoute roles={['provider', 'admin']}><ProviderLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/provider/courses" replace />} />
              <Route path="courses" element={<CourseManagementPage />} />
              <Route path="courses/new" element={<CourseFormPage />} />
              <Route path="courses/:id/edit" element={<CourseFormPage />} />
              <Route path="courses/:id/lessons" element={<LessonManagementPage />} />
              <Route path="courses/:id/lessons/new" element={<LessonFormPage />} />
              <Route path="courses/:id/lessons/:lid" element={<LessonFormPage />} />
              <Route path="discounts" element={<DiscountManagementPage />} />
              <Route path="promotions" element={<PromotionManagementPage />} />
              <Route path="gifts" element={<GiftManagementPage />} />
              <Route path="revenue" element={<RevenueReportPage />} />
              <Route path="revenue/:courseId" element={<RevenueDetailPage />} />
            </Route>

            {/* Admin Protected Routes */}
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="providers" element={<ProviderManagementPage />} />
              <Route path="providers/pending" element={<ProviderApprovalPage />} />
              <Route path="providers/:id/reviews" element={<ProviderReviewsPage />} />
              <Route path="courses" element={<AdminCourseManagementPage />} />
              <Route path="courses/pending" element={<CourseApprovalPage />} />
              <Route path="courses/:id/content" element={<CourseContentManagementPage />} />
              <Route path="customers" element={<CustomerManagementPage />} />
              <Route path="payments" element={<PaymentManagementPage />} />
              <Route path="reports" element={<OverviewReportPage />} />
              <Route path="financial" element={<FinancialManagementPage />} />
              <Route path="notifications" element={<NotificationManagementPage />} />
              <Route path="support" element={<SupportManagementPage />} />
              <Route path="content" element={<ContentManagementPage />} />
              <Route path="access" element={<AccessManagementPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
