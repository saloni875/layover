import { useEffect, useState } from "react";
import {
    User,
    Mail,
    Phone,
    Pencil,
    Save,
    X,
    ShieldCheck,
    ArrowLeft,
    CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Profile() {
    const navigate = useNavigate();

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
            setSuccess("Your profile has been updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setName(user.name || "");
        setPhone(user.phone || "");
        setEditing(false);
        setError("");
        setSuccess("");
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center bg-white">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-blue-100 border-t-blue-600" />
                    <p className="text-sm text-gray-500">
                        Loading your account...
                    </p>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center bg-white px-4 text-center">
                <User size={36} className="mb-4 text-gray-300" />

                <h2 className="text-xl font-bold text-gray-900">
                    Unable to load profile
                </h2>

                <p className="mt-2 text-sm text-red-500">
                    {error}
                </p>

                <button
                    onClick={fetchProfile}
                    className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#F7F9FC] px-4 pb-16 pt-24 sm:px-6 sm:pt-28">

            <div className="mx-auto max-w-5xl">

                {/* PAGE HEADER */}
                <div className="mb-8">

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
                    >
                        <ArrowLeft size={16} />
                        Back
                    </button>

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                        Account Settings
                    </p>

                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        View and manage your personal account information.
                    </p>

                </div>

                {/* PROFILE OVERVIEW */}
                <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">

                    <div className="bg-[#EFF6FF] px-6 py-7 sm:px-8">

                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                            <div className="flex items-center gap-4">

                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-white shadow-sm">
                                    <User size={28} />
                                </div>

                                <div className="min-w-0">
                                    <h2 className="truncate text-xl font-bold text-gray-900 sm:text-2xl">
                                        {user.name}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-600">
                                        Customer Account
                                    </p>
                                </div>

                            </div>

                            {!editing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setName(user.name || "");
                                        setPhone(user.phone || "");
                                        setEditing(true);
                                        setError("");
                                        setSuccess("");
                                    }}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    <Pencil size={16} />
                                    Edit Profile
                                </button>
                            )}

                        </div>

                    </div>

                    {/* INFORMATION SECTION */}
                    <div className="p-6 sm:p-8">

                        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">
                                    Personal Information
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    Your basic account details.
                                </p>
                            </div>

                            {editing && (
                                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                    Editing Mode
                                </span>
                            )}
                        </div>

                        {error && (
                            <div
                                role="alert"
                                className="mb-5 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
                            >
                                {error}
                            </div>
                        )}

                        {success && (
                            <div
                                role="status"
                                className="mb-5 flex items-center gap-2 rounded-lg border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-700"
                            >
                                <CheckCircle2 size={17} />
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleUpdate}>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                {/* FULL NAME */}
                                <div>
                                    <label
                                        htmlFor="profileName"
                                        className="mb-2 block text-sm font-semibold text-gray-700"
                                    >
                                        Full Name
                                    </label>

                                    <div className="relative">
                                        <User
                                            size={18}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            id="profileName"
                                            type="text"
                                            value={editing ? name : user.name}
                                            onChange={(e) => setName(e.target.value)}
                                            disabled={!editing || saving}
                                            required
                                            autoComplete="name"
                                            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 disabled:cursor-default"
                                        />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div>
                                    <label
                                        htmlFor="profileEmail"
                                        className="mb-2 block text-sm font-semibold text-gray-700"
                                    >
                                        Email Address
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            id="profileEmail"
                                            type="email"
                                            value={user.email || ""}
                                            disabled
                                            className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 py-3 pl-11 pr-4 text-sm text-gray-500"
                                        />
                                    </div>

                                    <p className="mt-2 text-xs text-gray-400">
                                        Email cannot be changed here.
                                    </p>
                                </div>

                                {/* PHONE */}
                                <div>
                                    <label
                                        htmlFor="profilePhone"
                                        className="mb-2 block text-sm font-semibold text-gray-700"
                                    >
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            id="profilePhone"
                                            type="tel"
                                            value={editing ? phone : (user.phone || "")}
                                            onChange={(e) => setPhone(e.target.value)}
                                            disabled={!editing || saving}
                                            placeholder="Add your phone number"
                                            autoComplete="tel"
                                            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 disabled:cursor-default"
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* ACTIONS */}
                            {editing && (
                                <div className="mt-8 flex flex-wrap gap-3 border-t border-gray-100 pt-6">

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <Save size={17} />
                                        {saving ? "Saving..." : "Save Changes"}
                                    </button>

                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={handleCancel}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
                                    >
                                        <X size={17} />
                                        Cancel
                                    </button>

                                </div>
                            )}

                        </form>

                    </div>

                </section>

                {/* ACCOUNT NOTE */}
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-white p-4">
                    <ShieldCheck size={20} className="mt-0.5 shrink-0 text-blue-600" />

                    <div>
                        <p className="text-sm font-semibold text-gray-800">
                            Your account information
                        </p>

                        <p className="mt-1 text-xs leading-5 text-gray-500">
                            Keep your contact details up to date so your account information stays accurate.
                        </p>
                    </div>
                </div>

            </div>
        </main>
    );
}

export default Profile;