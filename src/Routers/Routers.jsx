import {
    createBrowserRouter,
} from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../components/Home/Home";
import AppDetails from "../components/AppDetails";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../components/Login";
import Register from "../components/Register";
import PrevideRoute from "../components/Provider/PrevideRoute";
import MyProfile from "../components/MyProfile";
import ErrorPages from "../components/ErrorPages";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                path: "",
                Component: Home,
            },
            {

                path: "/app/:id",
                element:
                    <PrevideRoute>
                        <AppDetails></AppDetails>
                    </PrevideRoute>,

            },
            {
                path: "/my-profile",
                element:

                    <PrevideRoute>
                        <MyProfile></MyProfile>
                    </PrevideRoute>
            }
        ]
    },
    {
        path: "/auth",
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: "/auth/Login",
                element: <Login></Login>
            },
            {
                path: "/auth/Register",
                Component: Register,
            }
        ]
    },
    {
        path: "/*",
        element: <ErrorPages></ErrorPages>,
    },

]);

export default router;