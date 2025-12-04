import { socialLinks } from "../data/resorts";
import { Instagram } from "lucide-react";
import { Button } from "./ui/button";

export const SocialSection = () => {
    return (
        <section className="py-24 bg-stone-50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-serif font-bold mb-4">Follow Our Journey</h2>
                <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Join our community of travelers and dreamers. Share your moments with us using #LuxeSerenity.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {socialLinks.map((link, index) => (
                        <div
                            key={index}
                            className="group relative aspect-square overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl"
                        >
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 p-6 transition-colors group-hover:bg-white">
                                <Instagram className="h-12 w-12 mb-4 text-pink-600 transition-transform group-hover:scale-110" />
                                <h3 className="font-semibold text-lg mb-2">{link.username}</h3>
                                <Button variant="outline" className="rounded-full mt-2" asChild>
                                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                                        View Profile
                                    </a>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
