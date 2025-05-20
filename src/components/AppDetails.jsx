import React, { useContext, useEffect, useState } from "react";
import { FaDownload, FaHourglassStart, FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { AuthContext } from "./Provider/AuthProvider";

const AppDetails = () => {

    const { user } = useContext(AuthContext);

    const { id } = useParams();
    const [app, setApp] = useState(null);
    const [reviewText, setReviewText] = useState("");
    const [ratingValue, setRatingValue] = useState(1);
    const [reviews, setReviews] = useState([]);

    const [installed, setInstalled] = useState(false);
    const [everInstalled, setEverInstalled] = useState(false);

    useEffect(() => {
        fetch("/apps.json")
            .then((res) => res.json())
            .then((data) => {
                const selectedApp = data.find((item) => item.id.toString() === id);
                setApp(selectedApp);
            });
    }, [id]);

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

    const handleInstallToggle = () => {
        if (!installed) {
            setInstalled(true);
            setEverInstalled(true);
        } else {
            setInstalled(false);
        }
    };

    const handleReviewSubmit = () => {
        if (!everInstalled) {
            alert("You must install the app before submitting a review.");
            return;
        }
        if (!reviewText || ratingValue < 1 || ratingValue > 5) return;
        const newReview = {
            text: reviewText,
            rating: ratingValue,
        };
        setReviews((prev) => [newReview, ...prev]);
        setReviewText("");
        setRatingValue(1);
    };

    if (!app) {
        return <div className="text-center p-6 text-gray-500">Loading...</div>;
    }

    return (
        <div className="py-20 mt-14">
            <div className="w-11/12 mx-auto my- p-6 bg-white rounded-xl shadow-lg border-2 border-gray-300 space-y-6 mt-">
                <img src={app.banner} alt={app.name} className="w-full h-[300px] rounded-lg object-cover" />
                <p className="border-1 border-dashed"></p>

                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                        <img src={app.thumbnail} alt={app.name} className="w-16 h-16 rounded-xl" />
                        <div>
                            <h2 className="text-2xl font-bold">{app.name}</h2>
                            <p className="text-gray-600">by {app.developer}</p>
                        </div>
                    </div>

                    <p className="text-gray-700">
                        <span className="font-bold">Category:</span> {app.category}
                    </p>

                    <div className="flex items-center text-gray-600 gap-2">
                        <h1 className="font-bold">Rating:</h1>
                        <div className="flex items-center gap-0.5">
                            {renderStars(app.rating)}
                            <span className="text-xs text-gray-500 ml-2">
                                ({app.rating.toFixed(1)})
                            </span>
                        </div>
                    </div>

                    <p className="flex gap-2 text-gray-700">
                        <span className="font-bold">Downloads:</span>
                        <span className="flex items-center gap-1">
                            <FaDownload />
                            {(app.downloads / 1000000).toFixed(1)}M
                        </span>
                    </p>

                    <p className="text-gray-700">{app.description}</p>

                    {app.features && (
                        <div>
                            <h3 className="text-lg font-bold mt-4 mb-2">Features:</h3>
                            <ul className="list-disc list-inside text-gray-700">
                                {app.features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Install / Uninstall Button */}
                    <button
                        className={`mt-4 px-4 py-2 rounded text-white ${installed ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
                            }`}
                        onClick={handleInstallToggle}
                    >
                        {installed ? "Uninstall" : "Install"}
                    </button>
                </div>

                {/* Review Submission Section */}
                <div className="mt-8">
                    <h3 className="text-xl font-bold mb-2">Submit a Review</h3>
                    <textarea
                        className="w-full border p-2 rounded mb-2"
                        rows="3"
                        placeholder="Write your review..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                    />
                    <input
                        type="number"
                        min="1"
                        max="5"
                        className="border p-2 rounded w-20 mb-2"
                        value={ratingValue}
                        onChange={(e) => setRatingValue(Number(e.target.value))}
                    />
                    <button
                        onClick={handleReviewSubmit}
                        className="ml-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                        Submit Review
                    </button>

                    {/* Review List */}
                    <div className="mt-4 space-y-4 ">
                        {reviews.map((r, i) => (
                            <div key={i} className="border border-gray-100 p-3 shadow-xs rounded-2xl bg-gray-200">
                                <div className="flex justify-between items-center py-4">
                                    {/* <div className="flex items-center gap-2">
                                        <img src={app.thumbnail} alt={app.name} className="w-10 h-10 rounded-full rounded-xl" />
                                        <h1>Ajoy</h1>
                                    </div> */}
                                    <div className="flex items-center gap-2">
                                        <img
                                            src={user?.photoURL || app.thumbnail}
                                            alt={user?.displayName || app.name}
                                            className="w-10 h-10 rounded-xl object-cover"
                                        />
                                        <h1>{user?.displayName || 'Guest'}</h1>
                                    </div>

                                    <p className="text-yellow-400 font-bold flex items-center gap-1">Rating: {r.rating} <FaStar></FaStar></p>
                                </div>
                                <p className="border-1 border-dashed "></p>
                                <p className="text-gray-800 py-2">{r.text}</p>

                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AppDetails;
