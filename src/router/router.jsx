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
import Update from "../components/private/Update";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch('http://localhost:3000/featured')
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
        Component: BrowseListing,
        loader: () => fetch('http://localhost:3000/to-let')
      },
      {
        path: '/my-listing/:id',
        element: <PrivateRouter><MyListing /></PrivateRouter>,
        loader: ({params}) => fetch(`http://localhost:3000/to-let/user/${params.id}`)
      },
      {
        path: '/details/:id',
        element: <PrivateRouter><Details /></PrivateRouter>,
        loader: ({params}) => fetch(`http://localhost:3000/to-let/id/${params.id}`)
      },
      {
        path: '/update/:id',
        element: <PrivateRouter><Update /></PrivateRouter>,
        loader: ({params}) => fetch(`http://localhost:3000/to-let/id/${params.id}`)
      }
    ]
  },
  {
    path: '*',
    Component: Error
  }
])