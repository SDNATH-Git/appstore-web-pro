import React from "react";
import AppCard from "./AppCard";
import { MdOutlineAppShortcut } from "react-icons/md";

const CategorySection = ({ title, apps }) => {
    return (
        <div className="my-8">
            <h2 className="flex items-center gap-1 text-2xl font-bold mb-6"><MdOutlineAppShortcut size={30} color="green" /> <span className="text-blue-600 font-bold" >{title}</span> <span className="text-amber-600 font-bold">Apps</span> </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {apps.map((app) => (
                    <AppCard key={app.id} app={app} />
                ))}
            </div>
        </div>
    );
};

export default CategorySection;
