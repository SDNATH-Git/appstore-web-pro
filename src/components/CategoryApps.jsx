import React, { useEffect, useState } from "react";
import CategorySection from "../components/CategorySection";

const CategoryApps = () => {

    const [apps, setApps] = useState([]);

    useEffect(() => {
        fetch("/apps.json")
            .then((res) => res.json())
            .then((data) => setApps(data))
            .catch((err) => console.error("Error fetching apps:", err));
    }, []);

    const productivityApps = apps.filter((app) => app.category === "Productivity");
    const GamingApps = apps.filter((app) => app.category === "Gaming");
    const educationApps = apps.filter((app) => app.category === "Education");


    return (
        <div className="container mx-auto  py-6">
            <CategorySection title="Productivity" apps={productivityApps} />
            <CategorySection title="Gaming" apps={GamingApps} />
            <CategorySection title="Education" apps={educationApps} />
        </div>
    );
};

export default CategoryApps;