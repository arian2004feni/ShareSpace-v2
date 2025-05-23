import { createBrowserRouter } from "react-router";
import Login from "../components/auth/Login";
import SignIn from "../components/auth/SignIn";
import AddRoommate from "../components/private/AddRoommate";
import Details from "../components/private/Details";
import MyListing from "../components/private/MyListing";
import Update from "../components/private/Update";
import MainLayout from "../layout/MainLayout";
import BrowseListing from "../Pages/BrowseListing";
import Error from "../Pages/Error";
import Home from "../Pages/Home";
import PrivateRouter from "./PrivateRouter";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch('https://share-space-server.vercel.app/featured')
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
        loader: () => fetch('https://share-space-server.vercel.app/to-let')
      },
      {
        path: '/my-listing/:id',
        element: <PrivateRouter><MyListing /></PrivateRouter>,
        loader: ({params}) => fetch(`https://share-space-server.vercel.app/to-let/user/${params.id}`)
      },
      {
        path: '/details/:id',
        element: <PrivateRouter><Details /></PrivateRouter>,
        loader: ({params}) => fetch(`https://share-space-server.vercel.app/to-let/id/${params.id}`)
      },
      {
        path: '/update/:id',
        element: <PrivateRouter><Update /></PrivateRouter>,
        loader: ({params}) => fetch(`https://share-space-server.vercel.app/to-let/id/${params.id}`)
      }
    ]
  },
  {
    path: '*',
    Component: Error
  }
])