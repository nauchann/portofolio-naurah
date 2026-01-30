"use client";

import { motion } from "framer-motion";

const About = () => {
    return (
        <section id="about" className="py-24 bg-zinc-950 text-white relative border-t border-zinc-900">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
                            WHO <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-600">I AM</span>
                        </h2>

                        <div className="space-y-6 text-lg text-zinc-400 leading-relaxed font-light">
                            <p>
                                I'm Naurah, a Junior Information Technology student at Universitas Sumatera Utara with a strong focus on continuous learning and self-development.
                                I combine technical expertise in React, Flutter, and Laravel with a creative approach to problem-solving.
                            </p>
                            <p>
                                With over 2 years of organizational and volunteer experience, I am committed to delivering positive impact through technology.
                                I am open to diverse opportunities and ready to tackle new challenges in web and mobile development.
                            </p>
                        </div>

                        <div className="mt-12 grid grid-cols-3 gap-6">
                            {[
                                { label: "Projects", value: "4+" },
                                { label: "Experience", value: "2+ Yrs" },
                                { label: "GPA", value: "3.83" }
                            ].map((stat, index) => (
                                <div key={index} className="border border-zinc-800 p-4 hover:border-orange-500 transition-colors cursor-default">
                                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-sm text-zinc-500 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="relative z-10 p-1 bg-linear-to-br from-orange-500 to-transparent">
                            <div className="bg-zinc-900 p-8 h-full min-h-[400px] flex flex-col relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <h3 className="text-9xl font-black rotate-90 origin-top-right text-white">EDU</h3>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                        <div className="w-2 h-8 bg-orange-500"></div>
                                        EDUCATION
                                    </h3>
                                    <ul className="space-y-4 text-zinc-400">
                                        <li className="border-l-2 border-zinc-700 pl-4">
                                            <span className="text-orange-500 font-mono text-xs block mb-1">2023 - Present</span>
                                            <strong className="text-white block">Universitas Sumatera Utara</strong>
                                            <span className="text-sm">Bachelor's in Information Technology</span>
                                        </li>
                                        <li className="border-l-2 border-zinc-700 pl-4">
                                            <span className="text-orange-500 font-mono text-xs block mb-1">2020 - 2023</span>
                                            <strong className="text-white block">SMA Negeri 3 Medan</strong>
                                            <span className="text-sm">Natural Sciences</span>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                        <div className="w-2 h-8 bg-orange-500"></div>
                                        EXPERIENCE
                                    </h3>
                                    <ul className="space-y-4 text-zinc-400">
                                        <li className="border-l-2 border-zinc-700 pl-4">
                                            <span className="text-orange-500 font-mono text-xs block mb-1">Jul 2025 - Present</span>
                                            <strong className="text-white block">HIMATIF USU</strong>
                                            <span className="text-sm">Secretary General</span>
                                        </li>
                                        <li className="border-l-2 border-zinc-700 pl-4">
                                            <span className="text-orange-500 font-mono text-xs block mb-1">Jun 2024 - Jun 2025</span>
                                            <strong className="text-white block">HIMATIF USU</strong>
                                            <span className="text-sm">Secretary of Sports and Arts Division</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Background Accent */}
                        <div className="absolute -bottom-4 -right-4 w-full h-full border border-zinc-800 z-0"></div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
