// components/contact-section.tsx
"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Calendar, Sparkles, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
    const contactInfo = [
        {
            icon: <Mail className="w-5 h-5 sm:w-6 sm:h-6" />,
            title: "Email",
            value: "mdhabibullah.work@gmail.com",
            link: "mailto:mdhabibullah.work@gmail.com",
            description: "For project inquiries & collaborations",
            gradient: "from-blue-500 to-cyan-400",
        },
        {
            icon: <Phone className="w-5 h-5 sm:w-6 sm:h-6" />,
            title: "Phone",
            value: "+880 1717 562 427",
            link: "tel:+8801717562427",
            description: "Call or WhatsApp available",
            gradient: "from-green-500 to-emerald-400",
        },
        {
            icon: <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />,
            title: "Location",
            value: "Rangpur, Bangladesh",
            link: "https://maps.google.com/?q=Rangpur,Bangladesh",
            description: "Open to remote work worldwide",
            gradient: "from-purple-500 to-pink-400",
        },
        {
            icon: <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />,
            title: "Availability",
            value: "Open for Opportunities",
            link: "#",
            description: "Full-time & Contract positions",
            gradient: "from-orange-500 to-yellow-400",
        },
    ];

    const socialLinks = [
        {
            icon: <Github className="w-4 h-4 sm:w-5 sm:h-5" />,
            href: "https://github.com/Md-Habibullah",
            label: "GitHub",
            color: "hover:bg-gray-900/20"
        },
        {
            icon: <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />,
            href: "https://www.linkedin.com/in/md-habibullah1",
            label: "LinkedIn",
            color: "hover:bg-blue-700/20"
        },
        {
            icon: <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />,
            href: "https://twitter.com",
            label: "Twitter",
            color: "hover:bg-sky-500/20"
        },
    ];

    const handleEmailClick = () => {
        window.open("mailto:mdhabibullah.work@gmail.com", "_blank");
    };

    const handlePhoneClick = () => {
        window.open("tel:+8801717562427", "_blank");
    };

    const handleLinkClick = (url: string) => {
        window.open(url, "_blank");
    };

    return (
        <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
            {/* Enhanced Background Elements - Responsive */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cosmic-darker/20 sm:via-cosmic-darker/30 to-cosmic-darker" />
            <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 blur-xl sm:blur-3xl" />
            <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 rounded-full bg-gradient-to-r from-cosmic-secondary/10 to-purple-500/10 blur-xl sm:blur-3xl" />

            {/* Fixed particles - Responsive */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(8)].map((_, i) => {
                    // Predefined positions to avoid Math.random during render
                    const positions = [
                        { x: 10, y: 20 }, { x: 90, y: 40 }, { x: 30, y: 70 },
                        { x: 70, y: 10 }, { x: 50, y: 90 }, { x: 85, y: 60 },
                        { x: 25, y: 30 }, { x: 60, y: 50 },
                    ];

                    const pos = positions[i] || { x: 50, y: 50 };

                    return (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-gradient-to-r from-cosmic-primary to-cosmic-secondary rounded-full"
                            style={{
                                left: `${pos.x}%`,
                                top: `${pos.y}%`,
                            }}
                            animate={{
                                y: [0, -15, 8, -10, 0],
                                opacity: [0, 1, 0.7, 0.3, 0],
                                scale: [0, 1, 0.8, 0.5, 0],
                            }}
                            transition={{
                                duration: 4 + i * 0.3,
                                repeat: Infinity,
                                delay: i * 0.2,
                                ease: "easeInOut",
                            }}
                        />
                    );
                })}
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Updated Header Animation - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    className="text-center mb-12 sm:mb-16 md:mb-20"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, type: "spring" }}
                        className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full glass-effect mb-4 sm:mb-6 border border-cosmic-primary/30 shadow-cosmic"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="mr-2 sm:mr-3"
                        >
                            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-accent" />
                        </motion.div>
                        <span className="text-xs sm:text-sm font-semibold tracking-wide">GET IN TOUCH</span>
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="ml-2 sm:ml-3"
                        >
                            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cosmic-primary" />
                        </motion.div>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-heading font-bold mb-4 sm:mb-6"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-primary via-white to-cosmic-secondary">
                            Let&apos;s Work
                        </span>
                        <br />
                        <span className="text-gradient-primary relative inline-block mt-1 sm:mt-2">
                            Together
                            <motion.span
                                animate={{ width: ["0%", "100%", "0%"] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -bottom-1 sm:-bottom-2 left-0 h-0.5 sm:h-1 bg-gradient-to-r from-cosmic-primary to-cosmic-secondary rounded-full"
                            />
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-base sm:text-lg md:text-xl text-cosmic-text-secondary max-w-3xl mx-auto leading-relaxed px-2 sm:px-0"
                    >
                        Have a vision? Let&apos;s transform it into <span className="text-cosmic-primary font-semibold">reality</span> with
                        <span className="text-cosmic-secondary font-semibold"> cutting-edge solutions</span> and
                        <span className="text-cosmic-accent font-semibold"> modern technology</span>.
                    </motion.p>
                </motion.div>

                {/* Contact Cards Grid - Responsive */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={info.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{
                                delay: index * 0.15,
                                duration: 0.5,
                                type: "spring",
                                stiffness: 80
                            }}
                        >
                            <Card className="glass-effect border-white/5 hover:border-white/20 shadow-lg sm:shadow-2xl hover:shadow-cosmic-xl transition-all duration-500 group h-full overflow-hidden">
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                                    style={{
                                        background: info.gradient.replace("from-", "").replace("to-", "").split(" ")[0]
                                    }}
                                />
                                <CardContent className="p-4 sm:p-6 md:p-8 text-center relative z-10">
                                    <motion.div
                                        initial={{ scale: 0.5, rotate: -180 }}
                                        whileInView={{ scale: 1, rotate: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
                                        className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-r ${info.gradient} mx-auto mb-4 sm:mb-6 flex items-center justify-center shadow-lg md:shadow-2xl`}
                                    >
                                        <div className="text-white">
                                            {info.icon}
                                        </div>
                                    </motion.div>
                                    <motion.h3
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.25 }}
                                        className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4"
                                    >
                                        {info.title}
                                    </motion.h3>
                                    <motion.button
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.3 }}
                                        onClick={() => handleLinkClick(info.link)}
                                        className="block mb-2 sm:mb-3 md:mb-4 group/link w-full"
                                    >
                                        <p className="text-base sm:text-lg md:text-2xl font-bold bg-gradient-to-r from-cosmic-primary to-cosmic-secondary bg-clip-text text-transparent group-hover/link:scale-105 transition-transform duration-300 break-words">
                                            {info.value}
                                        </p>
                                    </motion.button>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.35 }}
                                        className="text-xs sm:text-sm text-cosmic-text-secondary"
                                    >
                                        {info.description}
                                    </motion.p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Main Contact Action - Responsive */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="max-w-4xl mx-auto mb-12 sm:mb-16 md:mb-20"
                >
                    <Card className="glass-effect border-white/10 shadow-cosmic-lg md:shadow-cosmic-xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary/5 via-transparent to-cosmic-secondary/5" />
                        <CardContent className="p-6 sm:p-8 md:p-12 relative z-10">
                            <div className="text-center mb-6 sm:mb-8 md:mb-10">
                                <motion.h3
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4"
                                >
                                    Ready to Start?
                                </motion.h3>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="text-sm sm:text-base md:text-xl text-cosmic-text-secondary mb-4 sm:mb-6 md:mb-8 px-2 sm:px-0"
                                >
                                    Contact me directly and let&apos;s discuss your project
                                </motion.p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 }}
                                    className="w-full sm:w-auto"
                                >
                                    <Button
                                        onClick={handleEmailClick}
                                        className="w-full px-6 sm:px-8 md:px-12 py-4 sm:py-6 md:py-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm sm:text-base md:text-lg font-semibold hover:shadow-lg sm:hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
                                    >
                                        <motion.div
                                            animate={{ y: [0, -3, 0] }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                            className="mr-2 sm:mr-3"
                                        >
                                            <Mail className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                                        </motion.div>
                                        <span className="whitespace-nowrap">Email Me Directly</span>
                                    </Button>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 }}
                                    className="w-full sm:w-auto"
                                >
                                    <Button
                                        onClick={handlePhoneClick}
                                        variant="outline"
                                        className="w-full px-6 sm:px-8 md:px-12 py-4 sm:py-6 md:py-8 rounded-xl sm:rounded-2xl border-2 border-cosmic-primary text-sm sm:text-base md:text-lg font-semibold hover:bg-cosmic-primary/10 hover:scale-105 transition-all duration-300 group"
                                    >
                                        <motion.div
                                            animate={{ rotate: [0, 8, 0, -8, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="mr-2 sm:mr-3"
                                        >
                                            <Phone className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                                        </motion.div>
                                        <span className="whitespace-nowrap">Call Me Now</span>
                                    </Button>
                                </motion.div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Social Links & Footer - Responsive */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <div className="mb-6 sm:mb-8 md:mb-10">
                        <motion.h4
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6"
                        >
                            Connect With Me
                        </motion.h4>
                        <div className="flex justify-center space-x-4 sm:space-x-6">
                            {socialLinks.map((social, index) => (
                                <motion.button
                                    key={social.label}
                                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.1,
                                        type: "spring",
                                        stiffness: 100
                                    }}
                                    onClick={() => handleLinkClick(social.href)}
                                    className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full glass-effect flex items-center justify-center ${social.color} hover:scale-110 transition-all duration-300 group relative overflow-hidden`}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100"
                                    >
                                        <div className="w-full h-full border border-dashed border-cosmic-primary/30 rounded-full" />
                                    </motion.div>
                                    <div className="relative z-10 group-hover:scale-110 sm:group-hover:scale-125 transition-transform duration-300">
                                        {social.icon}
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Footer - Responsive */}
                    <footer className="pt-6 sm:pt-8 md:pt-12 border-t border-white/10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="mb-4 sm:mb-6"
                        >
                            <div className="inline-block px-4 py-2 sm:px-6 sm:py-2 rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 backdrop-blur-sm border border-white/10">
                                <span className="text-xs sm:text-sm font-medium text-cosmic-text-secondary">
                                    Always Open to New Opportunities
                                </span>
                            </div>
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-sm sm:text-base md:text-lg text-cosmic-text-secondary"
                        >
                            © {new Date().getFullYear()} Md Habibullah
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="text-xs sm:text-sm text-cosmic-text-secondary/70 mt-1 sm:mt-2 px-2 sm:px-0"
                        >
                            Crafted with passion in Rangpur, Bangladesh
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-4"
                        >
                            <div className="flex items-center">
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 mr-2"
                                />
                                <span className="text-xs sm:text-sm">Available for work</span>
                            </div>
                            <div className="hidden sm:block w-1 h-1 rounded-full bg-white/30" />
                            <div className="sm:hidden w-12 h-0.5 bg-white/10 my-1" />
                            <div className="flex items-center">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 mr-2"
                                />
                                <span className="text-xs sm:text-sm">Remote positions</span>
                            </div>
                        </motion.div>
                    </footer>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;