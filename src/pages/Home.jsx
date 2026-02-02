import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { History, Crown, Scroll, ArrowRight, Sword } from 'lucide-react';

import cavalryImage from '../assets/cavalry.jpg';

const Home = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <header className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Ark_of_Bukhara_04.jpg/1280px-Ark_of_Bukhara_04.jpg"
                        alt="Buxoro Arki"
                        className="w-full h-full object-cover opacity-40 scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-history-burgundy/30 via-transparent to-history-parchment"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block p-2 px-4 rounded-full bg-history-gold/20 backdrop-blur-md border border-history-gold/50 text-history-gold font-bold mb-6">
                            9-sinf O'zbekiston Tarixi | 14-mavzu
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-history-burgundy mb-6 tracking-tight drop-shadow-sm">
                            MANG‘ITLAR BOSHQARUVI DAVRI
                        </h1>
                        <div className="h-1.5 w-32 bg-history-gold mx-auto mb-8 rounded-full"></div>
                        <p className="text-xl md:text-2xl text-history-slate mb-10 font-serif italic max-w-3xl mx-auto leading-relaxed">
                            "1756-yili Buxoroda hokimiyat tepasiga yangi sulola – mang‘itlar sulolasi keladi va davlatni 1920-yilgacha idora qiladi."
                        </p>
                        <div className="flex flex-col sm:flex-row gap-5 justify-center">
                            <Link to="/mangitlar" className="btn-primary flex items-center justify-center gap-3 text-lg py-3 px-8 shadow-xl shadow-history-gold/20">
                                Mavzuni boshlash <ArrowRight size={22} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </header>

            {/* Visual Strip - Cavalry */}
            <section className="h-[40vh] relative overflow-hidden flex items-center justify-center bg-fixed bg-center bg-cover" style={{ backgroundImage: `url(${cavalryImage})` }}>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-center text-white px-4">
                    <h2 className="text-4xl font-serif font-bold mb-2 text-history-gold">Buyuk O'tmish</h2>
                    <p className="text-xl opacity-90">Sarquarda va lashkarlar jasorati</p>
                </div>
            </section>

            {/* Key Figures Section */}
            <section className="py-24 px-4 max-w-7xl mx-auto bg-white/50 rounded-3xl my-12 shadow-sm border border-history-gold/10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title">Sulola Asoschilari</h2>
                    <p className="text-history-slate max-w-2xl mx-auto mt-4 text-lg">
                        Buxoro xonligidagi siyosiy inqiroz va mang'itlar sulolasining hokimiyat tepasiga kelishi.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <motion.div whileHover={{ y: -10 }} className="glass p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Sword size={100} />
                        </div>
                        <div className="w-16 h-16 bg-history-burgundy/10 rounded-2xl flex items-center justify-center mb-6 text-history-burgundy">
                            <Crown size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-history-burgundy mb-3">Muhammad Hakimbiy</h3>
                        <p className="text-history-slate opacity-90 leading-relaxed">
                            Ashtarxoniylar saroyida miroxur va parvonachi lavozimlaridan boshlab,
                            otaliq va qushbegi darajasiga ko'tarilgan. Mang‘itlar sulolasining hokimiyatga kelishi uchun zamin yaratgan.
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div whileHover={{ y: -10 }} className="glass p-8 relative overflow-hidden group border-history-gold/40 border-2">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Crown size={100} />
                        </div>
                        <div className="w-16 h-16 bg-history-gold rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-history-gold/30">
                            <Crown size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-history-burgundy mb-3">Muhammad Rahimbiy</h3>
                        <p className="text-history-slate opacity-90 leading-relaxed">
                            1756-yilda hokimiyatni to‘la egallagan. Chingiziy bo‘lmagani uchun "Xon" emas, "Amir" unvonini qabul qilgan.
                            Davlatni markazlashtirish uchun qattiq kurashgan.
                        </p>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div whileHover={{ y: -10 }} className="glass p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Scroll size={100} />
                        </div>
                        <div className="w-16 h-16 bg-history-burgundy/10 rounded-2xl flex items-center justify-center mb-6 text-history-burgundy">
                            <History size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-history-burgundy mb-3">Tarixiy Burilish</h3>
                        <p className="text-history-slate opacity-90 leading-relaxed">
                            1740-yilda Nodirshohning hujumi va 1747-yilda o'ldirilishi mintaqadagi siyosiy vaziyatni o'zgartirib,
                            yangi sulolaning yuksalishiga yo'l ochdi.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="py-24 bg-history-burgundy text-history-parchment relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute right-0 top-0 w-96 h-96 bg-history-gold rounded-full blur-[100px]"></div>
                    <div className="absolute left-0 bottom-0 w-96 h-96 bg-history-gold rounded-full blur-[100px]"></div>
                </div>

                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <Crown size={48} className="mx-auto mb-6 text-history-gold opacity-80" />
                        <p className="text-2xl md:text-4xl font-serif italic mb-8 leading-snug">
                            "Muhammad Rahimbiy yirik yer egalarining davlatni boshqarish ishlarida shu vaqtgacha davom etib kelgan aralashuvlarini keskin kamaytirishga erisha oladi."
                        </p>
                        <div className="h-px w-24 bg-history-gold/50 mx-auto"></div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
