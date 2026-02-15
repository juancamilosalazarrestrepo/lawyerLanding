"use client";

import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const navItems = [
    { label: "Inicio", href: "#hero" },
    { label: "Nosotros", href: "#about" },
    { label: "Áreas", href: "#practice" },
    { label: "Ventajas", href: "#whyus" },
    { label: "Testimonios", href: "#testimonials" },
    { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLinkClick = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <nav
                className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}
            >
                <div className={styles.navInner}>
                    <a href="#hero" className={styles.logo}>
                        <span className={styles.logoIcon}>J</span>
                        Jiménez <span className={styles.logoAmpersand}>&</span> Asociados
                    </a>

                    <div className={styles.navLinks}>
                        {navItems.map((item) => (
                            <a key={item.href} href={item.href} className={styles.navLink}>
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <a href="#contact" className={styles.navCta}>
                        Consulta Gratis
                    </a>

                    <button
                        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""
                            }`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Abrir menú"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""
                    }`}
            >
                {navItems.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className={styles.mobileLink}
                        onClick={handleLinkClick}
                    >
                        {item.label}
                    </a>
                ))}
                <a
                    href="#contact"
                    className={styles.mobileCta}
                    onClick={handleLinkClick}
                >
                    Consulta Gratis
                </a>
            </div>
        </>
    );
}
