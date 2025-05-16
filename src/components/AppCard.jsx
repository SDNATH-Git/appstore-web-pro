import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaStarHalfAlt, FaRegStar, FaDownload } from "react-icons/fa";

const AppCard = ({ app }) => {
    // RATING
    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating - fullStars >= 0.5;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<FaStar key={i} className="text-yellow-500" />);
        }
        if (hasHalfStar) {
            stars.push(<FaStarHalfAlt key="half" className="text-yellow-500" />);
        }
        while (stars.length < 5) {
            stars.push(<FaRegStar key={`empty-${stars.length}`} className="text-gray-300" />);
        }

        return stars;
    };

    return (
        <Link to={`/app/${app.id}`} >
            <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-3 w-full max-w-xs border-2 border-gray-300 m-0 mx-auto">
                <img
                    src={app.thumbnail}
                    alt={app.name}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                />
                <h2 className="text-base font-semibold text-gray-800 truncate mb-1">
                    {app.name}
                </h2>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-1 gap-1">
                    <div className="flex items-center gap-0.5">
                        {renderStars(app.rating)}

                        <span className="text-xs text-gray-500 ml-2">
                            ({app.rating.toFixed(1)})
                        </span>
                    </div>


                </div>
                <span className="flex items-center gap-1">
                    <FaDownload />
                    {(app.downloads / 1000000).toFixed(1)}M
                </span>


            </div>
        </Link>
    );
};

export default AppCard;

