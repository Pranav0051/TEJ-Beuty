import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Calendar, Sparkles } from "lucide-react";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#" },
        { name: "Services", href: "#services" },
        { name: "Testimonials", href: "#testimonials" },
        { name: "Offers", href: "#offers" },
    ];

    const handleBookNow = () => {
        const bookingSection = document.getElementById("booking-section");
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                        ? "bg-white/90 backdrop-blur-md shadow-md py-3"
                        : "bg-transparent py-5"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <a href="#" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#FF4F8B] to-[#FF6B9D] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <span className={`font-bold text-xl tracking-wide ${scrolled ? "text-gray-900" : "text-gray-900"}`}>
                                TEJ <span className="text-[#FF4F8B]">BEAUTY</span>
                            </span>
                        </a>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-600 hover:text-[#FF4F8B] font-medium transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF4F8B] transition-all duration-300 group-hover:w-full" />
                                </a>
                            ))}
                        </div>

                        {/* Desktop CTAs */}
                        <div className="hidden md:flex items-center gap-4">
                            <a
                                href="tel:+919999999999"
                                className="w-10 h-10 rounded-full border border-pink-200 flex items-center justify-center text-[#FF4F8B] hover:bg-pink-50 transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                            </a>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleBookNow}
                                className="px-6 py-2.5 bg-gradient-to-r from-[#FF4F8B] to-[#FF6B9D] text-white rounded-full shadow-lg shadow-pink-300/30 flex items-center gap-2 font-medium"
                            >
                                <Calendar className="w-4 h-4" />
                                Book Now
                            </motion.button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden p-2 text-gray-600 hover:text-[#FF4F8B] transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "100vh" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="fixed inset-0 z-40 bg-white md:hidden pt-24 px-6 overflow-hidden"
                    >
                        <div className="flex flex-col gap-6 items-center">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-2xl font-medium text-gray-800 hover:text-[#FF4F8B]"
                                >
                                    {link.name}
                                </motion.a>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="w-full max-w-xs space-y-4 mt-8"
                            >
                                <button
                                    onClick={handleBookNow}
                                    className="w-full py-4 bg-gradient-to-r from-[#FF4F8B] to-[#FF6B9D] text-white rounded-xl shadow-lg shadow-pink-300/30 font-bold text-lg"
                                >
                                    Book Appointment
                                </button>
                                <a
                                    href="tel:+919999999999"
                                    className="flex items-center justify-center gap-2 w-full py-4 border-2 border-pink-100 text-[#FF4F8B] rounded-xl font-medium"
                                >
                                    <Phone className="w-5 h-5" />
                                    Call Us
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
