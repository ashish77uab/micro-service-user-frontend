// import { homeLoader } from "./loaders/homeLoader";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ErrorPage from "../pages/ErrorPage";
import RouteValidator from "./RouteValidator";
import { lazy } from "react";
const Home = lazy(() => import("../pages/home/Home"));
const InviteFriends = lazy(() => import("../pages/InviteFriends/InviteFriends"));

// lazy loaded routes
const Profile = lazy(() => import("../pages/profile/Profile"));
const MyLineup = lazy(() => import("../pages/MyLineup/MyLineupConfig"));
const AuthWrapper = lazy(() => import("../components/Auth/AuthWrapper"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy/PrivacyPolicy"));
const Transactions = lazy(() => import("../pages/Transactions/Transactions"));
const Support = lazy(() => import("../pages/Support/Support"));
const SupportResolution = lazy(() => import("../pages/SupportResolution/SupportResolution"));
const Promotions = lazy(() => import("../pages/Promotions/Promotions"));
const MyProfilePage = lazy(() => import("../pages/MyProfilePage/MyProfilePage"));
const TaxInformation = lazy(() => import("../pages/TaxInformation/TaxInformation"))
const WithDrawal = lazy(() => import("../pages/WithDrawal/WithDrawal"))
const TermsOfService = lazy(() => import("../pages/TermsOfService/TermsOfService"))
const ResponsibleGaming = lazy(() => import("../pages/ResponsibleGaming/ResponsibleGaming"))
const MyTransactions = lazy(() => import("../pages/MyTransactions/MyTransactions"))
const CmsPage = lazy(() => import("../pages/CmsPage"))

// const Withdraw=lazy(()=>import("../pages/Withdraw/Withdraw"))

const publicRoutes = [
  {
    path: "/",
    index: true,
    component: Home,
  },
  {
    path: "/login",
    component: AuthWrapper,
  },
  {
    path: "/signup",
    component: AuthWrapper,
  },

  {
    path: "/privacy-policy",
    component: PrivacyPolicy,
  },

  {
    path: "/promotions",
    component: Promotions,
  },
  {
    path: "tax-information",
    component: TaxInformation,
  },

  {
    path: '/terms-of-service',
    component: TermsOfService
  },

  // {
  //   path:"/withdraw",
  //   component:Withdraw
  // }
  {
    path: "/my-profile/user/:encodedId",
    component: MyProfilePage
  },
  {
    path: "/page/:slug/:id",
    component: CmsPage
  }
];

const protectedRoutes = [
  {
    path: "my-lineup",
    component: MyLineup,
  },
  {
    path: "my-profile",
    component: MyProfilePage,
  },
  {
    path: '/invite-friends',
    component: InviteFriends
  },
  {
    path: "/lineup-transactions-log",
    component: Transactions,
  },

  {
    path: "/support",
    component: Support,
  },


  {
    path: "/support/view-resolution/:queryId",
    component: SupportResolution,
  },

  {
    path: "/transactions-log",
    component: MyTransactions
  },
  {
    path: "request-withdrawal",
    component: WithDrawal
  },
  {
    path: "/responsible-gaming",
    component: ResponsibleGaming
  },
  {
    path: "profile",
    component: Profile,
  },
];

const buildRoutes = (routes, isPrivate = false) =>
  routes.map(({ path, index, component, loader, children }) => ({
    ...(index ? { index: true } : { path }),
    element: <RouteValidator component={component} isPrivate={isPrivate} />,
    ...(loader && { loader }),
    ...(children && {
      children: buildRoutes(children, isPrivate),
    }),
  }));

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      ...buildRoutes(protectedRoutes, true),
      ...buildRoutes(publicRoutes),
    ],
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

const CustomRoutes = () => {
  return <RouterProvider router={router} />;
};

export default CustomRoutes;
