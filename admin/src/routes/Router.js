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
const ServiceCreate = Loadable(lazy(() => import('../components/apps/service/ServiceCreate')));
const ServiceUpdate = Loadable(lazy(() => import('../components/apps/service/ServiceUpdate')));
const SubService = Loadable(lazy(() => import('../views/apps/subservice/SubService')));
const SubServiceCreate = Loadable(
  lazy(() => import('../components/apps/subservice/SubServiceCreate')),
);
const SubServiceUpdate = Loadable(
  lazy(() => import('../components/apps/subservice/SubServiceUpdate')),
);
const WhyNeed = Loadable(lazy(() => import('../views/apps/whyneed/WhyNeed')));
const WhyDone = Loadable(lazy(() => import('../views/apps/whydone/WhyDone')));
const Faqs = Loadable(lazy(() => import('../views/apps/faqs/Faqs')));
const Podcast = Loadable(lazy(() => import('../views/apps/podcast/Podcast')));
const PodcastCreate = Loadable(lazy(() => import('../components/apps/podcast/PodcastCreate')));
const PodcastUpdate = Loadable(lazy(() => import('../components/apps/podcast/PodcastUpdate')));
const Testimonial = Loadable(lazy(() => import('../views/apps/testimonial/Testimonial')));
const TestimonialCreate = Loadable(
  lazy(() => import('../components/apps/testimonial/TestimonialCreate')),
);
const TestimonialUpdate = Loadable(
  lazy(() => import('../components/apps/testimonial/TestimonialUpdate')),
);
const Form = Loadable(lazy(() => import('../views/apps/form/Form')));

const Blogs = Loadable(lazy(() => import('../views/apps/blogs/Blogs')));
const BlogsCreate = Loadable(lazy(() => import('../components/apps/blogs/BlogsCreate')));
const BlogsUpdate = Loadable(lazy(() => import('../components/apps/blogs/BlogsUpdate')));

const Recipe = Loadable(lazy(() => import('../views/apps/recipe/Recipe')));
const RecipeCreate = Loadable(lazy(() => import('../components/apps/recipe/RecipeCreate')));
const RecipeUpdate = Loadable(lazy(() => import('../components/apps/recipe/RecipeUpdate')));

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
      { path: '/apps/service/create', element: <ServiceCreate /> },
      { path: '/apps/service/update', element: <ServiceUpdate /> },
      { path: '/apps/subservice', element: <SubService /> },
      { path: '/apps/subservice/create', element: <SubServiceCreate /> },
      { path: '/apps/subservice/update', element: <SubServiceUpdate /> },
      { path: '/apps/whyneed', element: <WhyNeed /> },
      { path: '/apps/whydone', element: <WhyDone /> },
      { path: '/apps/faqs', element: <Faqs /> },
      { path: '/apps/podcast', element: <Podcast /> },
      { path: '/apps/podcast/create', element: <PodcastCreate /> },
      { path: '/apps/podcast/update', element: <PodcastUpdate /> },
      { path: '/apps/testimonial', element: <Testimonial /> },
      { path: '/apps/testimonial/create', element: <TestimonialCreate /> },
      { path: '/apps/testimonial/update', element: <TestimonialUpdate /> },
      { path: '/apps/blogs', element: <Blogs /> },
      { path: '/apps/blogs/create', element: <BlogsCreate /> },
      { path: '/apps/blogs/update', element: <BlogsUpdate /> },
      { path: '/apps/recipe', element: <Recipe /> },
      { path: '/apps/recipe/create', element: <RecipeCreate /> },
      { path: '/apps/recipe/update', element: <RecipeUpdate /> },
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
