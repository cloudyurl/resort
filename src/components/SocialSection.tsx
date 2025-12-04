import { socialLinks } from "../data/resorts";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

export const SocialSection = () => {
    return (
        <section className="py-24 bg-stone-50">
            <div className="container mx-auto px-4 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl font-serif font-bold mb-4"
                >
                    Moments in the Mist
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-muted-foreground mb-12 max-w-2xl mx-auto"
                >
                    Capture the magic of the mountains. Share your tea garden memories with us using #NilgiriEscapes.
                </motion.p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {socialLinks.map((link, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                        >
                            <div className="relative aspect-square overflow-hidden">
                                <img
                                    src={link.imageUrl}
                                    alt={link.username}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-4 flex flex-col items-center justify-center bg-stone-50">
                                <h3 className="font-semibold text-lg mb-2 text-stone-800">{link.username}</h3>
                                <Button variant="outline" size="sm" className="rounded-full w-full border-stone-300 hover:bg-stone-200 hover:text-stone-900" asChild>
                                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                                        View Profile
                                    </a>
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
