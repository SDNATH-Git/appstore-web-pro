// import React from 'react';
import React, { useEffect, useState } from "react";
import AppCard from "./AppCard";
import { FaDownload } from "react-icons/fa";

const TopDownload = () => {

    const [apps, setApps] = useState([]);

    useEffect(() => {
        fetch("/apps.json")
            .then((res) => res.json())
            .then((data) => {
                const topDownloads = data
                    .sort((a, b) => b.downloads - a.downloads)
                    .slice(0, 4);
                setApps(topDownloads);
            });
    }, []);


    return (
        <section className="p-4 pb-28">
            <h2 className="flex items-center gap-1 text-2xl font-bold mb-6"><FaDownload size={30} color="red" /> <span className="text-blue-600 font-bold" >Top Downloaded</span> <span className="text-amber-600 font-bold">Apps</span> </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ">
                {apps.map((app) => (
                    <AppCard key={app.id} app={app} />
                ))}
            </div>
        </section>
    );
};

export default TopDownload;