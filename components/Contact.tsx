"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
        window.location.href = `mailto:naurahalyarahmah05@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    };
    return (
        <section id="contact" className="bg-black pt-24 pb-12 relative overflow-hidden">
            {/* Big Text Background */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-none opacity-5 pointer-events-none select-none">
                <span className="text-[20vw] font-black text-white whitespace-nowrap">
                    LET'S TALK
                </span>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    <div>
                        <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
                            GET IN <br />
                            <span className="text-orange-600">TOUCH</span>
                        </h2>
                        <p className="text-zinc-400 text-lg mb-8 max-w-md">
                            Have a project in mind? Looking for a developer who can bring your vision to life?
                            Let's create something extraordinary together.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-zinc-300 group cursor-pointer hover:text-orange-500 transition-colors">
                                <div className="w-12 h-12 border border-zinc-800 flex items-center justify-center group-hover:border-orange-500 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <span className="text-xl font-mono">naurahalyarahmah05@gmail.com</span>
                            </div>

                            <div className="flex items-center gap-4 text-zinc-300 group cursor-pointer hover:text-orange-500 transition-colors">
                                <div className="w-12 h-12 border border-zinc-800 flex items-center justify-center group-hover:border-orange-500 transition-colors">
                                    <Phone size={20} />
                                </div>
                                <span className="text-xl font-mono">+62 877 9902 8420</span>
                            </div>

                            <div className="flex items-center gap-4 text-zinc-300 group cursor-pointer hover:text-orange-500 transition-colors">
                                <div className="w-12 h-12 border border-zinc-800 flex items-center justify-center group-hover:border-orange-500 transition-colors">
                                    <MapPin size={20} />
                                </div>
                                <span className="text-xl font-mono">Medan, Indonesia</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-zinc-900/50 p-8 border border-zinc-800 backdrop-blur-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase">Your Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-black border border-zinc-800 p-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase">Your Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-black border border-zinc-800 p-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                                    placeholder="jane@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase">Message</label>
                                <textarea
                                    rows={4}
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-black border border-zinc-800 p-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                                    placeholder="Write your message here..."
                                />
                            </div>
                            <button type="submit" className="w-full bg-orange-600 text-white font-bold py-4 hover:bg-orange-700 transition-colors uppercase tracking-widest">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm font-mono">
                    <p>&copy; 2024 NAURAH. All Rights Reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">GITHUB</a>
                        <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
                        <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
