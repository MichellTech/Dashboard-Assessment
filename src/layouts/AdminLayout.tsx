// layouts/MerchantLayout.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Sidebar from "@/components/admin/Sidebar";
import Navbar from "@/components/admin/Navbar";
import { HiX } from "react-icons/hi";

export default function MerchantLayout({ children, title }: any) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setMobileOpen(false);
    }, [router.pathname]);

    return (
        <main className="flex flex-col h-screen overflow-hidden">
            {/* Navbar */}
            <Navbar onMenuToggle={() => setMobileOpen((o) => !o)} />

            {/* Mobile Sidebar Drawer */}
            {mobileOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-40 bg-black/40 md:hidden"
                        onClick={() => setMobileOpen(false)}
                    />
                    {/* Drawer */}
                    <div className="fixed inset-y-0 left-0 z-50 md:hidden flex flex-col">
                        <Sidebar />
                    </div>
                    {/* Close button — far right edge */}
                    <button
                        onClick={() => setMobileOpen(false)}
                        className="fixed top-4 right-4 z-50 md:hidden p-1.5 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors"
                        aria-label="Close menu"
                    >
                        <HiX className="text-gray-700 text-xl" />
                    </button>
                </>
            )}

            {/* Content Section */}
            <section className="flex flex-1 overflow-hidden bg-[#F1F2FA]/80">

                {/* Desktop Sidebar */}
                <div className="hidden md:flex shrink-0">
                    <Sidebar />
                </div>

                {/* Actual Page Content */}
                <div className="flex-1 overflow-y-auto">
                    {children}
                </div>
            </section>
        </main>
    );
}
