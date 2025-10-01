import { lazy, Suspense } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import DashboardLayout from 'src/layouts/dashboard';

export const IndexPage = lazy(() => import('src/pages/app'));
export const BlogPage = lazy(() => import('src/pages/blog'));
export const UserPage = lazy(() => import('src/pages/user'));
export const LoginPage = lazy(() => import('src/pages/login'));
export const ProductsPage = lazy(() => import('src/pages/products'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));
export const OnboardingPage = lazy(() => import('src/pages/on-boarding'));
export const AllUsersPage = lazy(() => import('src/pages/allusers'));

// ----------------------------------------------------------------------

export default function Router() {
  const routes = useRoutes([
    {
      element: (
        <DashboardLayout>
          <Suspense>
            <Outlet />
          </Suspense>
        </DashboardLayout>
      ),
      children: [
        // { element: <IndexPage replace />, index: true },
        { path: 'user/:98105', element: <UserPage /> },
        { path: 'products', element: <Navigate to="/onboarding/all" replace /> },
        { path: 'blog', element: <Navigate to="/onboarding/all" replace /> },
        { path: 'allusers', element: <AllUsersPage /> },
      ],
    },
    {
      path: 'login',
      element: <Navigate to="/onboarding/all" replace />,
    },
    {
      path: '/',
      element: <Navigate to="/onboarding/all" replace />,
      index: true
    },
    {
      path: 'onboarding/:courseType',
      element: <OnboardingPage />,
    },
    {
      path: '404',
      element: <Page404 />,
    },
    {
      path: '*',
      element: <Navigate to="/onboarding/all" replace />,
    },
  ]);

  return routes;
}
