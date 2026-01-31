"use client";

import { motion } from 'framer-motion';
import { ExternalLink, Github, Calendar, Users, Database, Server, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image, { StaticImageData } from 'next/image';

export interface ProjectDetailsProps {
    title: string;
    subtitle: string;
    fullDescription: string;
    techStack: string[];
    features: string[];
    challenges: string[];
    improvements: string[];
    github: string;
    live: string;
    image: StaticImageData;
    category: string;
    timeline: string;
    primaryColor: string;
    stats: Array<{
        icon: React.ReactNode;
        label: string;
        value: string;
        color: string;
    }>;
}

export default function ProjectDetails({
    title,
    subtitle,
    fullDescription,
    techStack,
    features,
    challenges,
    improvements,
    github,
    live,
    image,
    category,
    timeline,
    primaryColor,
    stats
}: ProjectDetailsProps) {
    return (
        <div className="min-h-screen bg-cosmic-dark pt-20 pb-32">
            {/* Background Effects */}
            <div className="fixed inset-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${primaryColor}/5 via-transparent to-transparent`} />
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, rgba(108, 99, 255, 0.1) 0%, transparent 50%),
                              radial-gradient(circle at 75% 75%, rgba(54, 209, 220, 0.1) 0%, transparent 50%)`,
                    }} />
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Project Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center px-4 py-2 rounded-full glass-effect mb-6 border border-white/10">
                        <span className="text-sm font-medium">{category}</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-primary via-white to-cosmic-secondary">
                            {title}
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-cosmic-text-secondary max-w-3xl mx-auto">
                        {subtitle}
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                    {/* Main Project Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-2"
                    >
                        <div className="rounded-2xl overflow-hidden glass-effect border border-white/10 shadow-cosmic-lg">
                            <div className="relative h-64 sm:h-80 md:h-96">
                                <Image
                                    src={image}
                                    alt={title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Project Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <div className="glass-effect border border-white/10 rounded-2xl p-6">
                            <h3 className="text-xl font-bold mb-4">Project Stats</h3>
                            <div className="space-y-4">
                                {stats.map((stat, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                                        <div className="flex items-center">
                                            <div className={`p-2 rounded-lg bg-white/5 mr-3 ${stat.color}`}>
                                                {stat.icon}
                                            </div>
                                            <span>{stat.label}</span>
                                        </div>
                                        <span className="font-bold">{stat.value}</span>
                                    </div>
                                ))}
                                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                                    <div className="flex items-center">
                                        <div className="p-2 rounded-lg bg-white/5 mr-3 text-cosmic-primary">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                        <span>Timeline</span>
                                    </div>
                                    <span className="font-bold">{timeline}</span>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="glass-effect border border-white/10 rounded-2xl p-6">
                            <h3 className="text-xl font-bold mb-4">Project Links</h3>
                            <div className="space-y-3">
                                <Button
                                    onClick={() => window.open(github, '_blank')}
                                    className="w-full rounded-full bg-white/5 hover:bg-white/10 border border-white/10"
                                >
                                    <Github className="w-5 h-5 mr-2" />
                                    View Source Code
                                </Button>
                                <Button
                                    onClick={() => window.open(live, '_blank')}
                                    className={`w-full rounded-full bg-gradient-to-r ${primaryColor} hover:shadow-cosmic-lg`}
                                >
                                    <ExternalLink className="w-5 h-5 mr-2" />
                                    Live Demo
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Project Description */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-effect border border-white/10 rounded-2xl p-6 mb-8"
                >
                    <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
                    <p className="text-cosmic-text-secondary leading-relaxed">
                        {fullDescription}
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Tech Stack */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-effect border border-white/10 rounded-2xl p-6"
                    >
                        <h2 className="text-2xl font-bold mb-4">Technology Stack</h2>
                        <div className="flex flex-wrap gap-2">
                            {techStack.map((tech, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-2 rounded-full bg-white/5 text-sm border border-white/10 hover:bg-white/10 transition-colors"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Features */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-effect border border-white/10 rounded-2xl p-6"
                    >
                        <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                        <ul className="space-y-3">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-start">
                                    <Zap className="w-5 h-5 text-cosmic-accent mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-cosmic-text-secondary">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Challenges */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-effect border border-white/10 rounded-2xl p-6"
                    >
                        <h2 className="text-2xl font-bold mb-4">Challenges & Solutions</h2>
                        <ul className="space-y-3">
                            {challenges.map((challenge, index) => (
                                <li key={index} className="flex items-start">
                                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary mt-2 mr-3 flex-shrink-0" />
                                    <span className="text-cosmic-text-secondary">{challenge}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Future Improvements */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="glass-effect border border-white/10 rounded-2xl p-6"
                    >
                        <h2 className="text-2xl font-bold mb-4">Future Improvements</h2>
                        <ul className="space-y-3">
                            {improvements.map((improvement, index) => (
                                <li key={index} className="flex items-start">
                                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cosmic-secondary to-cosmic-accent mt-2 mr-3 flex-shrink-0" />
                                    <span className="text-cosmic-text-secondary">{improvement}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}