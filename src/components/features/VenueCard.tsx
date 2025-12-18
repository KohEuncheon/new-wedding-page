import Link from "next/link";
import { Star, Heart } from "lucide-react";
import type { Venue } from "@/lib/mockData";

interface VenueCardProps {
    venue: Venue;
}

export function VenueCard({ venue }: VenueCardProps) {
    return (
        <Link href={`/venues/${venue.id}`} className="group block">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-200">
                <img
                    src={venue.imageUrl}
                    alt={venue.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                    <Heart className="text-white hover:fill-rose-500 hover:text-rose-500 transition" />
                </div>
            </div>
            <div className="mt-3">
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-lg truncate pr-2">{venue.name}</h3>
                    <div className="flex items-center gap-1 text-sm">
                        <Star size={14} className="fill-black" />
                        <span>{venue.rating}</span>
                    </div>
                </div>
                <p className="text-gray-500 text-sm">{venue.location}</p>
                <p className="text-gray-500 text-sm">{venue.type} • {venue.capacity} guests</p>
                <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-semibold">₩{venue.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-900">est.</span>
                </div>
            </div>
        </Link>
    );
}
