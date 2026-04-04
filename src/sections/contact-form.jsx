// import SectionTitle from "../components/section-title";
// import { MailIcon, MessageSquareIcon, UserIcon } from "lucide-react";
// import { motion } from "framer-motion";
// import { useState } from "react";
// import axios from "axios";


// export default function ContactForm() {
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         message: ""
//     });
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [submitStatus, setSubmitStatus] = useState(null);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value
//         }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setIsSubmitting(true);
        
//         // Simulate API call
//         // setTimeout(() => {
//         //     console.log("Form submitted:", formData);
//         //     setIsSubmitting(false);
//         //     setSubmitStatus({
//         //         type: "success",
//         //         message: "Your message has been sent successfully! We'll get back to you soon."
//         //     });
            
//         //     // Reset form
//         //     setFormData({
//         //         name: "",
//         //         email: "",
//         //         message: ""
//         //     });
            
//         //     // Clear success message after 5 seconds
//         //     setTimeout(() => {
//         //         setSubmitStatus(null);
//         //     }, 5000);
//         // }, 1500);
//         try {
//   const response = await axios.post(
//     "http://localhost:5000/api/contact",
//     formData
//   );

//   setSubmitStatus({
//     type: "success",
//     message: "Your message has been sent successfully!"
//   });

//   setFormData({
//     name: "",
//     email: "",
//     message: ""
//   });

// } catch (error) {
//   setSubmitStatus({
//     type: "error",
//     message: "Failed to send message"
//   });
// }

//     };

//     return (
//         // <section className="mt-32">
//         <section id="contact" className="mt-32">   {/* Add id here */}
//             <SectionTitle
//                 title="Get in Touch"
//                 description="Have questions or need assistance? Reach out to our team and we'll respond promptly."
//             />

//             <div className="flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto mt-12 px-4">
//                 {/* Contact Information */}
//                 <motion.div 
//                     className="flex-1 space-y-8"
//                     initial={{ x: -50, opacity: 0 }}
//                     whileInView={{ x: 0, opacity: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
//                 >
//                     <div className="glass rounded-xl p-6">
//                         <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                        
//                         <div className="space-y-6">
//                             <div className="flex items-start gap-4">
//                                 <div className="glass p-3 rounded-lg">
//                                     <MailIcon className="size-5" />
//                                 </div>
//                                 <div>
//                                     <h4 className="font-medium">Email</h4>
//                                     <p className="text-gray-200 text-sm mt-1">support@prebuiltui.com</p>
//                                 </div>
//                             </div>
                            
//                             <div className="flex items-start gap-4">
//                                 <div className="glass p-3 rounded-lg">
//                                     <MessageSquareIcon className="size-5" />
//                                 </div>
//                                 <div>
//                                     <h4 className="font-medium">Support Hours</h4>
//                                     <p className="text-gray-200 text-sm mt-1">Mon-Fri: 9AM-6PM EST</p>
//                                     <p className="text-gray-200 text-sm">Response within 24 hours</p>
//                                 </div>
//                             </div>
                            
//                             <div className="flex items-start gap-4">
//                                 <div className="glass p-3 rounded-lg">
//                                     <UserIcon className="size-5" />
//                                 </div>
//                                 <div>
//                                     <h4 className="font-medium">Priority Support</h4>
//                                     <p className="text-gray-200 text-sm mt-1">Enterprise customers receive dedicated support</p>
//                                 </div>
//                             </div>
//                         </div>
                        
//                         <div className="mt-8 pt-6 border-t border-white/20">
//                             <p className="text-sm text-gray-300">
//                                 Need immediate assistance? Check our comprehensive documentation or join our community forum for quick answers.
//                             </p>
//                         </div>
//                     </div>
//                 </motion.div>

//                 {/* Contact Form */}
//                 <motion.div 
//                     className="flex-1"
//                     initial={{ x: 50, opacity: 0 }}
//                     whileInView={{ x: 0, opacity: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1, delay: 0.1 }}
//                 >
//                     <div className="glass rounded-xl p-6 md:p-8">
//                         <h3 className="text-xl font-semibold mb-2">Send us a Message</h3>
//                         <p className="text-gray-200 mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>
                        
//                         <form onSubmit={handleSubmit} className="space-y-6">
//                             {/* Success Message */}
//                             {submitStatus?.type === "success" && (
//                                 <motion.div 
//                                     className="glass border-green-500/30 bg-green-500/10 p-4 rounded-lg"
//                                     initial={{ opacity: 0, y: -10 }}
//                                     animate={{ opacity: 1, y: 0 }}
//                                 >
//                                     <p className="text-green-400 text-sm">{submitStatus.message}</p>
//                                 </motion.div>
//                             )}
                            
