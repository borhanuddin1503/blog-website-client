import React from "react";
import {
  createBrowserRouter,
} from "react-router";
import Root from "../pages/RootLayout/Root";
import SignUp from "../pages/Authentication pages/signup/SignUp";
import Login from "../pages/Authentication pages/login/login";
import Home from "../pages/home/Home";
import AddBlog from "../pages/AddBlog/AddBlog";
import PrivateRouter from "../private routers/PrivateRouter";
import AllBlog from "../pages/All Blog/AllBlog";
import MyBlog from "../pages/UpdateBlog/MyBlog";
import UpdateBlog from "../pages/UpdateBlog/UpdateBlog";
import WishList from "../pages/wishList/WishList";
import BlogDetails from "../pages/Blog Details/BlogDetails";
import FeaturedBlogs from "../pages/FetaruedBlogs/FetauredBlogs";
import NotFound from "../pages/NotFound/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { 
        index: true, 
        Component:Home
      },
        {
        path: 'signup',
        Component: SignUp
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'addBlog',
        element: <PrivateRouter><AddBlog></AddBlog></PrivateRouter>
      },
      {
        path: 'allBlogs',
        Component: AllBlog,
      },
      {
        path: '/allBlogs/:id',
        loader: ({params}) => fetch(`https://assignment-11-server-chi-one.vercel.app/allblogs/${params.id}`),
        Component: BlogDetails

      },
      {
        path:'myBlogs',
        element: <PrivateRouter><MyBlog></MyBlog></PrivateRouter>
      },
      {
        path:'blogs/update/:id',
        element:<PrivateRouter><UpdateBlog></UpdateBlog></PrivateRouter>,
      },
      {
        path:'wishlist',
        element:<PrivateRouter><WishList></WishList></PrivateRouter>
      },{
        path:'fetauredBlog',
        Component: FeaturedBlogs
      },
      {
        path:'*',
        Component:NotFound 
      }
    ]
  },
]);


