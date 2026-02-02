import React from 'react';
import { motion } from 'framer-motion';
import { Pyramid, Scroll, Landmark } from 'lucide-react';

const AncientWorld = () => {
    return (
        <div className="min-h-screen bg-history-parchment pt-20">
            {/* Hero Section */}
            <div className="relative h-[60vh] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=2000"
                    alt="Ancient Pyramids"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-history-parchment via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-history-burgundy mb-4"
                    >
                        Antik Dunyo
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-history-slate max-w-2xl"
                    >
                        Sivilizatsiyaning beshigi: Misr ehromlaridan Rim kolizeyigacha bo'lgan buyuk sayohat.
                    </motion.p>
                </div>
            </div>

            {/* Content Grid */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Section 1: Misr */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-history-gold/20 rounded-full text-history-burgundy">
                                <Pyramid size={32} />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-history-burgundy">Qadimgi Misr</h2>
                        </div>
                        <p className="text-history-slate leading-relaxed mb-4">
                            Nil daryosi bo'yida gullab-yashnagan buyuk sivilizatsiya. Fir'avnlar hukmronligi,
                            buyuk piramidalar qurilishi va iyeroglif yozuvlarining paydo bo'lishi bu davrning
                            eng muhim belgilaridir. Ular tibbiyot, matematika va astronomiyada ulkan yutuqlarga erishganlar.
                        </p>
                        <img
                            src="https://images.unsplash.com/photo-1568684344535-62181512b322?auto=format&fit=crop&q=80&w=800"
                            alt="Egyptian Art"
                            className="w-full h-48 object-cover rounded-lg shadow-md mt-4"
                        />
                    </motion.div>

                    {/* Section 2: Yunoniston */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-history-gold/20 rounded-full text-history-burgundy">
                                <Landmark size={32} />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-history-burgundy">Qadimgi Yunoniston</h2>
                        </div>
                        <p className="text-history-slate leading-relaxed mb-4">
                            Demokratiya, falsafa va teatr san'atining vatani. Suqrot, Platon va Aristotel kabi
                            buyuk faylasuflar yashab o'tgan davr. Afina va Sparta shaharlari o'rtasidagi raqobat
                            va hamkorlik butun g'arb madaniyatiga asos soldi.
                        </p>
                        <img
                            src="https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&q=80&w=800"
                            alt="Greek Architecture"
                            className="w-full h-48 object-cover rounded-lg shadow-md mt-4"
                        />
                    </motion.div>
                </div>

                {/* Fact Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 p-8 bg-history-burgundy text-history-parchment rounded-2xl relative overflow-hidden"
                >
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <Scroll size={64} className="text-history-gold flex-shrink-0" />
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Qiziqarli Fakt</h3>
                            <p className="text-lg opacity-90">
                                Aleksandriya kutubxonasi qadimgi dunyoning eng yirik ilm markazi bo'lib,
                                unda 700,000 dan ortiq papirus o'ramlari saqlangan. Bu insoniyatning
                                to'plangan bilim xazinasi edi.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AncientWorld;
