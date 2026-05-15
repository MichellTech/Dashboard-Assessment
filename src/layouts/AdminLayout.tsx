// layouts/MerchantLayout.tsx
import Sidebar from "@/components/admin/Sidebar";
import Navbar from "@/components/admin/Navbar";



export default function MerchantLayout({ children, title }: any) {

    return (
        <main className="md:flex h-screen">
            {/* Sidebar */}
            <div className="hidden md:flex">
                <Sidebar />
            </div>

            {/* Content Section */}
            <section className="w-full h-screen overflow-y-auto bg-[#F1F2FA]">
                {/* Navbar */}
                <Navbar />

                {/* Actual Page Content */}
                <div className="">
                    {children}
                </div>
            </section>
        </main>
    );
}
