import {
    createBrowserRouter,
} from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../components/Home/Home";
import AppDetails from "../components/AppDetails";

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
                element: <AppDetails></AppDetails>,
            }

        ]
    },
    {
        path: "/auth",
        element: <div>Auth section</div>,
    }
]);

export default router;