import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "@/features/landing/pages/LandingPage";
import PublicLayout from "@/shared/layouts/PublicLayout";
import LoginPage from "@/features/auth/pages/LoginPage";
import ForgotPasswordPage from "@/features/auth/pages/ForgotPasswordPage";
import VerifyOtpPage from "@/features/auth/pages/VerifyOtpPage";
import ResetPasswordPage from "@/features/auth/pages/ResetPasswordPage";
import AdminDashboard from "@/features/admin/pages/AdminDashboard";
import TeacherDashboard from "@/features/teacher/pages/TeacherDashboard";
import ParentDashboard from "@/features/parent/pages/ParentDashboard";
import ProtectedRoute from "@/shared/components/ProtectedRoute";
import AdminLayout from "@/features/admin/layouts/AdminLayout";
import RoleProtectedRoute from "@/shared/components/RoleProtectedRoute";
import UnauthorizedPage from "@/shared/pages/UnauthorizedPage";
import ParentManagement from "@/features/admin/pages/ParentManagement";
import ActivateAccountPage from "@/features/auth/pages/ActivateAccountPage";
import TeacherManagement from "@/features/admin/pages/TeacherManagement";
import ClassManagement from "@/features/admin/pages/ClassManagement";
import SubjectManagement from "@/features/admin/pages/SubjectManagement";
import StudentManagement from "@/features/admin/pages/StudentManagement";
import TeacherAttendance from "@/features/teacher/pages/TeacherAttendance";
import AdminAttendance from "@/features/admin/pages/AdminAttendance";
import TeacherLayout from "@/features/teacher/layouts/TeacherLayout";
import ParentLayout from "@/features/parent/layouts/ParentLayout";
import ParentAttendance from "@/features/parent/pages/ParentAttendance";
import ParentProviderLayout from "@/features/parent/layouts/ParentProviderLayout";
import ParentChildSelection from "@/features/parent/pages/ParentChildSelection";

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />,
      },
      {
        path: "/verify-otp",
        element: <VerifyOtpPage />,
      },
      {
        path: "/reset-password",
        element: <ResetPasswordPage />,
      },
      {
        path: "/auth/activate",
        element: <ActivateAccountPage />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <RoleProtectedRoute allowedRole="ADMIN" />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              {
                path: "/admin/dashboard",
                element: <AdminDashboard />,
              },
              {
                path: "/admin/parents",
                element: <ParentManagement />,
              },
              {
                path: "/admin/teachers",
                element: <TeacherManagement />,
              },
              {
                path: "/admin/classes",
                element: <ClassManagement />,
              },
              {
                path: "/admin/subjects",
                element: <SubjectManagement />,
              },
              {
                path: "/admin/students",
                element: <StudentManagement />,
              },
              {
                path: "/admin/attendance",
                element: <AdminAttendance />,
              },
            ],
          },
        ],
      },
      {
        element: <RoleProtectedRoute allowedRole="TEACHER" />,
        children: [
          {
            element: <TeacherLayout />,
            children: [
              {
                path: "/teacher/dashboard",
                element: <TeacherDashboard />,
              },
              {
                path: "/teacher/attendance",
                element: <TeacherAttendance />,
              },
            ],
          },
        ],
      },
      {
        element: <RoleProtectedRoute allowedRole="PARENT" />,
        children: [
          {
            element: <ParentProviderLayout />,
            children: [
              {
                path: "/parent",
                element: <ParentChildSelection />,
              },
              {
                element: <ParentLayout />,
                children: [
                  {
                    path: "/parent/dashboard",
                    element: <ParentDashboard />,
                  },
                  // {
                  //   path: "/parent/children/:childId",
                  //   element: <ChildDashboard />,
                  // },
                  {
                    path: "/parent/attendance",
                    element: <ParentAttendance />,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
