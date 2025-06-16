import React from "react";
import {
  createBrowserRouter,
} from "react-router";
import Root from "../pages/RootLayout/Root";
import SignUp from "../pages/Authentication pages/signup/SignUp";
import Login from "../pages/Authentication pages/login/login";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
        {
            path: 'signup',
            Component: SignUp
        },
        {
            path: 'login',
            Component: Login
        }
    ]
  },
]);

// const root = document.getElementById("root");

// ReactDOM.createRoot(root).render(
//   <RouterProvider router={router} />
// );
