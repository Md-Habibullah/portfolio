// components/navbar.tsx
"use client";

import { useState, useEffect } from "react";
import { Variants, motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, Briefcase, User, Mail, Home, Sparkles, Globe, Moon, Sun, Circle } from "lucide-react"; // Added Circle icon
import { Button } from "@/components/ui/button";

const navItems = [
    { href: "#home", label: "Home", icon: <Home className="w-5 h-5" /> },
    { href: "#about", label: "About", icon: <User className="w-5 h-5" /> },
    { href: "#skills", label: "Skills", icon: <Code2 className="w-5 h-5" /> },
    { href: "#projects", label: "Projects", icon: <Briefcase className="w-5 h-5" /> },
    { href: "#contact", label: "Contact", icon: <Mail className="w-5 h-5" /> },
];

// ================== MOBILE MENU COMPONENT ==================

interface MobileMenuProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    activeSection: string;
    scrollToSection: (href: string) => void;
}

const MobileMenu = ({ isOpen, setIsOpen, activeSection, scrollToSection }: MobileMenuProps) => {
    const menuVariants: Variants = {
        closed: {
            x: "100%",
            transition: {
                duration: 0.3,
                ease: [0.4, 0.0, 0.2, 1], // easeInOut
            },
        },
        open: {
            x: 0,
            transition: {
                duration: 0.4,
                ease: [0.0, 0.0, 0.2, 1], // easeOut
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const backdropVariants = {
        closed: {
            opacity: 0,
            transition: {
                duration: 0.2
            }
        },
        open: {
            opacity: 1,
            transition: {
                duration: 0.3
            }
        }
    };

    const itemVariants = {
        closed: { opacity: 0, x: -20 },
        open: { opacity: 1, x: 0 }
    };

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="backdrop"
                        variants={backdropVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9999] lg:hidden"
                    />

                    {/* Mobile Menu Panel */}
                    <motion.div
                        key="menu"
                        variants={menuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="fixed top-0 right-0 h-full w-[85vw] max-w-sm bg-gradient-to-b from-gray-900 to-black border-l border-white/10 shadow-2xl z-[10000] lg:hidden overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 bg-gradient-to-r from-gray-900 to-black">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className="relative">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cosmic-primary to-cosmic-secondary flex items-center justify-center">
                                            <Code2 className="w-6 h-6 text-white" />
                                            {/* Mobile Available Tag */}
                                            <div className="absolute -top-1 -right-1 flex items-center">
                                                <Circle className="w-3 h-3 text-emerald-500 fill-emerald-500" />
                                                <span className="absolute text-[8px] font-bold text-white">●</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="font-bold text-lg text-white">Habib.dev</h2>
                                        <p className="text-sm text-gray-400">Developer Portfolio</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* User Stats */}
                            <div className="grid grid-cols-3 gap-2">
                                <div className="text-center p-3 rounded-lg bg-white/5">
                                    <div className="text-lg font-bold text-cosmic-primary">3+</div>
                                    <div className="text-xs text-gray-400">Years</div>
                                </div>
                                <div className="text-center p-3 rounded-lg bg-white/5">
                                    <div className="text-lg font-bold text-cosmic-secondary">30+</div>
                                    <div className="text-xs text-gray-400">Projects</div>
                                </div>
                                <div className="text-center p-3 rounded-lg bg-white/5">
                                    <div className="text-lg font-bold text-cosmic-accent">8+</div>
                                    <div className="text-xs text-gray-400">Stacks</div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Items */}
                        <div className="p-4 space-y-2">
                            {navItems.map((item, index) => (
                                <motion.button
                                    key={item.href}
                                    variants={itemVariants}
                                    onClick={() => {
                                        scrollToSection(item.href);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${activeSection === item.href.replace("#", "")
                                        ? "bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20 border border-cosmic-primary/30"
                                        : "hover:bg-white/5 text-white"
                                        }`}
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className={`p-2 rounded-lg ${activeSection === item.href.replace("#", "")
                                            ? "bg-gradient-to-r from-cosmic-primary to-cosmic-secondary"
                                            : "bg-white/5"
                                            }`}>
                                            <span className="text-white">
                                                {item.icon}
                                            </span>
                                        </div>
                                        <span className="font-medium">{item.label}</span>
                                    </div>
                                    {activeSection === item.href.replace("#", "") && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-2 h-2 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary"
                                        />
                                    )}
                                </motion.button>
                            ))}
                        </div>

                        {/* CTA Section */}
                        <div className="p-6 border-t border-white/10 mt-4 bg-gradient-to-t from-gray-900 to-transparent">
                            <motion.button
                                variants={itemVariants}
                                onClick={() => {
                                    scrollToSection("#contact");
                                    setIsOpen(false);
                                }}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-cosmic-primary to-cosmic-secondary text-white font-medium hover:shadow-cosmic-lg transition-all duration-300 flex items-center justify-center space-x-2"
                            >
                                <Sparkles className="w-5 h-5" />
                                <span>Start a Project</span>
                            </motion.button>

                            {/* Social Links */}
                            <div className="flex justify-center space-x-4 mt-4">
                                <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
                                    <Globe className="w-5 h-5 text-gray-400" />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
                                    <Moon className="w-5 h-5 text-gray-400" />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
                                    <Sun className="w-5 h-5 text-gray-400" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

// ================== DESKTOP NAVBAR COMPONENT ==================

const DesktopNavbar = ({
    activeSection,
    scrollToSection,
    scrolled
}: {
    activeSection: string;
    scrollToSection: (href: string) => void;
    scrolled: boolean;
}) => (
    <div className="hidden lg:flex items-center space-x-1">
        {navItems.map((item) => (
            <motion.div
                key={item.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Button
                    variant="ghost"
                    onClick={() => scrollToSection(item.href)}
                    className={`relative px-4 py-2 rounded-full transition-all duration-300 group ${activeSection === item.href.replace("#", "")
                        ? "text-white"
                        : "text-cosmic-text-secondary hover:text-white"
                        }`}
                >
                    <span className="flex items-center space-x-2">
                        <span className={`transition-colors ${activeSection === item.href.replace("#", "")
                            ? "text-cosmic-primary"
                            : "text-cosmic-text-secondary group-hover:text-cosmic-primary"
                            }`}>
                            {item.icon}
                        </span>
                        <span>{item.label}</span>
                    </span>

                    {activeSection === item.href.replace("#", "") && (
                        <motion.div
                            layoutId="desktopActiveTab"
                            className="absolute inset-0 rounded-full border border-cosmic-primary/50 bg-gradient-to-r from-cosmic-primary/20 to-cosmic-secondary/20"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                    )}

                    {/* Hover effect */}
                    {activeSection !== item.href.replace("#", "") && (
                        <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-cosmic-primary/10 to-cosmic-secondary/10 opacity-0 group-hover:opacity-100"
                            initial={false}
                            transition={{ duration: 0.2 }}
                        />
                    )}
                </Button>
            </motion.div>
        ))}

        {/* Desktop CTA Button */}
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="ml-2"
        >
            <Button
                onClick={() => scrollToSection("#contact")}
                className="px-6 py-2 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary text-white hover:shadow-cosmic-lg transition-all duration-300 relative overflow-hidden group"
            >
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cosmic-secondary to-cosmic-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <span className="relative flex items-center space-x-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Get In Touch</span>
                </span>
            </Button>
        </motion.div>
    </div>
);

// ================== TABLET NAVBAR COMPONENT ==================

const TabletNavbar = ({
    activeSection,
    scrollToSection
}: {
    activeSection: string;
    scrollToSection: (href: string) => void;
}) => (
    <div className="hidden md:flex lg:hidden items-center space-x-2">
        {navItems.slice(0, 3).map((item) => (
            <motion.div
                key={item.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Button
                    variant="ghost"
                    onClick={() => scrollToSection(item.href)}
                    className={`relative p-2 rounded-full transition-all duration-300 ${activeSection === item.href.replace("#", "")
                        ? "text-white bg-white/10"
                        : "text-cosmic-text-secondary hover:text-white hover:bg-white/5"
                        }`}
                >
                    {item.icon}
                </Button>
            </motion.div>
        ))}

        <div className="relative group">
            <Button
                variant="ghost"
                className="p-2 rounded-full text-cosmic-text-secondary hover:text-white hover:bg-white/5"
            >
                <span className="flex items-center">
                    <span>•••</span>
                </span>
            </Button>

            {/* Dropdown for remaining items */}
            <div className="absolute right-0 top-full mt-2 w-40 rounded-lg glass-effect border border-white/10 shadow-cosmic-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                {navItems.slice(3).map((item) => (
                    <button
                        key={item.href}
                        onClick={() => scrollToSection(item.href)}
                        className={`w-full flex items-center space-x-2 p-3 rounded-lg hover:bg-white/5 transition-colors ${activeSection === item.href.replace("#", "")
                            ? "text-white"
                            : "text-cosmic-text-secondary"
                            }`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </button>
                ))}
            </div>
        </div>

        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <Button
                onClick={() => scrollToSection("#contact")}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary text-white hover:shadow-cosmic-lg transition-all duration-300 text-sm"
            >
                Contact
            </Button>
        </motion.div>
    </div>
);

// ================== MAIN NAVBAR COMPONENT ==================

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Update active section based on scroll
            const sections = ["home", "about", "skills", "projects", "contact"];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });

            if (current) setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "glass-effect py-3 shadow-cosmic-lg backdrop-blur-xl"
                    : "bg-transparent py-5"
                    }`}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-3"
                        >
                            <div className="relative">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary flex items-center justify-center shadow-cosmic">
                                    <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />

                                    {/* Green Available Tag */}
                                    <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 flex items-center">
                                        <Circle className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-500 fill-emerald-500" />
                                        <span className="absolute text-[6px] sm:text-[8px] font-bold text-white">●</span>
                                    </div>

                                    {/* Pulse Animation Effect */}
                                    <motion.div
                                        className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full border border-emerald-500/50"
                                        animate={{ scale: [1, 1.5, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </div>
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-cosmic-accent shadow-cosmic"
                                />
                            </div>
                            <div className="hidden sm:block">
                                <div className="flex items-center space-x-2">
                                    <span className="font-heading text-xl sm:text-2xl font-bold text-gradient-primary">
                                        Habib<span className="text-cosmic-accent">.</span>dev
                                    </span>

                                    {/* Available Badge for Desktop */}
                                    <div className="flex items-center space-x-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                                        <Circle className="w-2 h-2 text-emerald-500 fill-emerald-500" />
                                        <span className="text-xs font-medium text-emerald-400">Available</span>
                                    </div>
                                </div>
                                <p className="text-xs text-cosmic-text-secondary">Full Stack Developer</p>
                            </div>
                        </motion.div>

                        {/* Desktop Navigation */}
                        <DesktopNavbar
                            activeSection={activeSection}
                            scrollToSection={scrollToSection}
                            scrolled={scrolled}
                        />

                        {/* Tablet Navigation */}
                        <TabletNavbar
                            activeSection={activeSection}
                            scrollToSection={scrollToSection}
                        />

                        {/* Mobile Menu Button */}
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsOpen(!isOpen)}
                            className={`md:hidden p-2 sm:p-3 rounded-xl transition-all ${scrolled
                                ? "glass-effect border border-white/10 shadow-cosmic"
                                : "hover:bg-white/10"
                                } ${isOpen ? 'bg-white/10' : ''}`}
                            aria-label={isOpen ? "Close menu" : "Open menu"}
                        >
                            {isOpen ? (
                                <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                            ) : (
                                <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                            )}
                        </motion.button>
                    </div>
                </div>

                {/* Scroll Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-cosmic-primary via-cosmic-accent to-cosmic-secondary"
                        initial={{ width: "0%" }}
                        animate={{ width: `${scrolled ? "100%" : "0%"}` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <MobileMenu
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                activeSection={activeSection}
                scrollToSection={scrollToSection}
            />
        </>
    );
};

export default Navbar;