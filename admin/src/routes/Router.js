import React, { lazy } from 'react';
import { Navigate, createBrowserRouter } from 'react-router';

import Loadable from '../layouts/full/shared/loadable/Loadable';
import AuthGuard from './AuthGuard';

/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import('../layouts/full/FullLayout')));
const BlankLayout = Loadable(lazy(() => import('../layouts/blank/BlankLayout')));

/* ****Pages***** */
const ModernDash = Loadable(lazy(() => import('../views/dashboard/Modern')));

/* ****Apps***** */
const Service = Loadable(lazy(() => import('../views/apps/service/Service')));
const SubService = Loadable(lazy(() => import('../views/apps/subservice/SubService')));
const WhyNeed = Loadable(lazy(() => import('../views/apps/whyneed/WhyNeed')));
const WhyDone = Loadable(lazy(() => import('../views/apps/whydone/WhyDone')));
const Faqs = Loadable(lazy(() => import('../views/apps/faqs/Faqs')));
const Podcast = Loadable(lazy(() => import('../views/apps/podcast/Podcast')));
const Testimonial = Loadable(lazy(() => import('../views/apps/testimonial/Testimonial')));
const Form = Loadable(lazy(() => import('../views/apps/form/Form')));

// authentication
const Login = Loadable(lazy(() => import('../views/authentication/auth1/Login')));
const Error = Loadable(lazy(() => import('../views/authentication/Error')));

const Router = [
  {
    path: '/',
    element: (
      <AuthGuard>
        <FullLayout />
      </AuthGuard>
    ),
    children: [
      { path: '/', element: <Navigate to="/dashboards/modern" /> },
      { path: '/dashboards/modern', exact: true, element: <ModernDash /> },
      { path: '/apps/service', element: <Service /> },
      { path: '/apps/subservice', element: <SubService /> },
      { path: '/apps/whyneed', element: <WhyNeed /> },
      { path: '/apps/whydone', element: <WhyDone /> },
      { path: '/apps/faqs', element: <Faqs /> },
      { path: '/apps/podcast', element: <Podcast /> },
      { path: '/apps/testimonial', element: <Testimonial /> },
      { path: '/apps/form', element: <Form /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
  {
    path: '/',
    element: <BlankLayout />,
    children: [
      { path: '/auth/404', element: <Error /> },
      { path: '/auth/login', element: <Login /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
];

const router = createBrowserRouter(Router);

export default router;
