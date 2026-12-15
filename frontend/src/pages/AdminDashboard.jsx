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
        <div className="min-h-screen bg-pink-50 px-4 py-8 md:px-[1.2rem] mt-10">

            <h1 className="mb-8 text-2xl font-bold text-pink-500 md:text-3xl lg:text-4xl text-center font-['Playfair_Display']">
                Admin Dashboard
            </h1>
            <div className="mx-full max-w-none">



                <div className="grid grid-cols-1 gap-6 md:grid-cols-[230px_1fr]">

                    {/* Dashboard navigation */}
                    <aside>
                        <div className="grid grid-cols-2 gap-2 md:flex md:flex-col">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition md:text-left ${activeTab === tab.id
                                        ? "bg-pink-600 text-white shadow"
                                        : "bg-white text-gray-700 hover:bg-pink-100"
                                        }`}
                                >
                                    <tab.icon size={19} strokeWidth={1.8} />
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </aside>

                    {/* Active section */}
                    <main className="h-auto min-h-[600px] max-h-none overflow-visible rounded-xl bg-white p-5 shadow-sm md:p-8">
                      

                        {activeTab === "create-product" && <CreateProduct />}
                        {activeTab === "products" && <ManageProducts />}
                        {activeTab === "orders" && <ManageOrders />}
                        {activeTab === "customers" && <ManageCustomers />}
                        {activeTab === "banner" && <ManageBanner />}  
                        {activeTab === "analytics" && <Analytics />}
                    </main>

                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;