import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import { lazy, type JSX } from "react"
import LandingPage from "../pages/LandingPage";
import MainLayout from "../layouts/MainLayout";
import News from "../pages/News";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/auth/Login";
import SignUp from "../pages/auth/SignUp";
import Home from "../pages/Home";


const AppRouter = (): JSX.Element => {
  return (
    <RouterProvider
      router={createBrowserRouter([
         {
          index: true,
          element: (
            <LandingPage />
          ),

          id: "landingpage",
        },
        {
          path: "/",
          element: (

            <MainLayout />
          ),

          children: [
            {
              path: "/home",
              element: (
                  <Home />
              ),
              id: "home",
            },
            {
              path: "/news",
              element: <News />,
              id: "news",
            },
          ],
        },
        {
          path: "*",
          element: <Navigate to="/" replace />
        },


        {
          path: "/login",
          element: <AuthLayout><Login /></AuthLayout>
        },
        {
          path: "/signup",
          element: <AuthLayout>
            <SignUp />
          </AuthLayout>
        },
      ])}
    />
  );
};

export default AppRouter;