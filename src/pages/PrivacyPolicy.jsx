import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "lucide-react";

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen py-20 bg-black text-white">
            <div className="max-w-4xl mx-auto px-6">
                <Link to="/" className="inline-flex items-center gap-2 text-pink-500 hover:text-pink-400 mb-8 transition">
                    <ArrowLeftIcon className="size-4" />
                    Back to App
                </Link>
                
                <motion.h1 
                    className="text-4xl md:text-5xl font-bold mb-10 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    Privacy Policy
                </motion.h1>

                <div className="space-y-8 text-gray-300 leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
                        <p>Welcome to Thumblify. We respect your privacy and are committed to protecting your personal data. This policy explains how we handle your information when you use our AI Thumbnail Generator.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">2. Data We Collect</h2>
                        <p>When you register, we collect your name, email address, and hashed password. We also store your generated thumbnails and the prompts you use to create them.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use AI</h2>
                        <p>Our generator utilizes third-party AI models (Pollinations.ai and Gemini). While your prompts are sent to these services to generate visuals, we do not sell your personal data to them.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">4. Storage & Security</h2>
                        <p>Your thumbnail history is stored securely in our MongoDB database. You have the right to request deletion of your account and associated data at any time.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">5. Contact</h2>
                        <p>If you have questions about this policy, please contact us at support@thumblify.com.</p>
                    </section>
                </div>
            </div>
        </div>
    );
}
