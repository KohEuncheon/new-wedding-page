import { venuse } from "@/lib/mockData";
import { VenueCard } from "@/components/features/VenueCard";
import { Button } from "@/components/ui/button";

export default function Home() {
  const categories = [
    "All", "Hotel", "Convention", "Chapel", "House", "Garden"
  ];

  return (
    <div className="container mx-auto px-4 md:px-8">
      {/* Categories Bar */}
      <div className="flex gap-4 overflow-x-auto pb-4 pt-2 no-scrollbar mb-6 border-b">
        {categories.map((cat, idx) => (
          <Button
            key={cat}
            variant={idx === 0 ? "default" : "ghost"}
            className={`rounded-full flex-shrink-0 ${idx === 0 ? 'bg-black hover:bg-black/90' : 'text-gray-500 hover:text-black'}`}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Venues Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
        {venuse.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
        {/* Duplicate for demo purposes to fill grid */}
        {venuse.map((venue) => (
          <VenueCard key={`${venue.id}-dup`} venue={{ ...venue, id: `${venue.id}-dup` }} />
        ))}
      </div>
    </div>
  );
}
