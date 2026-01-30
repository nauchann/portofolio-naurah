"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";

const projects = [
    {
        title: "APOTEK PELANGI",
        category: "Information System",
        description: "A dynamic Single Page Application (SPA) using React.js with modular component-based architecture. Features responsive pixel-perfect design and smooth interactive UI elements.",
        tech: ["Frontend", "Next.js", "Tailwind CSS"],
        image: "/api/placeholder/600/400",
        link: "https://github.com/RaplesWojtyla/apotek-pelangi"
    },
    {
        title: "WEBGIS DPMPTSP",
        category: "Geographic Information System",
        description: "Interactive GIS platform to visualize provincial investment and licensing data. Features spatial data analysis and optimized client-side rendering for large datasets.",
        tech: ["Frontend", "WebGIS", "Next.js"],
        image: "/api/placeholder/600/400",
        link: "https://github.com/RaplesWojtyla/WebGIS-DPMPTSP-Provsu"
    },
    {
        title: "VOLUNITE APP",
        category: "Mobile Application",
        description: "Cross-platform mobile app for volunteering community built with Flutter. Integrated with a Laravel backend API for full development lifecycle management.",
        tech: ["Flutter", "Laravel"],
        image: "/api/placeholder/600/400",
        link: "https://github.com/Mayadi21/volunite"
    },
    {
        title: "BIDAN MAHANUM",
        category: "Management System",
        description: "Comprehensive Clinical Information System to digitize medical records and inventory. Streamlined patient data management and automated stock reporting.",
        tech: ["Fullstack", "Web App"],
        image: "/api/placeholder/600/400",
        link: "https://github.com/Mayadi21/bidan-mahanum"
    }
];

export default function ProjectsPage() {
    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <main className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-white">
            <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

            <section className="pt-32 pb-24 px-4 relative">
                {/* Thread Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none"></div>

                <div className="container mx-auto relative z-10">
                    <div className="mb-12">
                        <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-orange-500 transition-colors mb-6 group">
                            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="font-mono text-sm">BACK TO HOME</span>
                        </Link>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-black text-white tracking-tighter"
                        >
                            PROJECT <span className="text-zinc-800 text-stroke-white">ARCHIVES</span>
                        </motion.h1>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-16">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <Link href={project.link} className="block">
                                    <div className="relative overflow-hidden bg-zinc-900 border border-zinc-800 aspect-video mb-6 cursor-pointer">
                                        <div className="absolute inset-0 bg-zinc-800/50 group-hover:bg-transparent transition-colors duration-500"></div>
                                        {/* Image Placeholder */}
                                        <div className="w-full h-full bg-linear-to-br from-zinc-800 to-zinc-900 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                                            <div className="text-zinc-700 font-black text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
                                                {project.title.split(' ')[0]}
                                            </div>
                                        </div>

                                        {/* Overlay Actions */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="flex gap-4">
                                                <button className="p-3 bg-white text-black rounded-full hover:bg-orange-500 hover:text-white transition-colors">
                                                    <Github size={20} />
                                                </button>
                                                <button className="p-3 bg-white text-black rounded-full hover:bg-orange-500 hover:text-white transition-colors">
                                                    <ExternalLink size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </Link>

                                <div className="flex justify-between items-start">
                                    <div>
                                        <Link href={project.link}>
                                            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                                                {project.title}
                                            </h3>
                                        </Link>
                                        <p className="text-zinc-400 text-sm mb-4 max-w-md">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((t, i) => (
                                                <span key={i} className="text-xs font-mono text-zinc-500 border border-zinc-800 px-2 py-1">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="hidden md:block text-right">
                                        <span className="text-xs font-mono text-orange-500 block mb-1">CATEGORY</span>
                                        <span className="text-zinc-300 font-bold">{project.category}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
