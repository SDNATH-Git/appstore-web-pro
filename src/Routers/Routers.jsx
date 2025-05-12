import {
    createBrowserRouter,
} from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Banner from "../components/Banner/Banner";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                path: "",
                Component: Banner,
            },
            {

            }
        ]
    },
    {
        path: "/auth",
        element: <div>Auth section</div>,
    }
]);

export default router;