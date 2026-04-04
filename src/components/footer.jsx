import { GithubIcon, LinkedinIcon, TwitterIcon, HeartIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const sections = [
    {
      title: "Product",
      links: [
        { name: "Home", href: "/" },
        { name: "Generate", href: "/generate" },
        { name: "My Generations", href: "/my-generations" },
        { name: "Pricing", href: "/#pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "/#about" },
        { name: "Contact", href: "/#contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms-of-service" },
      ],
    },
  ];

  return (
    <motion.footer
      className="relative mt-40 pb-12 px-6 md:px-16 lg:px-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Outer Container */}
      <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
        {/* Gradient Glow Border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 pointer-events-none"></div>

        <div className="relative py-12 px-6 md:px-12">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            
            {/* Logo + Description */}
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center border border-white/10">
                  <span className="text-2xl font-bold">T</span>
                </div>

                <div>
                  <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                    Thumblify
                  </span>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">AI Generator</p>
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                Dominate the YouTube algorithm with AI-powered thumbnails that demand clicks. Designed for creators who refuse to settle for average.
              </p>
            </div>

            {/* Link Sections */}
            {sections.map((section, index) => (
              <div key={index}>
                <h3 className="font-semibold mb-6 text-white text-sm uppercase tracking-wider">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-pink-400 transition-colors duration-300"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center gap-2 text-sm text-gray-400">
              <p>© {new Date().getFullYear()} Thumblify Inc.</p>
              <span className="hidden md:block text-white/20">|</span>
              <p className="flex items-center gap-1">
                Made for creators with 
                <HeartIcon className="size-3.5 text-pink-500 fill-pink-500 animate-pulse" />
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: TwitterIcon, label: 'Twitter' },
                { icon: GithubIcon, label: 'Github' },
                { icon: LinkedinIcon, label: 'LinkedIn' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href="#"
                  aria-label={social.label}
                  className="size-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-pink-500/50 hover:bg-white/5 transition-all duration-300"
                >
                  <social.icon className="size-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
