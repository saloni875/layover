import { useEffect, useState } from "react";
import { User, Mail, Phone, Pencil, Save, X } from "lucide-react";
import api from "../api";

function Profile() {
    const [user, setUser] = useState(null);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/auth/profile");

            const profile = response.data.user;

            setUser(profile);
            setName(profile.name || "");
            setPhone(profile.phone || "");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load profile."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const response = await api.put("/auth/profile", {
                name,
                phone,
            });

            setUser(response.data.user);
            setName(response.data.user.name);
            setPhone(response.data.user.phone || "");

            setEditing(false);
            setSuccess("Profile updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <p className="text-center py-20">
                Loading profile...
            </p>
        );
    }

    if (!user) {
        return (
            <div className="text-center py-20">
                <p className="text-red-500 mb-4">{error}</p>
                <button
                    onClick={fetchProfile}
                    className="bg-pink-500 text-white px-5 py-2 rounded-lg"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-pink-50 pt-28 pb-16 px-4">
            <div className="max-w-3xl mx-auto">

                <h1 className="text-3xl font-bold text-pink-600 mb-2">
                    My Account
                </h1>

                <p className="text-gray-500 mb-8">
                    Manage your personal information.
                </p>

                <div className="bg-white rounded-2xl shadow-sm border border-pink-100 p-6 sm:p-8">

                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center">
                            <User size={30} className="text-pink-600" />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold">
                                {user.name}
                            </h2>
                            <p className="text-sm text-gray-500">
                                Customer Account
                            </p>
                        </div>
                    </div>

                    {error && (
                        <p className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="bg-green-50 text-green-700 p-3 rounded-lg mb-4 text-sm">
                            {success}
                        </p>
                    )}

                    <form onSubmit={handleUpdate} className="space-y-5">

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Full Name
                            </label>

                            <div className="relative">
                                <User className="absolute left-3 top-3 text-pink-400" size={19} />

                                <input
                                    type="text"
                                    value={editing ? name : user.name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={!editing || saving}
                                    required
                                    className="w-full border border-pink-200 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-pink-500 disabled:bg-gray-50"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-pink-400" size={19} />

                                <input
                                    type="email"
                                    value={user.email}
                                    disabled
                                    className="w-full border border-pink-200 rounded-lg pl-10 pr-4 py-3 bg-gray-50 text-gray-500"
                                />
                            </div>

                            <p className="text-xs text-gray-400 mt-1">
                                Email address cannot be changed here.
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Phone Number
                            </label>

                            <div className="relative">
                                <Phone className="absolute left-3 top-3 text-pink-400" size={19} />

                                <input
                                    type="tel"
                                    value={editing ? phone : (user.phone || "")}
                                    onChange={(e) => setPhone(e.target.value)}
                                    disabled={!editing || saving}
                                    placeholder="Enter phone number"
                                    className="w-full border border-pink-200 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-pink-500 disabled:bg-gray-50"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-3">

                            {!editing ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setName(user.name);
                                        setPhone(user.phone || "");
                                        setEditing(true);
                                        setError("");
                                        setSuccess("");
                                    }}
                                    className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-lg"
                                >
                                    <Pencil size={17} />
                                    Edit Profile
                                </button>
                            ) : (
                                <>
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-lg disabled:opacity-50"
                                    >
                                        <Save size={17} />
                                        {saving ? "Saving..." : "Save Changes"}
                                    </button>

                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={() => {
                                            setName(user.name);
                                            setPhone(user.phone || "");
                                            setEditing(false);
                                            setError("");
                                        }}
                                        className="flex items-center gap-2 border border-gray-300 px-5 py-3 rounded-lg"
                                    >
                                        <X size={17} />
                                        Cancel
                                    </button>
                                </>
                            )}

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Profile;