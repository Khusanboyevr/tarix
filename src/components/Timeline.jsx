import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';

const Timeline = ({ events }) => {
    return (
        <div className="relative container mx-auto px-4 py-12">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-history-gold/30"></div>

            <div className="space-y-12">
                {events.map((event, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                            }`}
                    >
                        {/* Content Side */}
                        <div className={`w-full md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'text-left md:text-left' : 'text-left md:text-right'}`}>
                            {event.link ? (
                                <Link to={event.link} className="glass p-6 hover:border-history-gold/50 transition-colors group cursor-pointer relative overflow-hidden block">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-history-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className={`flex items-center gap-2 text-history-gold font-bold mb-2 ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                                        <Calendar size={16} />
                                        <span>{event.year}</span>
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-history-burgundy mb-2">{event.title}</h3>
                                    <p className="text-history-slate opacity-80 mb-4">{event.description}</p>

                                    <div className={`flex items-center gap-1 text-history-burgundy font-medium text-sm ${index % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>
                                        <span>Batafsil o'qish</span>
                                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </Link>
                            ) : (
                                <div className="glass p-6 hover:border-history-gold/50 transition-colors group cursor-pointer relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-history-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className={`flex items-center gap-2 text-history-gold font-bold mb-2 ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                                        <Calendar size={16} />
                                        <span>{event.year}</span>
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-history-burgundy mb-2">{event.title}</h3>
                                    <p className="text-history-slate opacity-80 mb-4">{event.description}</p>

                                    <div className={`flex items-center gap-1 text-history-burgundy font-medium text-sm ${index % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>
                                        <span>Batafsil o'qish</span>
                                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Center Dot */}
                        <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-history-gold rounded-full transform -translate-x-1/2 border-4 border-history-parchment shadow-lg z-10"></div>

                        {/* Empty Side (for layout balance) */}
                        <div className="hidden md:block w-[calc(50%-2rem)]"></div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;
