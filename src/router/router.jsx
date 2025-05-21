import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../Pages/Home";
import AddRoommate from "../Pages/AddRoommate";
import Login from "../components/auth/Login";
import SignIn from "../components/auth/SignIn";
import PrivateRouter from "./PrivateRouter";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home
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
      }
    ]
  }
])