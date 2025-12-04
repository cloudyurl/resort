import { Resort } from "../data/resorts";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, Wifi, Coffee, Waves, Utensils } from "lucide-react";

interface ResortCardProps {
    resort: Resort;
}

export const ResortCard = ({ resort }: ResortCardProps) => {
    // Helper to map amenities to icons (simplified)
    const getIcon = (amenity: string) => {
        if (amenity.includes('Wifi')) return <Wifi className="h-4 w-4" />;
        if (amenity.includes('Coffee') || amenity.includes('Dining')) return <Utensils className="h-4 w-4" />;
        if (amenity.includes('Pool') || amenity.includes('Water')) return <Waves className="h-4 w-4" />;
        return <Coffee className="h-4 w-4" />; // Default
    };

    return (
        <Card className="group overflow-hidden border-none shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 bg-white/50 backdrop-blur-sm">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={resort.imageUrl}
                    alt={resort.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-black shadow-sm">
                    {resort.priceRange}
                </div>
            </div>

            <CardHeader className="pb-2">
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                    <MapPin className="h-4 w-4" />
                    <span>{resort.location}</span>
                </div>
                <h3 className="text-2xl font-bold font-serif leading-tight">{resort.name}</h3>
            </CardHeader>

            <CardContent>
                <p className="text-muted-foreground line-clamp-3 mb-4">
                    {resort.description}
                </p>
                <div className="flex flex-wrap gap-2">
                    {resort.amenities.slice(0, 3).map((amenity, index) => (
                        <span
                            key={index}
                            className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                        >
                            {getIcon(amenity)}
                            {amenity}
                        </span>
                    ))}
                </div>
            </CardContent>

            <CardFooter>
                <Button className="w-full rounded-full" asChild>
                    <a href={resort.bookingUrl}>Book Now</a>
                </Button>
            </CardFooter>
        </Card>
    );
};
