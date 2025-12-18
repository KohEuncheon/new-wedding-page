export interface Venue {
    id: string;
    name: string;
    location: string;
    price: number;
    rating: number;
    imageUrl: string;
    capacity: number;
    type: string;
}

export const venuse: Venue[] = [
    {
        id: "1",
        name: "Grand Palace Hotel",
        location: "Gangnam, Seoul",
        price: 5000000,
        rating: 4.8,
        imageUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2698&auto=format&fit=crop",
        capacity: 300,
        type: "Hotel",
    },
    {
        id: "2",
        name: "Secret Garden Hall",
        location: "Seongsu, Seoul",
        price: 3500000,
        rating: 4.5,
        imageUrl: "https://images.unsplash.com/photo-1519225427186-686869fb9a55?q=80&w=2070&auto=format&fit=crop",
        capacity: 150,
        type: "Garden",
    },
    {
        id: "3",
        name: "Skyview Convention",
        location: "Yeouido, Seoul",
        price: 4200000,
        rating: 4.7,
        imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
        capacity: 500,
        type: "Convention",
    },
    {
        id: "4",
        name: "Ocean Breeze Chapel",
        location: "Haeundae, Busan",
        price: 3000000,
        rating: 4.9,
        imageUrl: "https://images.unsplash.com/photo-1544550285-f813152fb2fd?q=80&w=2070&auto=format&fit=crop",
        capacity: 100,
        type: "Chapel",
    },
    {
        id: "5",
        name: "Forest House",
        location: "Gapyeong, Gyeonggi",
        price: 2500000,
        rating: 4.6,
        imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop",
        capacity: 80,
        type: "House",
    },
];
