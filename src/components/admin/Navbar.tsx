"use client";
import Image from "next/image";
import { IoSearchOutline } from "react-icons/io5";
import { BsBell, BsChatSquareText } from "react-icons/bs";
import { HiMenu } from "react-icons/hi";

interface NavbarProps {
    onMenuToggle?: () => void;
}

const Navbar = ({ onMenuToggle }: NavbarProps) => {

    return (
        <nav className="w-full flex items-center justify-between md:justify-end px-4 md:px-6 py-4 bg-white border-b border-gray-200 sticky top-0 z-30">

            {/* Hamburger — mobile only */}
            <button
                onClick={onMenuToggle}
                className="flex md:hidden items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Open menu"
            >
                <HiMenu className="text-primary text-2xl" />
            </button>




            <div className="flex items-center  gap-4">

                {/* Search */}
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-40 sm:w-48 md:w-64 xl:w-96">
                    <IoSearchOutline className="text-gray-400 text-base shrink-0" />
                    <input
                        type="text"
                        placeholder="Search by Cargo, Shipping..."
                        className="bg-transparent text-sm text-gray-600 placeholder-gray-400 outline-none w-full"
                    />
                    <span className="text-[10px] text-gray-400 border border-gray-300 rounded px-1 py-0.5 font-mono shrink-0">⌘ K</span>
                </div>

                {/* Notification Bell */}
                <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <BsBell className="text-gray-500 text-lg" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
                </button>

                {/* Chat */}
                <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <BsChatSquareText className="text-gray-500 text-lg" />
                </button>

                {/* Divider */}
                <div className="w-px h-8 bg-gray-200" />

                {/* Avatar  */}
                <div className="relative">
                    <button

                        className="flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                        <Image
                            src="/images/avatar.jpeg"
                            alt="Admin avatar"
                            width={36}
                            height={36}
                            className="rounded-full object-cover w-9 h-9 ring-2 ring-primary/30"
                        />

                    </button>


                </div>
            </div>
        </nav>
    );
};

export default Navbar;
