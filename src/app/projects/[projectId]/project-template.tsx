"use client";

import { notFound, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Database, Server, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import localeyes from '@/assets/localeyes.jpg';
import mamaparcel from '@/assets/mamaparcel.jpg';
import mediamarvels from '@/assets/mediamarvels.jpg';

// Project data - moved from page.tsx
const projectData = {
    'localeyes': {
        title: 'LocalEyes',
        subtitle: 'Tourist Guide Discovery Platform',
        description: 'A sophisticated platform connecting tourists with local guides with intelligent matching algorithms, secure booking systems, and community-driven reviews.',
        fullDescription: 'LocalEyes is a comprehensive tourist guide discovery platform that revolutionizes how travelers find and connect with local guides. The platform features intelligent matching algorithms based on interests, language preferences, and availability, ensuring the perfect guide for every traveler.',
        techStack: ['Next.js 15', 'PostgreSQL', 'Express.js', 'Prisma ORM', 'TypeScript', 'Passport.js', 'OAuth2', 'Redis', 'Tailwind CSS', 'Socket.io'],
        features: [
            'AI-Powered Guide Matching Algorithm',
            'Secure Booking & Payment System',
            'Real-time Chat & Notifications',
            'Multi-language Support (5 languages)',
            'Review & Rating System with moderation',
            'Admin Dashboard for Guides',
            'Geolocation Services with maps integration',
            'Calendar & Schedule Management',
            'Multi-currency Payment Support',
            'Advanced Search & Filtering'
        ],
        github: 'https://github.com/Md-Habibullah/local-eyes-client',
        live: 'https://localeyesdb.vercel.app',
        challenges: [
            'Implementing real-time chat with WebSocket while maintaining optimal performance',
            'Managing complex database relationships between users, guides, bookings, and reviews',
            'Implementing secure payment gateway integration with multiple currencies',
            'Optimizing search algorithms for intelligent guide matching',
            'Handling multiple time zones for booking schedules and availability'
        ],
        improvements: [
            'Add AI-based recommendation system for personalized guide suggestions',
            'Implement video call feature for pre-booking consultations',
            'Add multi-language chatbot for customer support',
            'Develop native mobile applications (iOS & Android)',
            'Implement advanced analytics dashboard with business insights',
            'Add AR-based location features for better navigation'
        ],
        stats: [
            { icon: <Database />, label: 'Database Models', value: '12+', color: 'text-emerald-400' },
            { icon: <Users />, label: 'User Types', value: '2', color: 'text-teal-400' },
            { icon: <Shield />, label: 'Auth Providers', value: '4+', color: 'text-blue-400' },
            { icon: <Server />, label: 'API Routes', value: '30+', color: 'text-purple-400' }
        ],
        image: localeyes,
        category: 'Full Stack PREN',
        timeline: '3 Months',
        primaryColor: 'from-emerald-500 to-teal-500'
    },
    'mamaparcel': {
        title: 'MamaParcel',
        subtitle: 'Intelligent Parcel Management System',
        description: 'A comprehensive logistics platform with advanced security, real-time tracking, and multi-vendor management for parcel delivery services.',
        fullDescription: 'MamaParcel is an enterprise-grade logistics management system designed to streamline parcel delivery operations. It features multi-role authentication, real-time tracking, payment integration, and advanced analytics for efficient parcel management.',
        techStack: ['Express.js', 'MongoDB', 'React', 'Redux Toolkit', 'Mongoose', 'Passport.js', 'JWT', 'OAuth2', 'Socket.io', 'Stripe API'],
        features: [
            'Multi-role Authentication (Admin/Vendor/Customer)',
            'Real-time Parcel Tracking with live updates',
            'Payment Gateway Integration (Stripe & PayPal)',
            'Advanced Analytics Dashboard with reporting',
            'Secure API Architecture with rate limiting',
            'Automated Notification System',
            'Bulk Operations & Import/Export',
            'PDF Invoice Generation',
            'Location-based Pricing',
            'Performance Monitoring'
        ],
        github: 'https://github.com/Md-Habibullah/mama-parcel-client-b5a5',
        live: 'https://mamaparcel.vercel.app',
        challenges: [
            'Implementing real-time tracking with accurate ETA calculations',
            'Managing multi-vendor relationships and commission structures',
            'Handling secure payment processing with multiple gateways',
            'Optimizing database queries for large-scale parcel tracking',
            'Implementing role-based access control with fine-grained permissions'
        ],
        improvements: [
            'Add AI-powered route optimization for delivery',
            'Implement blockchain for shipment verification',
            'Develop mobile app for delivery personnel',
            'Add IoT integration for temperature-sensitive parcels',
            'Implement predictive analytics for delivery times',
            'Add customer loyalty program features'
        ],
        stats: [
            { icon: <Shield />, label: 'Auth Layers', value: '3', color: 'text-orange-400' },
            { icon: <Database />, label: 'Collections', value: '8+', color: 'text-amber-400' },
            { icon: <Server />, label: 'Endpoints', value: '25+', color: 'text-red-400' },
            { icon: <Users />, label: 'User Roles', value: '3', color: 'text-yellow-400' }
        ],
        image: mamaparcel,
        category: 'Full Stack MERN',
        timeline: '4 Months',
        primaryColor: 'from-orange-500 to-amber-500'
    },
    'media-marvels': {
        title: 'Media Marvels',
        subtitle: 'Movie Collection Platform',
        description: 'A comprehensive movie database and collection platform featuring Firebase authentication, movie discovery, and user movie lists.',
        fullDescription: 'Media Marvels is a feature-rich movie discovery platform that allows users to explore movies, create personal collections, and share reviews. It integrates with TMDB API for comprehensive movie data and features Firebase authentication for secure user management.',
        techStack: ['React', 'Firebase', 'Express.js', 'MongoDB', 'Node.js', 'Tailwind CSS', 'JWT', 'Axios', 'TMDB API'],
        features: [
            'Firebase Authentication with email/password & Google',
            'Movie Discovery with advanced search & filtering',
            'Personal Movie Collections & Watchlists',
            'Rating & Review System with moderation',
            'Responsive Design for all devices',
            'TMDB API Integration for comprehensive data',
            'Social Sharing Features',
            'Recommendation Engine',
            'Dark/Light Theme Toggle',
            'Offline Mode Support'
        ],
        github: 'https://github.com/Md-Habibullah/MediaMarvels-client',
        live: 'https://media-marvels.web.app',
        challenges: [
            'Managing large dataset from TMDB API with efficient caching',
            'Implementing secure Firebase authentication with proper error handling',
            'Optimizing performance with large movie datasets',
            'Creating responsive design that works on all screen sizes',
            'Implementing real-time updates for user collections'
        ],
        improvements: [
            'Add social features (friends, following, shared collections)',
            'Implement AI-based movie recommendations',
            'Add video trailer previews',
            'Develop PWA for mobile experience',
            'Add podcast integration for movie discussions',
            'Implement advanced analytics for user preferences'
        ],
        stats: [
            { icon: <Database />, label: 'Movies Database', value: '1000+', color: 'text-purple-400' },
            { icon: <Shield />, label: 'Auth Method', value: 'Firebase', color: 'text-pink-400' },
            { icon: <Server />, label: 'API Integration', value: 'TMDB', color: 'text-blue-400' },
            { icon: <Users />, label: 'User Features', value: '3+', color: 'text-green-400' }
        ],
        image: mediamarvels,
        category: 'Full Stack MERN',
        timeline: '2 Months',
        primaryColor: 'from-purple-500 to-pink-500'
    }
};

interface ProjectTemplateProps {
    projectId: string;
}

export default function ProjectTemplate({ projectId }: ProjectTemplateProps) {
    const project = projectData[projectId as keyof typeof projectData];

    if (!project) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-cosmic-dark pt-20 pb-32">
            {/* Background Effects */}
            <div className="fixed inset-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.primaryColor}/5 via-transparent to-transparent`} />
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, rgba(108, 99, 255, 0.1) 0%, transparent 50%),
                              radial-gradient(circle at 75% 75%, rgba(54, 209, 220, 0.1) 0%, transparent 50%)`,
                    }} />
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link href="/#projects">
                        <Button variant="outline" className="mt-4 rounded-full border-white/10 hover:bg-white/5">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Projects
                        </Button>
                    </Link>
                </motion.div>

                {/* Project Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center px-4 py-2 rounded-full glass-effect mb-6 border border-white/10">
                        <span className="text-sm font-medium">{project.category}</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-primary via-white to-cosmic-secondary">
                            {project.title}
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-cosmic-text-secondary max-w-3xl mx-auto">
                        {project.subtitle}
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
                                    src={project.image}
                                    alt={project.title}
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
                                {project.stats.map((stat, index) => (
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
                                    <span className="font-bold">{project.timeline}</span>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="glass-effect border border-white/10 rounded-2xl p-6">
                            <h3 className="text-xl font-bold mb-4">Project Links</h3>
                            <div className="space-y-3">
                                <Button
                                    onClick={() => window.open(project.github, '_blank')}
                                    className="w-full rounded-full bg-white/5 hover:bg-white/10 border border-white/10"
                                >
                                    <Github className="w-5 h-5 mr-2" />
                                    View Source Code
                                </Button>
                                <Button
                                    onClick={() => window.open(project.live, '_blank')}
                                    className={`w-full rounded-full bg-gradient-to-r ${project.primaryColor} hover:shadow-cosmic-lg`}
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
                        {project.fullDescription}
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
                            {project.techStack.map((tech, index) => (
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
                            {project.features.map((feature, index) => (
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
                            {project.challenges.map((challenge, index) => (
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
                            {project.improvements.map((improvement, index) => (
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