//                             <div className="space-y-4">
//                                 <div>
//                                     <label htmlFor="name" className="block text-sm font-medium mb-2">
//                                         Full Name
//                                     </label>
//                                     <div className="relative">
//                                         <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
//                                         <input
//                                             type="text"
//                                             id="name"
//                                             name="name"
//                                             value={formData.name}
//                                             onChange={handleChange}
//                                             required
//                                             className="w-full glass pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 transition"
//                                             placeholder="John Doe"
//                                         />
//                                     </div>
//                                 </div>
                                
//                                 <div>
//                                     <label htmlFor="email" className="block text-sm font-medium mb-2">
//                                         Email Address
//                                     </label>
//                                     <div className="relative">
//                                         <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
//                                         <input
//                                             type="email"
//                                             id="email"
//                                             name="email"
//                                             value={formData.email}
//                                             onChange={handleChange}
//                                             required
//                                             className="w-full glass pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 transition"
//                                             placeholder="john@example.com"
//                                         />
//                                     </div>
//                                 </div>
                                
//                                 <div>
//                                     <label htmlFor="message" className="block text-sm font-medium mb-2">
//                                         Message
//                                     </label>
//                                     <textarea
//                                         id="message"
//                                         name="message"
//                                         value={formData.message}
//                                         onChange={handleChange}
//                                         required
//                                         rows={5}
//                                         className="w-full glass px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 transition resize-none"
//                                         placeholder="Tell us about your project, questions, or how we can help..."
//                                     />
//                                 </div>
//                             </div>
                            
//                             <button
//                                 type="submit"
//                                 disabled={isSubmitting}
//                                 className={`btn glass w-full py-3 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
//                             >
//                                 {isSubmitting ? (
//                                     <>
//                                         <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                                         Sending...
//                                     </>
//                                 ) : (
//                                     "Send Message"
//                                 )}
//                             </button>
                            
//                             <p className="text-xs text-gray-400 text-center">
//                                 By submitting this form, you agree to our Privacy Policy and Terms of Service.
//                             </p>
//                         </form>
//                     </div>
//                 </motion.div>
//             </div>
//         </section>
//     );
// }






import SectionTitle from "../components/section-title";
import { MailIcon, MessageSquareIcon, UserIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";
import { API_URL } from "../config/api";


export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

   const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
        await axios.post(`${API_URL}/contact`, formData);

        setSubmitStatus({
            type: "success",
            message: "Your message has been sent successfully!"
        });

        setFormData({
            name: "",
            email: "",
            message: ""
        });

    } catch (error) {
        console.log(error);
        setSubmitStatus({
            type: "error",
            message: "Failed to send message"
        });
    }

    setIsSubmitting(false);
};



    return (
        // <section className="mt-32">
        <section id="contact" className="mt-32">   {/* Add id here */}
            <SectionTitle
                title="Get in Touch"
                description="Have questions or need assistance? Reach out to our team and we'll respond promptly."
            />

            <div className="flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto mt-12 px-4">
                {/* Contact Information */}
                <motion.div 
                    className="flex-1 space-y-8"
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    <div className="glass rounded-xl p-6">
                        <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                        
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="glass p-3 rounded-lg">
                                    <MailIcon className="size-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <p className="text-gray-200 text-sm mt-1">support@prebuiltui.com</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-4">
                                <div className="glass p-3 rounded-lg">
                                    <MessageSquareIcon className="size-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Support Hours</h4>
                                    <p className="text-gray-200 text-sm mt-1">Mon-Fri: 9AM-6PM EST</p>
                                    <p className="text-gray-200 text-sm">Response within 24 hours</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-4">
                                <div className="glass p-3 rounded-lg">
                                    <UserIcon className="size-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Priority Support</h4>
                                    <p className="text-gray-200 text-sm mt-1">Enterprise customers receive dedicated support</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-8 pt-6 border-t border-white/20">
                            <p className="text-sm text-gray-300">
                                Need immediate assistance? Check our comprehensive documentation or join our community forum for quick answers.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div 
                    className="flex-1"
                    initial={{ x: 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1, delay: 0.1 }}
                >
                    <div className="glass rounded-xl p-6 md:p-8">
                        <h3 className="text-xl font-semibold mb-2">Send us a Message</h3>
                        <p className="text-gray-200 mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Success Message */}
                            {submitStatus?.type === "success" && (
                                <motion.div 
                                    className="glass border-green-500/30 bg-green-500/10 p-4 rounded-lg"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <p className="text-green-400 text-sm">{submitStatus.message}</p>
                                </motion.div>
                            )}
                            
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full glass pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 transition"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full glass pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 transition"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full glass px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 transition resize-none"
                                        placeholder="Have a custom request or a feature idea for our AI? Tell us here..."
                                    />
                                </div>
                            </div>
                            
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`btn glass w-full py-3 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Sending...
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </button>
                            
                            <p className="text-xs text-gray-400 text-center">
                                By submitting this form, you agree to our Privacy Policy and Terms of Service.
                            </p>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}