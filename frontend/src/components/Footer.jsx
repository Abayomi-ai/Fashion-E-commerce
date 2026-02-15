import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';

/**
 * Footer Component
 * Provides primary business information, links, and copyright notices.
 */
const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    {/* Brand and Description */}
                    <div className="space-y-8 xl:col-span-1">
                        <h1 className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                            ABDIDO
                        </h1>
                        <p className="text-gray-400 text-base leading-relaxed">
                            Premium fashion for the modern individual. <br />
                            Quality, style, and sustainability at the core of every stitch.
                        </p>
                        <div className="flex space-x-6">
                            {/* Social media icons will be added here later */}
                        </div>
                    </div>
                    {/* Navigation and Contact */}
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xs font-black text-white tracking-[0.2em] uppercase mb-6">Collections</h3>
                                <ul className="space-y-4">
                                    <li><a href="/shop?category=Men" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Men's Apparel</a></li>
                                    <li><a href="/shop?category=Women" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Women's Apparel</a></li>
                                    <li><a href="/shop?category=Accessories" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Premium Accessories</a></li>
                                    <li><a href="/shop?category=Shoes" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Footwear</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xs font-black text-white tracking-[0.2em] uppercase mb-6">Support</h3>
                                <ul className="space-y-4">
                                    <li><a href="#" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Size Guide</a></li>
                                    <li><a href="#" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Shipping Policy</a></li>
                                    <li><a href="/returns-exchanges" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Returns & Exchanges</a></li>
                                    <li><a href="/privacy-policy" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-gray-800 pt-8 md:border-t-0 md:pt-0">
                            <h3 className="text-xs font-black text-white tracking-[0.2em] uppercase mb-6">Contact Us</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4 text-gray-400 group">
                                    <div className="mt-1 p-2 bg-gray-800 rounded-lg group-hover:bg-indigo-600 transition-colors">
                                        <FaEnvelope className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Email</p>
                                        <a href="mailto:Aladeabayomi07@gmail.com" className="text-sm hover:text-white transition-colors">Aladeabayomi07@gmail.com</a>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 text-gray-400 group">
                                    <div className="mt-1 p-2 bg-gray-800 rounded-lg group-hover:bg-indigo-600 transition-colors">
                                        <FaPhone className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Phone</p>
                                        <a href="tel:09044060640" className="text-sm hover:text-white transition-colors">09044060640</a>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 text-gray-400 group">
                                    <div className="mt-1 p-2 bg-gray-800 rounded-lg group-hover:bg-indigo-600 transition-colors">
                                        <FaMapMarkerAlt className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Address</p>
                                        <p className="text-sm leading-relaxed">
                                            12 Imoru Street, <br />
                                            Iwaya, Yaba, Lagos
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/* Copyright Section */}
                <div className="mt-12 border-t border-gray-800 pt-8">
                    <p className="text-base text-gray-400 xl:text-center">
                        &copy; 2026 Abdido Fashion. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
