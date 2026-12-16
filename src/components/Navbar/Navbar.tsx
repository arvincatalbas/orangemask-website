import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";


import {
    Code2,
    House,
    FolderKanban,
    Layers3,
    Mail,
    Sun,
    Moon,
    Menu,
    X,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

import "./Navbar.css";

const navLinks = [
    {
        name: "Home",
        path: "/",
        icon: House,
    },
    {
        name: "Projects",
        path: "/projects",
        icon: FolderKanban,
    },
    {
        name: "Tech Stack",
        path: "/tech-stack",
        icon: Layers3,
    },
    {
        name: "Contact",
        path: "/contact",
        icon: Mail,
    },
];



function Navbar() {
    const { theme, toggleTheme } = useTheme();

    const [menuOpen, setMenuOpen] = useState(false);

    const location = useLocation();

    // Close mobile Menu when Navigating
    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    // Close menu when pressing Escape
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    return (
        <header className="navbar-wrapper">
            <nav className="portfolio-navbar">

                {/* Logo */}
                <NavLink
                    to="/"
                    className="navbar-logo"
                    aria-label="Orangemask Home"
                    onClick={() => setMenuOpen(false)}
                >
                    <span className="logo-icon">
                        <Code2 size={23} strokeWidth={2.5} />
                    </span>

                    <span className="logo-text">
                        orange<span>mask</span>
                        <span className="logo-dot">.</span>
                    </span>
                </NavLink>

                {/* desktop Navigation */}
                <div className="navbar-links">
                    {navLinks.map((link) => {
                        const Icon = link.icon;

                        return (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                end={link.path === "/"}
                                className={({ isActive }) =>
                                    `nav-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon size={17} strokeWidth={2} />
                                <span>{link.name}</span>
                            </NavLink>
                        );
                    })}
                </div>

                {/* Navbar Icons */}
                <div className="navbar-actions">

                    {/* Theme Toggle */}
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        title="Toggle theme"
                        type="button"
                    >
                        {theme === "dark" ? (
                            <Sun size={19} />
                        ) : (
                            <Moon size={19} />
                        )}
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        type="button"
                    >
                        {menuOpen ? (
                            <X size={23} />
                        ) : (
                            <Menu size={23} />
                        )}
                    </button>

                </div>
            </nav>

            {/* Mobile Navigation */}
            <div
                id="mobile-navigation"
                className={`mobile-navigation ${menuOpen ? "open" : ""}`}
                aria-hidden={!menuOpen}
                inert={!menuOpen}
            >
                <div className="mobile-nav-header">
                    <span>Navigation</span>
                    <span className="mobile-nav-label">Menu</span>
                </div>

                <div className="mobile-nav-links">
                    {navLinks.map((link) => {
                        const Icon = link.icon;

                        return (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                end={link.path === "/"}
                                className={({ isActive }) =>
                                    `mobile-nav-link ${isActive ? "active" : ""}`
                                }
                                onClick={() => setMenuOpen(false)}
                                tabIndex={menuOpen ? 0 : -1}
                            >
                                <span className="mobile-link-icon">
                                    <Icon size={19} />
                                </span>

                                <span>{link.name}</span>

                                <span className="mobile-link-arrow">↗</span>
                            </NavLink>
                        );
                    })}
                </div>
            </div>
        </header>
    );
}

export default Navbar;