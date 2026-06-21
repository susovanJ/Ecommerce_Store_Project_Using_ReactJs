import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
    const [visible, setVisible] = useState(false);

    const {setShowSearch, getCartCount} = useContext(ShopContext);
    
    return (
        <div className="flex items-center justify-between py-5 font-medium">

            <Link to='/'>
                <img src={assets.logo} className="w-36" alt="" />
            </Link> 

            <ul className="hidden sm:flex gap-5 text-sm text-gray-700">

                <NavLink to={"/"} className="flex flex-col items-center gap-1">
                    <p>HOME</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
                </NavLink>

                <NavLink
                    to={"/collection"}
                    className="flex flex-col items-center gap-1"
                >
                    <p>COLLECTION</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
                </NavLink>


                <NavLink to={"/about"} className="flex flex-col items-center gap-1">
                    <p>ABOUT</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
                </NavLink>

                <NavLink to={"/contact"} className="flex flex-col items-center gap-1">
                    <p>CONTACT</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
                </NavLink>

            </ul>

            <div className="flex items-center gap-6">

                
                <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className="w-5 cursor-pointer" alt="" />
                

                <div className="group relative">
                    <Link to='/login'>
                        <img
                            src={assets.profile_icon}
                            className="w-5 cursor-pointer"
                            alt=""
                        />
                    </Link>
                    <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-5">
                        <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
                            <p className="cursor-pointer hover:text-black">My Profile</p>
                            <p className="cursor-pointer hover:text-black">Orders</p>
                            <p className="cursor-pointer hover:text-black">Logout</p>
                        </div>
                    </div>
                </div>
                
                <Link to={"/cart"} className="relative">
                    <img src={assets.cart_icon} className="w-5 min-w-5" alt="" />
                    <p className="absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
                        {getCartCount()}
                    </p>
                </Link>

                <img
                    onClick={() => setVisible(true)}
                    src={assets.menu_icon}
                    className="w-5 cursor-pointer sm:hidden"
                    alt=""
                />
            </div>

            {/* Sidebar menu for small screens */}
            <div
                className={`fixed top-0 right-0 bottom-0 z-50 overflow-hidden transition-all duration-500 ease-in-out ${visible ? "w-full" : "w-0"}`}
            >
                {/* Glass Background */}
                <div className="h-full w-full bg-white/95 backdrop-blur-xl flex flex-col">
                    {/* Top Section */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
                        <h2 className="text-2xl font-bold tracking-wide">MENU</h2>
                        <div onClick={() => setVisible(false)} className="p-2 rounded-full hover:bg-black hover:text-white transition-all duration-300 cursor-pointer">
                            <img
                                className="h-4 rotate-180"
                                src={assets.dropdown_icon}
                                alt=""
                            />
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex flex-col mt-6 px-5 gap-4">

                        <NavLink onClick={() => setVisible(false)} to="/" className="group flex items-center justify-between px-5 py-4 rounded-2xl bg-gray-100 hover:bg-black hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
                            <span className="text-lg font-semibold tracking-wide">HOME</span>
                            <span className="translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                                →
                            </span>
                        </NavLink>

                        <NavLink onClick={() => setVisible(false)} to="/collection" className="group flex items-center justify-between px-5 py-4 rounded-2xl bg-gray-100 hover:bg-black hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
                            <span className="text-lg font-semibold tracking-wide">
                                COLLECTION
                            </span>
                            <span className="translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                                →
                            </span>
                        </NavLink>

                        <NavLink onClick={() => setVisible(false)} to="/about" className="group flex items-center justify-between px-5 py-4 rounded-2xl bg-gray-100 hover:bg-black hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
                            <span className="text-lg font-semibold tracking-wide">ABOUT</span>
                            <span className="translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                                →
                            </span>
                        </NavLink>

                        <NavLink onClick={() => setVisible(false)} to="/contact" className="group flex items-center justify-between px-5 py-4 rounded-2xl bg-gray-100 hover:bg-black hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
                            <span className="text-lg font-semibold tracking-wide">
                                CONTACT
                            </span>
                            <span className="translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                                →
                            </span>
                        </NavLink>

                    </div>
                    {/* Bottom Branding */}
                    <div className="mt-auto p-6">
                        <div className="rounded-3xl bg-black text-white p-5 shadow-2xl">
                            <p className="text-sm uppercase tracking-[4px] text-gray-400">
                                Fashion Store
                            </p>
                            <h3 className="text-2xl font-bold mt-2 leading-tight">
                                Discover Your Style
                            </h3>
                            <button className="mt-4 w-full bg-white text-black py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300">
                                Explore Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Navbar;
