import { useEffect, useState } from "react";
import AppCard from "./AppCard";
import { FaFire } from "react-icons/fa";

const TrendingApps = () => {
    const [apps, setApps] = useState([]);

    useEffect(() => {
        fetch("/apps.json")
            .then((res) => res.json())
            .then((data) => {

                const sorted = data.sort((a, b) => b.rating - a.rating);
                setApps(sorted.slice(0, 4));

            });
    }, []);

    return (
        <div className="mb-12">
            <h2 className="flex items-center gap-1 text-2xl font-bold mb-6"><FaFire size={30} color="red" /> <span className="text-blue-800 font-bold" >Trending</span> <span className="text-amber-600 font-bold">Apps</span> </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 mx-auto">
                {apps.map((app) => (
                    <AppCard key={app.id} app={app} />
                ))}
            </div>
        </div>
    );
};

export default TrendingApps;




