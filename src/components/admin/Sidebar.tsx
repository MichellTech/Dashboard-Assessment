"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import { TbUsersGroup, TbUserStar } from "react-icons/tb";
import { GrAnnounce, GrLogout } from "react-icons/gr";
import { VscFeedback } from "react-icons/vsc";
import { RxDashboard } from "react-icons/rx";
import { FiUsers } from "react-icons/fi";
import { LuCircleUser } from "react-icons/lu";
import { PiBuildingsLight } from "react-icons/pi";
import { CiSettings, CiShop } from "react-icons/ci";



const menuItems = [
    { path: "/admin/dashboard", label: "Dashboard", icon: RxDashboard },
    { path: "/admin/employees", label: "Employees", icon: FiUsers },
    { path: "/admin/department", label: "Department", icon: LuCircleUser },
    { path: "/admin/jobs", label: "Jobs", icon: PiBuildingsLight },
    { path: "/admin/shop", label: "Shop", icon: CiShop },
    { path: "/admin/settings", label: "Settings", icon: CiSettings },


];

export default function AdminSidebar() {
    const router = useRouter();

    const [activeTop, setActiveTop] = useState(0);
    const [activeWidth, setActiveWidth] = useState(0);
    const [activeLeft, setActiveLeft] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const links = containerRef.current.querySelectorAll("[data-link]");
        let found = false;

        links.forEach((link) => {
            const el = link as HTMLElement;
            if (router.pathname.includes(el.dataset.link!)) {
                setActiveTop(el.offsetTop);
                setActiveWidth(el.offsetWidth);
                setActiveLeft(el.offsetLeft);
                found = true;
            }
        });

        // Default highlight to first item if no match
        if (!found && links.length > 0) {
            const firstEl = links[0] as HTMLElement;
            setActiveTop(firstEl.offsetTop);
            setActiveWidth(firstEl.offsetWidth);
            setActiveLeft(firstEl.offsetLeft);
        }
    }, [router.pathname]);



    return (
        <main
            className="relative bg-primary w-max h-screen px-4 xl:px-6 py-6 gap-14 flex flex-col justify-between overflow-y-auto"

        >
            <div className="flex flex-col space-y-5">


                {/* Menu Links */}
                <div ref={containerRef} className="relative  space-y-3 font-sans">
                    {/* Floating Highlight */}
                    <div
                        className="absolute rounded-lg bg-[#667F01]  h-10 transition-all duration-300 ease-in-out"
                        style={{
                            top: activeTop,
                            left: activeLeft,
                            width: activeWidth,
                        }}
                    ></div>

                    {menuItems.slice(0, 1).map(({ path, label, icon: Icon }) => {
                        const isActive = router.pathname.includes(path);
                        return (
                            <Link
                                key={path}
                                href={path}
                                data-link={path}
                                className={`relative flex items-center gap-2 px-4 py-2 xl:px-6 rounded-md cursor-pointer transition-all duration-300 
                ${isActive
                                        ? "text-white font-semibold drop-shadow-md"
                                        : "text-white/70 hover:text-white hover:bg-white/10 hover:scale-[1.03]"
                                    }`}
                            >
                                <Icon className="text-lg lg:text-xl" />
                                <span className="text-sm lg:text-base">{label}</span>
                            </Link>
                        );
                    })}

                    <p className="text-white/40 text-xs uppercase tracking-widest px-4 xl:px-6 pt-1">Menu</p>

                    {menuItems.slice(1).map(({ path, label, icon: Icon }) => {
                        const isActive = router.pathname.includes(path);
                        return (
                            <Link
                                key={path}
                                href={path}
                                data-link={path}
                                className={`relative flex items-center gap-2 px-4 py-2 xl:px-6 rounded-md cursor-pointer transition-all duration-300 
                ${isActive
                                        ? "text-white font-semibold drop-shadow-md"
                                        : "text-white/70 hover:text-white hover:bg-white/10 hover:scale-[1.03]"
                                    }`}
                            >
                                <Icon className="text-lg lg:text-xl" />
                                <span className="text-sm lg:text-base">{label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>



        </main>
    );
}
