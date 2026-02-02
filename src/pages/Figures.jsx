import React from 'react';
import { motion } from 'framer-motion';
import { User, Scroll, Quote, ArrowLeft, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Figures = () => {
    const figures = [
        {
            id: 1,
            name: "Amir Shohmurod",
            title: "Amiri Ma'sum (Begunoh Amir)",
            period: "1785-1800",
            description: "Xalq orasida “amiri ma’sum” – begunoh amir sifatida nom chiqargan Shohmurod, manbalarda ta’kidlanganidek, darveshona hayot kechirgan, ovqatlanishi va yeb-ichishi ham oddiy bo‘lgan edi. Uning kundalik xarajatlari bir tangadan oshmagan. U o‘z sharafiga turli dabdabali tadbirlar uyushtirilishiga yo‘l qo‘ymas edi.",
            quote: "Uning saroyida zarracha dabdaba yo‘q edi... Kun kechirish uchun nihoyatda kam pul xarj qilinardi. Shu sababli u turli qo‘l mehnati bilan mashg‘ul bo‘lardi va tirikchiligi shundan edi. U hech kimnikidan farq qilmaydigan oddiy kiyim kiyardi. Uning odatiy ovqati non va suv edi. Xalq unga alohida ehtirom bilan munosabatda bo‘lardi...",
            quoteAuthor: "Timofey Burnashev (1794-yil)",
            icon: Crown
        }
    ];

    return (
        <div className="min-h-screen bg-history-parchment pt-20">
            {/* Hero Section */}
            <div className="bg-history-burgundy text-history-gold py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 container mx-auto px-4"
                >
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Tarixiy Shaxslar</h1>
                    <p className="text-xl text-history-parchment/80 max-w-2xl mx-auto">
                        O'zbekiston tarixida o'chmas iz qoldirgan buyuk hukmdorlar va davlat arboblari
                    </p>
                </motion.div>
            </div>

            <div className="container mx-auto px-4 py-12 max-w-6xl">
                <Link to="/" className="inline-flex items-center gap-2 text-history-burgundy hover:text-history-gold transition-colors mb-12 font-medium group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Asosiy sahifaga qaytish
                </Link>

                <div className="grid gap-12">
                    {figures.map((figure, index) => (
                        <motion.div
                            key={figure.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/60 backdrop-blur-sm border border-history-burgundy/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all"
                        >
                            <div className="grid md:grid-cols-[1fr_2fr] gap-0">
                                <div className="bg-history-burgundy p-8 text-white flex flex-col justify-center items-center text-center relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
                                    <figure.icon size={64} className="text-history-gold mb-4 relative z-10" />
                                    <h2 className="text-2xl font-serif font-bold text-history-gold relative z-10">{figure.name}</h2>
                                    <p className="text-white/80 font-medium relative z-10">{figure.title}</p>
                                    <div className="mt-4 px-3 py-1 bg-white/10 rounded-full text-sm border border-white/20 relative z-10">
                                        {figure.period}
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="mb-6">
                                        <h3 className="text-xl font-serif font-bold text-history-burgundy mb-4 flex items-center gap-2">
                                            <User size={24} /> Shaxsiyati
                                        </h3>
                                        <p className="text-history-slate text-lg leading-relaxed">
                                            {figure.description}
                                        </p>
                                    </div>

                                    {figure.quote && (
                                        <div className="bg-history-gold/10 p-6 rounded-xl border-l-4 border-history-gold mt-6">
                                            <div className="flex gap-2 mb-2 text-history-burgundy">
                                                <Quote size={20} className="rotate-180" />
                                            </div>
                                            <p className="text-history-slate italic text-lg mb-4 pl-4 border-l border-history-burgundy/10">
                                                {figure.quote}
                                            </p>
                                            <div className="flex justify-end items-center gap-2">
                                                <div className="h-[1px] w-12 bg-history-burgundy/30"></div>
                                                <span className="text-sm font-bold text-history-burgundy uppercase tracking-wider">
                                                    {figure.quoteAuthor}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Figures;
