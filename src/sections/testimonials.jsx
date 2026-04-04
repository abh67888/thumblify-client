import SectionTitle from "../components/section-title";
import { motion } from "framer-motion";

export default function Testimonials() {
    const data = [
        {
            review: "This tool is a game-changer! My CTR jumped from 3% to 9% in just one week. The AI styles are incredibly on-point.",
            name: "Richard Nelson",
            about: "Tech Creator",
            image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
        },
        {
            review: "I used to spend 2 hours on every thumbnail. Now it takes me 20 seconds. The quality is better than what I was doing manually!",
            name: "Sophia Martinez",
            about: "Lifestyle Vlogger",
            image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
        },
        {
            review: "Absolutely love the customization options. I can match my brand colors perfectly every time. A must-have for all creators.",
            name: "Ethan Roberts",
            about: "Education Channel",
            image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60",
        },
        {
            review: "Clean, professional, and fast. This is the only AI tool I use daily now. It's actually designed for YouTubers.",
            name: "Isabella Kim",
            about: "Gaming Streamer",
            image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60",
        },
        {
            review: "The prompt-to-image logic is scary good. It knows exactly what makes a clickable thumbnail for any niche.",
            name: "Liam Johnson",
            about: "Review Channel",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop",
        },
        {
            review: "Finally, an AI tool that doesn't look like generic stock photos. These thumbnails feel alive and custom-made.",
            name: "Ava Patel",
            about: "Chef & Vlogger",
            image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/userImage/userImage1.png",
        },
        {
            review: "The dynamic range of these styles is exactly what my vlog needed. Went from 10k to 50k views in a month!",
            name: "Alex Rivera",
            about: "Travel Blogger",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
        },
        {
            review: "I was skeptical about AI thumbnails, but this tool actually understands visual psychology.",
            name: "Marcus Chen",
            about: "FinTech YouTuber",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200",
        },
        {
            review: "Finally, I can stop hiring expensive designers. The results are indistinguishable from professional work.",
            name: "Sarah Jenkins",
            about: "Fitness Coach",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
        },
        {
            review: "The interface is so smooth. My entire workflow is now 5x faster. Highly recommend for any serious creator.",
            name: "David Wilson",
            about: "Crypto Analyst",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
        },
    ];

    // Duplicate the data to ensure a seamless infinite loop
    const doubledData = [...data, ...data];

    return (
        <section className="mt-32 flex flex-col items-center overflow-hidden">
            <SectionTitle
                title="What Our Creators Say"
                description="Join 10,000+ YouTubers who are already using Thumblify to dominate the algorithm."
            />
            
            {/* Infinite Marquee Container */}
            <div className="relative mt-12 w-full flex overflow-hidden group">
                {/* Gradient Fades for Smooth Edges */}
                <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

                <motion.div
                    className="flex gap-6 py-4 animate-marquee"
                    initial={{ x: 0 }}
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 35,
                        ease: "linear",
                        repeat: Infinity
                    }}
                >
                    {doubledData.map((item, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-[400px] space-y-5 rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-semibold text-white">{item.name}</h4>
                                    <p className="text-xs text-pink-400 font-medium uppercase tracking-wider">{item.about}</p>
                                </div>
                                <img
                                    className="size-12 rounded-full border-2 border-pink-500/30"
                                    src={item.image}
                                    alt={item.name}
                                />
                            </div>
                            <p className="text-gray-200 text-sm italic leading-relaxed">
                                “{item.review}”
                            </p>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="size-4 text-yellow-500 fill-yellow-500" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
            
            <style dangerouslySetInnerHTML={{ __html: `
                .group:hover .animate-marquee {
                    animation-play-state: paused;
                }
            ` }} />
        </section>
    );
}



