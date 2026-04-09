import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function Navbar() {
    const location = useLocation();
    const pathname = location.pathname;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const Links = [
        {
          title: "menu",
          link: "/menu",
        },
        {
          title: "about us",
          link: "/about-us",
        },
        {
          image: "/navimage.png",
          link: "/",
        },
        {
          title: "our ventures",
          link: "/our-ventures",
        },
        {
          title: "contact us",
          link: "/contact-us",
        },
    ];

    return (
        <div className="wrapper">
            <div className={`bg-[#3E2723]/50 border-b border-[#5e3b35] backdrop-blur-xl navbar px-4 sm:px-8 md:px-12 lg:px-20 py-2 fixed top-0 left-0 w-full z-30`}>
                {/* Desktop Navigation */}
                <ul className="hidden md:flex justify-between items-center">
                    {Links.map((el, i) => (
                        <li key={i}>
                            {el.title ? (
                                <div className={`cursor-pointer ${
                                    pathname === el.link ? "text-big font-semibold" : "text-title"
                                } hover:scale-105 hover:text-big w-[100px]`}>
                                    <Link className="text-base lg:text-lg whitespace-nowrap font-fustat capitalize" to={el.link}>
                                        {el.title}
                                    </Link>
                                </div>
                            ) : (
                                <div className="cursor-pointer hover:scale-110">
                                    <Link to="/">
                                        <img
                                            height={70}
                                            width={70}
                                            src="/navimage.png"
                                            alt="Yak Donut Logo"
                                        />
                                    </Link>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
                {/* Mobile Navigation */}
                <div className="md:hidden">
                <div className=" flex justify-between items-center">
                    <Link to="/">
                        <img
                            height={50}
                            width={50}
                            src="/navimage.png"
                            alt="Yak Donut Logo"
                        />
                    </Link>
                    
                    {/* Hamburger Icon */}
                    <button onClick={toggleMenu} className="focus:outline-none">
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="24" 
                            height="24" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            className="text-title"
                        >
                            {isMenuOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </>
                            ) : (
                                <>
                                    <line x1="3" y1="12" x2="21" y2="12"></line>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <line x1="3" y1="18" x2="21" y2="18"></line>
                                </>
                            )}
                        </svg>
                    </button>
                </div>
                </div>


                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-[#3E2723] border-b border-[#5e3b35] py-4 px-4 z-40">
                        <ul className="flex flex-col gap-4">
                            {Links.filter(link => link.title).map((el, i) => (
                                <li 
                                    key={i} 
                                    className={`cursor-pointer ${
                                        pathname === el.link ? "text-big font-semibold" : "text-title"
                                    } hover:text-big`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <Link className="text-lg font-fustat capitalize block py-2" to={el.link}>
                                        {el.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Navbar;