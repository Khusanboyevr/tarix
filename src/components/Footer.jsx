import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-history-slate text-white pt-10 pb-6 border-t border-history-gold/30">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                {/* Brand */}
                <div className="col-span-1">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl font-serif font-bold text-history-gold">TARIX</span>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                        O'tmishni o'rganib, kelajakni quring.
                    </p>
                    <div className="flex gap-3">
                        <a href="#" className="p-1.5 bg-white/5 rounded-full hover:bg-history-gold hover:text-history-burgundy transition-all">
                            <Instagram size={18} />
                        </a>
                        <a href="#" className="p-1.5 bg-white/5 rounded-full hover:bg-history-gold hover:text-history-burgundy transition-all">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="p-1.5 bg-white/5 rounded-full hover:bg-history-gold hover:text-history-burgundy transition-all">
                            <Twitter size={18} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-sm font-bold mb-4 text-history-parchment uppercase tracking-wider">Bo'limlar</h3>
                    <ul className="space-y-2 text-sm">
                        {['Bosh Sahifa', 'Davrlar', 'Shaxslar'].map((item) => (
                            <li key={item}>
                                <a href="#" className="text-gray-400 hover:text-history-gold transition-colors flex items-center gap-2">
                                    <span className="w-1 h-1 bg-history-gold rounded-full"></span>
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* External Links */}
                <div>
                    <h3 className="text-sm font-bold mb-4 text-history-parchment uppercase tracking-wider">Foydali Havolalar</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a href="https://ziyouz.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-history-gold transition-colors block">
                                Ziyouz.com - Kutubxona
                            </a>
                        </li>
                        <li>
                            <a href="https://lex.uz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-history-gold transition-colors block">
                                Lex.uz - Qonunlar
                            </a>
                        </li>
                        <li>
                            <a href="https://natlib.uz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-history-gold transition-colors block">
                                Milliy Kutubxona
                            </a>
                        </li>
                        <li>
                            <a href="https://history.uz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-history-gold transition-colors block">
                                O'zbekiston Tarixi Instituti
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-sm font-bold mb-4 text-history-parchment uppercase tracking-wider">Bog'lanish</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-3 text-gray-400">
                            <MapPin className="text-history-gold mt-0.5 flex-shrink-0" size={16} />
                            <span>Toshkent, Chilonzor, Bunyodkor 1</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-400">
                            <Phone className="text-history-gold flex-shrink-0" size={16} />
                            <span>+998 71 123 45 67</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-400">
                            <Mail className="text-history-gold flex-shrink-0" size={16} />
                            <span>info@tarix.uz</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/5 pt-6 text-center text-gray-600 text-xs">
                <p>&copy; {new Date().getFullYear()} Tarix.uz. Barcha huquqlar himoyalangan.</p>
            </div>
        </footer>
    );
};

export default Footer;
