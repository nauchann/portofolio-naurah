"use client";

import { motion } from "framer-motion";
import {
    Code2,
    Database,
    Layout,
    Server,
    Settings,
    Smartphone
} from "lucide-react";

const skills = [
    {
        category: "Frontend",
        icon: <Layout size={32} />,
        items: ["React.js", "Next.js", "Flutter", "Tailwind CSS", "JavaScript", "Dart"],
    },
    {
        category: "Backend",
        icon: <Server size={32} />,
        items: ["Laravel", "PHP", "MySQL"],
    },
    {
        category: "Others",
        icon: <Settings size={32} />,
        items: ["Git/Github", "Beginner Data Analysis", "Graphic Design", "Excel/Word"],
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-black relative">
            <div className="container mx-auto px-4">

                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-6xl font-black text-white tracking-tighter uppercase"
                    >
                        Tech <span className="text-orange-600">Arsenal</span>
                    </motion.h2>
                    <div className="w-24 h-1 bg-orange-600 mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative bg-zinc-900 p-8 border border-zinc-800 hover:border-orange-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,88,12,0.15)]"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-orange-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                            <div className="mb-6 text-zinc-500 group-hover:text-orange-500 transition-colors">
                                {skill.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-6 font-mono">
                                {skill.category}
                            </h3>

                            <ul className="space-y-3">
                                {skill.items.map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-zinc-400 group-hover:text-zinc-200 transition-colors">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-sm"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-20 text-6xl font-black text-white transition-opacity select-none pointer-events-none">
                                0{index + 1}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
