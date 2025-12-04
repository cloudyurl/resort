import { motion } from "framer-motion";

export const Hero = () => {
    return (
        <div className="relative h-[100dvh] w-full max-w-[100vw] overflow-hidden">
            {/* Background Image */}
            <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "easeOut" }}
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1531969179221-3946e6b5a5e7?q=80&w=2070&auto=format&fit=crop")', // Misty hills landscape
                }}
            >
                <div className="absolute inset-0 bg-black/30" /> {/* Overlay */}
            </motion.div>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4 sm:px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-4 sm:mb-6 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight font-serif"
                >
                    The Nilgiri Collection
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mb-6 sm:mb-8 max-w-md sm:max-w-2xl text-base sm:text-lg md:text-xl lg:text-2xl font-light tracking-wide text-gray-100"
                >
                    Escape to the Blue Mountains. Discover serenity amidst rolling tea gardens and misty peaks.
                </motion.p>
                {/* <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex gap-4"
                >
                    <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 rounded-full transition-all duration-300 hover:scale-105">
                        Explore Collection
                    </Button>
                </motion.div> */}
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
            >
                <svg
                    className="h-8 w-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </motion.div>
        </div>
    );
};
