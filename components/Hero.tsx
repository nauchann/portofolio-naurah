"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Terminal, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import NextImage from "next/image";

const Hero = () => {
    const [text, setText] = useState("");
    const fullText = "FULL STACK DEVELOPER_";

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 pt-16">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

            {/* Radial Gradient overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_-30%,#ea580c15,transparent)]"></div>

            <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-left"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <span className="px-3 py-1 text-xs font-mono font-bold text-orange-500 border border-orange-500/30 bg-orange-500/10 tracking-wider">
                            EST. 2021
                        </span>
                        <span className="h-px flex-1 bg-linear-to-r from-orange-500/50 to-transparent"></span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-4 leading-none">
                        NAURAH
                        <span className="block text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-500">
                            ALYA R.
                        </span>
                    </h1>

                    <div className="h-8 md:h-12 mb-6">
                        <p className="font-mono text-xl md:text-2xl text-zinc-400">
                            {text} <span className="animate-pulse text-orange-500">|</span>
                        </p>
                    </div>

                    <p className="text-zinc-400 text-lg max-w-lg mb-8 leading-relaxed border-l-2 border-orange-500 pl-4">
                        Junior Information Technology student with over 2 years of experience.
                        Passionate problem solver utilizing algorithms and data structures to deliver positive impact.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative px-8 py-3 bg-orange-600 text-white font-bold tracking-wide overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 transform skew-y-12 origin-bottom"></div>
                            <span className="relative flex items-center gap-2">
                                VIEW WORK <ArrowRight size={18} />
                            </span>
                        </motion.a>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 border border-zinc-700 text-zinc-300 font-bold hover:border-orange-500 hover:text-orange-500 transition-colors"
                        >
                            CONTACT ME
                        </motion.a>
                    </div>
                </motion.div>

                {/* Right Content - Abstract Tech Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    <div className="relative w-full aspect-square max-w-lg mx-auto">
                        <div className="absolute inset-0 border border-zinc-800 rotate-45 transform origin-center"></div>
                        <div className="absolute inset-4 border border-zinc-800 -rotate-12 transform origin-center"></div>
                        <div className="absolute inset-12 border-2 border-orange-500/20 rotate-0 transform origin-center animate-spin-slow"></div>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative w-80 h-80 rounded-full border-4 border-zinc-800 p-2 shadow-2xl shadow-orange-500/20 overflow-hidden bg-zinc-900">
                                <img
                                    src="/profile-pic.png"
                                    alt="Naurah Alya Rahmah"
                                    className="object-cover rounded-full transition-all duration-500"
                                />
                            </div>
                        </div>

                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-10 right-10 bg-zinc-900 p-4 border border-zinc-700 shadow-xl"
                        >
                            <Zap className="text-yellow-500" />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-20 left-10 bg-zinc-900 p-4 border border-zinc-700 shadow-xl"
                        >
                            <Code className="text-blue-500" />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
