import React, { use, useState } from 'react';
import { AuthContext } from '../components/Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import Swal from 'sweetalert2';

const MyProfile = () => {
    const { user, setUser } = use(AuthContext);
    const [name, setName] = useState(user?.displayName || '');
    const [photoURL, setPhotoURL] = useState(user?.photoURL || '');

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(user, {
                displayName: name,
                photoURL: photoURL
            });
            setUser({ ...user, displayName: name, photoURL: photoURL });
            Swal.fire("Success", "Profile updated successfully!", "success");
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    };

    return (
        <div className='py-16 mt-16 '>
            <div className="max-w-md  mx-auto  p-4 shadow rounded-lg bg-white">
                <h2 className="text-xl font-bold mb-4">My Profile</h2>
                <img src={user?.photoURL} className="w-24 h-24 rounded-full mx-auto mb-4" alt="User" />
                <p><strong>Name:</strong> {user?.displayName}</p>
                <p><strong>Email:</strong> {user?.email}</p>

                <form onSubmit={handleUpdate} className="mt-4 space-y-3">
                    <input
                        type="text"
                        placeholder="New Name"
                        className="input input-bordered w-full"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <input
                        type="url"
                        placeholder="New Photo URL"
                        className="input input-bordered w-full"
                        value={photoURL}
                        onChange={(e) => setPhotoURL(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary w-full">Save Changes</button>
                </form>
            </div>

        </div>
    );
};

export default MyProfile;
