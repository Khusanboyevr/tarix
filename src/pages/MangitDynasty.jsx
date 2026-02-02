import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Shield, TrendingDown, Users, ArrowLeft, Scroll, Key, Scale, Sword, Coins, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import bukharaFlag from '../assets/bukhara_flag.png';
import cavalryImage from '../assets/cavalry.jpg';

const MangitDynasty = () => {
    return (
        <div className="min-h-screen bg-history-parchment pt-20">
            {/* Hero Section */}
            <div className="relative h-[70vh] overflow-hidden flex items-center justify-center bg-history-burgundy">
                <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>

                <img
                    src={cavalryImage}
                    alt="Bukhara Cavalry Battle"
                    className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay grayscale-[30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-history-burgundy via-transparent to-history-burgundy/80"></div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-5 py-2 mb-6 border border-history-gold/50 rounded-full bg-black/40 backdrop-blur-sm text-history-gold text-sm font-medium tracking-wider uppercase">
                            <Crown size={16} /> Buxoro Amirligi
                        </div>
                        <h1 className="text-5xl md:text-8xl font-serif font-bold text-history-gold mb-8 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                            Mang‘itlar Sulolasi
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
                            Markaziy Osiyo tarixidagi eng qudratli va uzoq hukmronlik qilgan sulolalardan biri (1756–1920)
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 max-w-6xl">
                {/* Back Link */}
                <Link to="/" className="inline-flex items-center gap-2 text-history-burgundy hover:text-history-gold transition-colors mb-12 font-medium group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Asosiy sahifaga qaytish
                </Link>

                {/* Flag and Symbols Section (New) */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24 grid md:grid-cols-2 gap-12 items-center"
                >
                    <div className="order-2 md:order-1 relative group">
                        <div className="absolute -inset-2 bg-gradient-to-r from-history-gold to-history-burgundy rounded-2xl opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500"></div>
                        <img
                            src={bukharaFlag}
                            alt="Buxoro Amirligi Bayrog'i"
                            className="relative rounded-xl shadow-2xl border-4 border-history-gold/20 w-full object-cover transform transition-transform duration-500 hover:scale-[1.02]"
                        />
                        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur text-white text-xs px-3 py-1 rounded-full border border-white/20">
                            Buxoro Amirligi Bayrog'i va Gerbi
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <h2 className="section-title text-left mb-6">Davlat Ramzlari</h2>
                        <p className="text-history-slate text-lg leading-relaxed mb-6">
                            Buxoro amirligi o'ziga xos davlat ramzlariga ega bo'lgan. Bayroqdagi yarim oy va yulduz islom olamining an'anaviy ramzlari hisoblangan.
                        </p>
                        <div className="bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-history-burgundy/10">
                            <ul className="space-y-4">
                                <li className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-history-burgundy text-history-gold flex items-center justify-center font-bold">1</div>
                                    <span className="text-history-slate font-medium">Yashil fon - islom dini va tabiat uyg'unligi</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-history-gold text-history-burgundy flex items-center justify-center font-bold">2</div>
                                    <span className="text-history-slate font-medium">Oltin rangli yozuvlar - Qur'on oyatlari va hukmdor ismi</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </motion.section>

                {/* 1. Inqiroz (Crisis) */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <TrendingDown size={32} className="text-history-burgundy" />
                        <h2 className="section-title mb-0">XVIII Asr Inqirozi</h2>
                    </div>
                    <div className="glass p-8 border-l-4 border-history-burgundy grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <p className="text-history-slate text-lg leading-relaxed mb-4">
                                XVIII asr 40-yillarida Buxoro xonligida siyosiy va iqtisodiy inqiroz avj oldi.
                                <strong> Farg‘ona vodiysining ajralib chiqishi</strong> va markaziy hokimiyatning zaiflashuvi mamlakatni parchalanish xavfi ostida qoldirdi.
                            </p>
                            <ul className="space-y-3 text-history-slate">
                                <li className="flex items-start gap-3">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-history-burgundy"></div>
                                    <span>Ashtarxoniylar sulolasi (Abulfayzxon) davrida xalqning moddiy ahvoli og'irlashdi.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-history-burgundy"></div>
                                    <span><strong>1740-yil:</strong> Eron shohi Nodirshohning hujumi oqibatida Buxoro va Samarqand talandi.</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-history-burgundy/5 p-6 rounded-xl border border-history-burgundy/10">
                            <h3 className="font-serif font-bold text-xl text-history-burgundy mb-3">Tarixiy Saboq</h3>
                            <p className="italic text-history-slate/80">
                                "Tashqi dushman hujumi va ichki nizolar har qanday davlatni jar yoqasiga olib keladi. Mang'itlar ana shunday qaltis vaziyatda hokimiyatga keldi."
                            </p>
                        </div>
                    </div>
                </motion.section>

                {/* 2. Sulola Asoschilari (Founders) */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="section-title mb-10">Sulola Asoschilari</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="glass p-8 relative overflow-hidden group hover:bg-white/80 transition-colors">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Users size={120} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-history-burgundy mb-4">Muhammad Hakimbiy</h3>
                            <p className="text-history-slate leading-relaxed mb-4">
                                Ashtarxoniylar saroyida <strong>miroxur</strong>, <strong>parvonachi</strong>, keyinroq <strong>otaliq va qushbegi</strong> lavozimlarida ishlagan.
                            </p>
                            <div className="p-4 bg-history-gold/10 rounded-lg border border-history-gold/30">
                                <p className="text-sm font-medium text-history-burgundy">
                                    Mang'itlar qavmining yo'lboshchisi sifatida markaziy hokimiyatni mustahkamlash uchun qat'iy kurash olib borgan.
                                </p>
                            </div>
                        </div>

                        <div className="glass p-8 bg-history-burgundy text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Crown size={120} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-history-gold mb-4">Muhammad Rahimbiy</h3>
                            <p className="text-white/90 leading-relaxed mb-4">
                                Muhammad Hakimbiyning o'g'li. <strong>1756-yilda</strong> Buxoro taxtini to'la egallab, o'zini <strong>Amir</strong> deb e'lon qilgan.
                            </p>
                            <div className="p-4 bg-white/10 rounded-lg border border-white/20">
                                <p className="text-sm font-medium text-history-gold">
                                    "Xon" emas, "Amir" - chunki ular Chingizxon avlodidan (oz oltin urug‘idan) bo‘lmagan.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* 3. Amir Shohmurod va Islohotlar */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <Coins size={32} className="text-history-burgundy" />
                        <h2 className="section-title mb-0">Amir Shohmurod Islohotlari (1785-1800)</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-8">
                        <div className="glass p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-history-burgundy/10 rounded-full flex items-center justify-center mx-auto mb-4 text-history-burgundy">
                                <Users size={32} />
                            </div>
                            <h4 className="font-bold text-lg mb-2">Darveshona Hayot</h4>
                            <p className="text-sm text-history-slate">
                                "Amiri Ma'sum" (Begunoh amir). Kundalik xarajatlari bir tangadan oshmagan, oddiy kiyim kiygan.
                            </p>
                        </div>
                        <div className="glass p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-history-burgundy/10 rounded-full flex items-center justify-center mx-auto mb-4 text-history-burgundy">
                                <Scroll size={32} />
                            </div>
                            <h4 className="font-bold text-lg mb-2">Tarxon Yorlig'i</h4>
                            <p className="text-sm text-history-slate">
                                Buxoro aholisini soliqlardan ozod qilgan. Zarafshon vohasida yerlarni tekinga tarqatgan.
                            </p>
                        </div>
                        <div className="glass p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-history-burgundy/10 rounded-full flex items-center justify-center mx-auto mb-4 text-history-burgundy">
                                <Sword size={32} />
                            </div>
                            <h4 className="font-bold text-lg mb-2">Hududiy Birlashuv</h4>
                            <p className="text-sm text-history-slate">
                                Nodirshoh bosib olgan Marvni qaytargan. Rossiya (Yekaterina II) bilan diplomatik aloqa o'rnatgan.
                            </p>
                        </div>
                    </div>

                    {/* Quote Block */}
                    <div className="bg-history-slate text-history-parchment p-10 rounded-2xl relative overflow-hidden shadow-xl">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Quote size={100} className="text-white" />
                        </div>
                        <div className="absolute top-0 left-0 w-2 h-full bg-history-gold"></div>
                        <p className="text-xl font-serif italic leading-relaxed mb-6 relative z-10">
                            "Uning saroyida zarracha dabdaba yo‘q edi... Kun kechirish uchun nihoyatda kam pul xarj qilinardi... U hech kimnikidan farq qilmaydigan oddiy kiyim kiyardi. Xalq unga alohida ehtirom bilan munosabatda bo‘lardi."
                        </p>
                        <p className="text-right text-history-gold font-bold flex items-center justify-end gap-2">
                            <span className="w-8 h-[1px] bg-history-gold"></span>
                            1794-yil, Timofey Burnashev (Rossiya elchisi)
                        </p>
                    </div>
                </motion.section>

                {/* 4. Amir Nasrulla */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="section-title mb-8">Amir Nasrulla (1827-1860)</h2>
                    <div className="glass p-8 relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/40"></div>
                        <div className="relative z-10">
                            <p className="text-history-slate mb-8 text-lg font-medium">
                                Amirlik hududini birlashtirish yo'lida keskin harakat qilgan hukmdor.
                            </p>
                            <ul className="grid md:grid-cols-2 gap-4">
                                <li className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-history-burgundy/5">
                                    <div className="bg-history-burgundy/10 p-2 rounded-full text-history-burgundy">
                                        <Sword size={20} />
                                    </div>
                                    <span className="font-medium text-history-slate">Shahrisabz va Kitobni 32 yurishdan so'ng bo'ysundirgan.</span>
                                </li>
                                <li className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-history-burgundy/5">
                                    <div className="bg-history-burgundy/10 p-2 rounded-full text-history-burgundy">
                                        <Shield size={20} />
                                    </div>
                                    <span className="font-medium text-history-slate">1842-yilda Qo'qonni vaqtincha zabt etgan.</span>
                                </li>
                                <li className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-history-burgundy/5">
                                    <div className="bg-history-burgundy/10 p-2 rounded-full text-history-burgundy">
                                        <Users size={20} />
                                    </div>
                                    <span className="font-medium text-history-slate">Muntazam qo'shin tuzib, qattiq tartib-intizom o'rnatgan.</span>
                                </li>
                                <li className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-history-burgundy/5">
                                    <div className="bg-history-burgundy/10 p-2 rounded-full text-history-burgundy">
                                        <Scroll size={20} />
                                    </div>
                                    <span className="font-medium text-history-slate">Rossiya bilan do'stona munosabat o'rnatishga uringan.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </motion.section>

                {/* New Section: Culture & Life */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 grid md:grid-cols-2 gap-12 items-center"
                >
                    <div className="order-2 md:order-1 relative">
                        <div className="absolute inset-0 bg-history-gold blur-2xl opacity-20"></div>
                        <img
                            src={cavalryImage}
                            alt="Buxoro aholisi kiyimlari 1911"
                            className="relative rounded-xl shadow-2xl border-4 border-history-burgundy/10 hover:sepia-[.3] transition-all duration-500 object-cover w-full h-96"
                        />
                        <p className="text-center text-xs text-history-slate mt-2 italic">SM. Prokudin-Gorsky fotosurati (XX asr boshi)</p>
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="flex items-center gap-3 mb-6">
                            <Users size={32} className="text-history-burgundy" />
                            <h2 className="section-title mb-0">Madaniyat va Hayot</h2>
                        </div>
                        <p className="text-history-slate text-lg leading-relaxed mb-6">
                            Mang'itlar davrida Buxoro madaniy va ma'naviy jihatdan yuksalishda davom etdi. Aholi hayotida islomiy qadriyatlar va an'anaviy hunarmandchilik muhim o'rin tutgan.
                        </p>
                        <div className="space-y-4">
                            <div className="glass p-4 rounded-lg border-l-4 border-history-gold">
                                <h4 className="font-bold text-history-burgundy mb-1">Hunarmandchilik</h4>
                                <p className="text-sm text-history-slate">Zardo'zlik, gilamchilik va misgarlik san'ati eng yuqori cho'qqiga chiqqan.</p>
                            </div>
                            <div className="glass p-4 rounded-lg border-l-4 border-history-burgundy">
                                <h4 className="font-bold text-history-burgundy mb-1">Pul Islohoti</h4>
                                <p className="text-sm text-history-slate">Amir Shohmurod davrida oltin va kumush tangalar zarb qilinib, yagona pul tizimi joriy etilgan.</p>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Architecture and Art Grid (New) */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24"
                >
                    <div className="flex items-center gap-4 mb-10">
                        <Shield size={32} className="text-history-burgundy" />
                        <h2 className="section-title mb-0">Me'morchilik va San'at</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 h-auto md:h-[500px]">
                        {/* Major Item - Sitorai Mokhi-Khosa */}
                        <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl cursor-pointer">
                            <img
                                src={bukharaFlag}
                                alt="Sitorai Mohi Xossa"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <h3 className="text-white font-bold text-xl">Sitorai Mohi Xossa</h3>
                                <p className="text-white/80 text-sm">Buxoro amirlarining yozgi saroyi. Yevropa va Sharq uslublari uyg'unligi.</p>
                            </div>
                        </div>

                        {/* Item 2 - Chor Minor */}
                        <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
                            <img
                                src={cavalryImage}
                                alt="Chor Minor"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <h3 className="text-white font-bold">Chor Minor</h3>
                                <p className="text-white/80 text-xs">To'rt minorali madrasa.</p>
                            </div>
                        </div>

                        {/* Item 3 - Kalyan Minaret */}
                        <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
                            <img
                                src={cavalryImage}
                                alt="Minorai Kalon"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <h3 className="text-white font-bold">Minorai Kalon</h3>
                                <p className="text-white/80 text-xs">Buxoro ramzi (XII asr).</p>
                            </div>
                        </div>

                        {/* Item 4 - Coin */}
                        <div className="md:col-span-2 relative group overflow-hidden rounded-2xl cursor-pointer bg-history-slate/10">
                            <img
                                src={bukharaFlag}
                                alt="Buxoro Tangasi"
                                className="w-full h-full object-cover mix-blend-multiply opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-history-gold/10 group-hover:bg-transparent transition-colors"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <h3 className="text-white font-bold">Buxoro Tangasi</h3>
                                <p className="text-white/80 text-xs">Amir Shohmurod islohoti natijasida zarb qilingan kumush tanga.</p>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* 5. Davlat Boshqaruvi (Administration) */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center gap-4 mb-10">
                        <Crown size={32} className="text-history-burgundy" />
                        <h2 className="section-title mb-0">Davlat Boshqaruv Tizimi</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {/* Qushbegi */}
                        <div className="glass p-6 hover:shadow-xl transition-all border-t-4 border-t-history-gold relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Crown size={80} />
                            </div>
                            <h3 className="font-bold text-xl text-history-burgundy mb-2 flex items-center gap-2 relative z-10">
                                <Key size={20} /> Qushbegi (Bosh Vazir)
                            </h3>
                            <p className="text-history-slate text-sm leading-relaxed relative z-10">
                                Oliy hukmdordan keyingi ikkinchi shaxs. Mamlakat boshqaruvi, moliya, soliq, xazina va poytaxt nazorati uning qo'lida bo'lgan.
                            </p>
                            <div className="mt-4 pt-4 border-t border-history-burgundy/10 relative z-10">
                                <p className="text-xs font-bold text-history-burgundy/80 uppercase mb-1">Qo'shimcha Vazifasi:</p>
                                <p className="text-xs text-history-slate">Poytaxt shahar va uning viloyati hokimi.</p>
                            </div>
                        </div>

                        {/* Devonbegi */}
                        <div className="glass p-6 hover:shadow-xl transition-all border-t-4 border-t-history-burgundy relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Scroll size={80} />
                            </div>
                            <h3 className="font-bold text-xl text-history-burgundy mb-2 flex items-center gap-2 relative z-10">
                                <Scroll size={20} /> Devonbegi
                            </h3>
                            <p className="text-history-slate text-sm leading-relaxed relative z-10">
                                Moliya vaziri ("Quyi qushbegi"). Asosan zakot yig‘ish bilan shug‘ullangan. Qarorgohi Arkdan pastda joylashgan.
                            </p>
                            <div className="mt-4 pt-4 border-t border-history-burgundy/10 relative z-10">
                                <p className="text-xs font-bold text-history-burgundy/80 uppercase mb-1">Mas'uliyati:</p>
                                <p className="text-xs text-history-slate">Qorako‘ldagi suv ta’minoti.</p>
                            </div>
                        </div>

                        {/* Otaliq */}
                        <div className="glass p-6 hover:shadow-xl transition-all border-t-4 border-t-history-slate relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Users size={80} />
                            </div>
                            <h3 className="font-bold text-xl text-history-burgundy mb-2 flex items-center gap-2 relative z-10">
                                <Users size={20} /> Otaliq
                            </h3>
                            <p className="text-history-slate text-sm leading-relaxed relative z-10">
                                Shahzodalar tarbiyasiga mas’ul amaldor.
                            </p>
                            <div className="mt-4 pt-4 border-t border-history-burgundy/10 relative z-10">
                                <p className="text-xs font-bold text-history-burgundy/80 uppercase mb-1">Suv Ta'minoti:</p>
                                <p className="text-xs text-history-slate">Samarqand va Buxoro o‘rtasidagi yerlarning sug'orish masalalari.</p>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Roles Grid */}
                    <div className="glass p-8 mb-12">
                        <h3 className="font-bold text-xl text-history-burgundy mb-6 border-b border-history-burgundy/10 pb-4">
                            Markaziy Boshqaruv Lavozimlari
                        </h3>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                            {[
                                { title: "Parvonachi", desc: "Hukmdor yorliqlarini yetkazuvchi, arab aholisi bilan ishlovchi." },
                                { title: "Dodxoh", desc: "Jabrlanuvchilar arzini amirga yetkazuvchi va javobini olib beruvchi." },
                                { title: "Inoq", desc: "Buyruqlarni oddiy xizmatchilarga yetkazuvchi va ijrosini nazorat qiluvchi." },
                                { title: "Ko‘kaldosh", desc: "Mamlakat miqyosidagi xavfsizlik xizmati boshlig'i." },
                                { title: "Lashkar To‘pchiboshisi", desc: "Harbiy vazir, artilleriya va harbiy ishlar boshlig'i." },
                                { title: "To‘qsabo (Bayroqdor)", desc: "Davlat bayrog‘ining saqlanishiga javobgar." },
                                { title: "Qo‘rchiboshi", desc: "Qurol-aslahaga mas’ul amaldor." },
                                { title: "Qorovulbegi", desc: "Shahar va yo‘llar posboni." },
                                { title: "Udaychi", desc: "Harbiy harakatlarda askarlarni taqsimlovchi." },
                                { title: "Shig‘ovul", desc: "Elchilar qabulini uyushtiruvchi." },
                                { title: "Kutvol", desc: "Qurilish ishlariga mas’ul shaxs." },
                                { title: "Bosh Xoja", desc: "Haram xodimlari boshlig‘i." }
                            ].map((role, idx) => (
                                <div key={idx} className="flex flex-col gap-1">
                                    <span className="font-bold text-history-burgundy text-lg">{role.title}</span>
                                    <span className="text-sm text-history-slate leading-snug">{role.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Judiciary & Religious - 2 Column Split */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="glass p-6 bg-history-parchment/50">
                            <h3 className="font-bold text-lg text-history-burgundy mb-4 flex items-center gap-2">
                                <Scale size={20} /> Diniy-Huquqiy Tizim
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-history-burgundy flex-shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-history-burgundy text-sm block">Qozi va Muftiy</span>
                                        <span className="text-xs text-history-slate">
                                            Shariat asoslari bo'yicha bilimdonlar. Muftiylarni tayinlash huquqi Buxoro <strong>Qozikaloniga</strong> berilgan.
                                        </span>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-history-burgundy flex-shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-history-burgundy text-sm block">Rais (Muhtasib)</span>
                                        <span className="text-xs text-history-slate">Shariat qoidalariga rioya qilinishini va bozorlardagi tarozilarni nazorat qilgan.</span>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-history-burgundy flex-shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-history-burgundy text-sm block">Sadr</span>
                                        <span className="text-xs text-history-slate">Vaqf mulklari hisob-kitobi va nazorati bilan shug‘ullanuvchi.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Additional Context Block */}
                        <div className="glass p-6 flex flex-col justify-center">
                            <h3 className="font-serif font-bold text-xl text-history-gold mb-3">Markazlashgan Boshqaruv</h3>
                            <p className="text-history-slate text-sm leading-relaxed mb-4">
                                "Mang‘itlar sulolasi davlatni boshqarishda asrlar davomida shakllangan o‘zbek davlatchilik an’analariga suyangan. Markaziy boshqaruv to‘laligicha dargohda mujassamlashgan."
                            </p>
                            <div className="bg-white/40 p-3 rounded-lg border border-white/50 text-center">
                                <p className="text-xs font-bold text-history-burgundy">
                                    Barcha amaldorlar qat'iy iyerarxiya va itoatkorlik asosida faoliyat yuritgan.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.section>

            </div>
        </div>
    );
};

export default MangitDynasty;
