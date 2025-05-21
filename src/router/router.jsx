import { createBrowserRouter } from "react-router";
import Login from "../components/auth/Login";
import SignIn from "../components/auth/SignIn";
import MainLayout from "../layout/MainLayout";
import Error from "../Pages/Error";
import Home from "../Pages/Home";
import PrivateRouter from "./PrivateRouter";
import AddRoommate from "../components/private/AddRoommate";
import BrowseListing from "../Pages/BrowseListing";
import MyListing from "../components/private/MyListing";
import Details from "../components/private/Details";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch('http://localhost:3000/to-let')
      },
      {
        path: '/add_roommate',
        element: <PrivateRouter><AddRoommate /></PrivateRouter>
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/register',
        Component: SignIn
      },
      {
        path: '/listing',
        Component: BrowseListing
      },
      {
        path: '/my-listing',
        Component: MyListing
      },
      {
        path: '/details',
        Component: Details
      }
    ]
  },
  {
    path: '*',
    Component: Error
  }
])