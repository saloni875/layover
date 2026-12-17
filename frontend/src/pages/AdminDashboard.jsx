import React, { useState } from "react";
import {
    PlusCircle,
    Package,
    ShoppingBag,
    Users,
    Tags,
    CreditCard,
    Image,
    Percent,
    ChartNoAxesCombined,
} from "lucide-react";

import CreateProduct from "../components/admin/CreateProduct";
import ManageProducts from "../components/admin/ManageProducts";
import ManageOrders from "../components/admin/ManageOrders";
import ManageCustomers from "../components/admin/ManageCustomers";
import ManageBanner from "../components/admin/ManageBanner";
import Analytics from "../components/admin/Analytics";

const tabs = [
    { id: "create-product", label: "Create Product", icon: PlusCircle },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "customers", label: "Customers", icon: Users },
    { id: "categories", label: "Categories", icon: Tags },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "banner", label: "Banner", icon: Image },
    { id: "discount", label: "Discount", icon: Percent },
    { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined },
];

function AdminDashboard() {
    const [activeTab, setActiveTab] = useState("create-product");

    const activeSection = tabs.find(
        (tab) => tab.id === activeTab
    );

    return (
        <div className="min-h-screen bg-[#F5F8FE] px-4 pb-12 pt-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1600px]">

                {/* Dashboard Header */}
                <div className="mb-8 border-b border-blue-100 pb-6">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                        Store Management
                    </p>

                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                Admin Dashboard
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Manage your store, products and orders.
                            </p>
                        </div>

                        <span className="text-xs font-semibold text-gray-500">
                            Control Panel
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)]">

                    {/* Navigation */}
                    <aside className="min-w-0">
                        <div className="mb-3 hidden px-2 text-xs font-bold uppercase tracking-widest text-gray-400 md:block">
                            Main Menu
                        </div>

                        <nav className="flex gap-2 overflow-x-auto pb-3 md:flex-col md:overflow-visible md:pb-0">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;

                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex flex-none items-center gap-3 whitespace-nowrap border px-4 py-3 text-sm font-semibold transition-all md:w-full ${
                                            isActive
                                                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                                                : "border-gray-200 bg-white text-gray-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                        }`}
                                    >
                                        <Icon size={18} strokeWidth={1.8} />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </nav>
                    </aside>

                    {/* Dashboard Content */}
                    <main className="min-h-[600px] min-w-0 border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">

                        <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-5">
                            {activeSection && (
                                <>
                                    <div className="flex h-10 w-10 items-center justify-center bg-blue-50 text-blue-600">
                                        <activeSection.icon size={20} />
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-bold text-gray-900">
                                            {activeSection.label}
                                        </h2>

                                        <p className="text-xs text-gray-500">
                                            Manage {activeSection.label.toLowerCase()}
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>

                        {activeTab === "create-product" && <CreateProduct />}
                        {activeTab === "products" && <ManageProducts />}
                        {activeTab === "orders" && <ManageOrders />}
                        {activeTab === "customers" && <ManageCustomers />}
                        {activeTab === "banner" && <ManageBanner />}
                        {activeTab === "analytics" && <Analytics />}

                        {["categories", "payments", "discount"].includes(activeTab) && (
                            <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                    <activeSection.icon size={25} />
                                </div>

                                <h3 className="text-lg font-bold text-gray-900">
                                    {activeSection.label}
                                </h3>

                                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                                    This section is not connected yet.
                                </p>
                            </div>
                        )}
                    </main>

                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;