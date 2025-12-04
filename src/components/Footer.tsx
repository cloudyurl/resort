import { Facebook, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
    return (
        <footer id="footer" className="bg-stone-900 text-stone-400 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-2xl font-serif text-white mb-4">The Nilgiri Collection</h2>
                        <p className="max-w-md">
                            Curating the finest stays in the Blue Mountains. Immerse yourself in the tranquility of nature.
                        </p>
                    </div>

                    {/* <div>
                        <h3 className="text-white font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2">
                            <li>contact@luxeserenity.com</li>
                            <li>+1 (555) 123-4567</li>
                            <li>123 Luxury Lane, Beverly Hills, CA</li>
                        </ul>
                    </div> */}

                    <div>
                        <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>
                </div>

                {/* <div className="border-t border-stone-800 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Luxe Serenity. All rights reserved.</p>
                </div> */}
            </div>
        </footer>
    );
};
