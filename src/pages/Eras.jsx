import React from 'react';
import { motion } from 'framer-motion';
import Timeline from '../components/Timeline';

const Eras = () => {
    const events = [
        {
            year: "XVIII asr boshi",
            title: "Farg'ona vodiysining ajralib chiqishi",
            description: "Buxoro xonligi tarkibidan Farg'ona vodiysining ajralib chiqishi va Qo'qon xonligining tashkil topishi siyosiy parchalanishni kuchaytirdi."
        },
        {
            year: "1740-yil",
            title: "Nodirshohning yurishi",
            description: "Eron shohi Nodirshoh Buxoro va Samarqandni egalladi. Abulfayzxon uning vassalligini qabul qilishga majbur bo'ldi."
        },
        {
            year: "1743-yil",
            title: "Muhammad Hakimbiy vafoti",
            description: "Mang'itlar yetakchisi, otaliq Muhammad Hakimbiy vafot etdi. O'rniga o'g'li Muhammad Rahimbiy keldi."
        },
        {
            year: "1747-yil",
            title: "Nodirshohning o'ldirilishi",
            description: "Eron shohining o'limi Muhammad Rahimbiyning mustaqil siyosat yuritishi va Buxoro taxtini egallashiga yo'l ochdi."
        },
        {
            year: "1756-yil",
            title: "Mang'itlar sulolasi hokimiyatga kelishi",
            description: "Muhammad Rahimbiy Buxoro taxtini to'la egalladi va o'zini 'Amir' deb e'lon qildi. Ashtarxoniylar sulolasi tugatildi.",
            link: "/mangitlar"
        },
        {
            year: "1758-yil",
            title: "Amir Doniyolbiy hukmronligi",
            description: "Muhammad Rahimbiy vafotidan so'ng hokimiyat uning amakisi Doniyolbiyga (1758-1785) o'tdi."
        }
    ];

    return (
        <div className="pt-24 min-h-screen bg-history-parchment">
            <div className="container mx-auto px-4 mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <div className="inline-block p-2 px-4 rounded-full bg-history-burgundy/10 text-history-burgundy font-bold mb-4">
                        Xronologiya
                    </div>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-history-burgundy mb-6">
                        Muhim Sanalar
                    </h1>
                    <p className="text-lg text-history-slate">
                        Buxoro xonligidagi inqirozdan Mang'itlar davlatining yuksalishigacha bo'lgan davr xronologiyasi.
                    </p>
                </motion.div>
            </div>

            <div className="pb-20">
                <Timeline events={events} />
            </div>
        </div>
    );
};

export default Eras;
