import Link from "next/link";
import { Search, Globe, Menu, CircleUserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <header className="fixed top-0 w-full z-50 bg-white border-b shadow-sm">
            <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-rose-500 font-bold text-2xl hidden md:block">WeddingHall</span>
                    {/* Mobile Icon Logo could go here */}
                </Link>

                {/* Search Bar */}
                <div className="hidden md:flex items-center border rounded-full px-4 py-2.5 shadow-sm hover:shadow-md transition cursor-pointer gap-4 divide-x">
                    <div className="px-2 font-medium text-sm">Anywhere</div>
                    <div className="px-2 font-medium text-sm">Any week</div>
                    <div className="px-2 text-gray-400 text-sm font-light flex items-center gap-2">
                        Add guests
                        <div className="bg-rose-500 rounded-full p-2 text-white">
                            <Search size={14} strokeWidth={3} />
                        </div>
                    </div>
                </div>

                {/* User Menu */}
                <div className="flex items-center gap-2">
                    <Button variant="ghost" className="rounded-full font-medium text-sm">
                        Wed your home
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <Globe size={18} />
                    </Button>

                    <div className="flex items-center gap-2 border rounded-full p-1 pl-3 hover:shadow-md transition cursor-pointer ml-1">
                        <Menu size={18} />
                        <CircleUserRound size={30} className="text-gray-500" />
                    </div>
                </div>
            </div>
        </header>
    );
}
