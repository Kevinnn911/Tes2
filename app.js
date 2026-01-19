const { useState, useEffect, useRef, useMemo } = React;

// --- 1. DATA CONSTANTS (DEFINISIKAN DI AWAL AGAR TIDAK ERROR) ---

const SCHOOL_NAME = "SMP PGRI CITEUREUP";
const CLASS_LIST = ["8A"];
const SCHOOL_INFO = {
    address: "Jl. Mayor Oking Jaya Atmaja No.27, Citeureup",
    email: "info@smppgriciteureup.sch.id",
    phone: "(021) 8752345",
    akreditasi: "A (Unggul)"
};

const STUDENTS_DB = [
    { nisn: "24258000", name: "ABNI FERDANA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=ABNI+FERDANA&entry.2112276150=H" },
    { nisn: "24258001", name: "AAFIKAAL KAUTSAR", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=AFIKA&entry.2112276150=H" },
    { nisn: "24258002", name: "ACHMAD KHALFANI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=AL+KAUTSAR+ACHMAD+KHALFANI&entry.2112276150=H" },
    { nisn: "24258003", name: "ALIKA SITI RAMADHANI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=ALIKA+SITI+RAMADHANI&entry.2112276150=H" },
    { nisn: "24258004", name: "AQROM HANAFI YATNA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=AQROM+HANAFI+YATNA&entry.2112276150=H" },
    { nisn: "24258005", name: "ARTA TRYWIBOWO PASHA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=ARTA+TRYWIBOWO+PASHA&entry.2112276150=H" },
    { nisn: "24258006", name: "ARVID CHRISTIAN LIU", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=ARVID+CHRISTIAN+LIU&entry.2112276150=H" },
    { nisn: "24258007", name: "ARYA ARDIANSYAH", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=ARYA+ARDIANSYAH&entry.2112276150=H" },
    { nisn: "24258008", name: "BIMA SAPUTRA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=BIMA+SAPUTRA&entry.2112276150=H" },
    { nisn: "24258009", name: "CUT AYU LESTARI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=CUT+AYU+LESTARI&entry.2112276150=H" },
    { nisn: "24258010", name: "FAHRI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=FAHRI&entry.2112276150=H" },
    { nisn: "24258011", name: "FIKRI SETIAWAN", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=FIKRI+SETIAWAN&entry.2112276150=H" },
    { nisn: "24258012", name: "GALIH SANJAYA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=GALIH+SANJAYA&entry.2112276150=H" },
    { nisn: "24258013", name: "HANI FEBRIANI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=HANI+FEBRIANI&entry.2112276150=H" },
    { nisn: "24258014", name: "I MADE YUDHA ARDANA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=I+MADE+YUDHA+ARDANA&entry.2112276150=H" },
    { nisn: "24258015", name: "JESLIN MUTIARA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=JESLIN+MUTIARA&entry.2112276150=H" },
    { nisn: "24258016", name: "KEISYA APRILIANA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=KEISYA+APRILIANA&entry.2112276150=H" },
    { nisn: "24258017", name: "KENZIE DEWA ZENY", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=KENZIE+DEWA+ZENY&entry.2112276150=H" },
    { nisn: "24258018", name: "KHANZA GANIA KHORUNISA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=KHANZA+GANIA+KHORUNISA&entry.2112276150=H" },
    { nisn: "24258019", name: "LUTFIAH MEISYA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=LUTFIAH+MEISYA&entry.2112276150=H" },
    { nisn: "24258020", name: "MAULIDA SINTI YASA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MAULIDA+SINTI+YASA&entry.2112276150=H" },
    { nisn: "24258021", name: "MOZA MALAKIAN YUS'AZ", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MOZA+MALAKIAN+YUS'AZ&entry.2112276150=H" },
    { nisn: "24258022", name: "MUHAMAD ADITYA FADILAH", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUHAMAD+ADITYA+FADILAH&entry.2112276150=H" },
    { nisn: "24258023", name: "MUHAMAD FAQIH ABDILAH", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUHAMAD+FAQIH+ABDILAH&entry.2112276150=H" },
    { nisn: "24258024", name: "MUHAMAD GIBRAN ALKHALIFI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUHAMAD+GIBRAN+ALKHALIFI&entry.2112276150=H" },
    { nisn: "24258025", name: "MUHAMAD RENU ABQARY", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUHAMAD+RENU+ABQARY&entry.2112276150=H" },
    { nisn: "24258026", name: "MUHAMMAD FIQI RAMDANI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUHAMMAD+FIQI+RAMDANI&entry.2112276150=H" },
    { nisn: "24258027", name: "MUHAMMAD RIZKY ALBIAN", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUHAMMAD+RIZKY+ALBIAN&entry.2112276150=H" },
    { nisn: "24258028", name: "MUHAMMAD SADEWA SOPIYUDIN", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUHAMMAD+SADEWA+SOPIYUDIN&entry.2112276150=H" },
    { nisn: "24258029", name: "MUSA BIBIL ASBAAB", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=MUSA+BIBIL+ASBAAB&entry.2112276150=H" },
    { nisn: "24258030", name: "NAURA INTAN MAULIDA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=NAURA+INTAN+MAULIDA&entry.2112276150=H" },
    { nisn: "24258031", name: "NUR RISKI KUSUMA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=NUR+RISKI+KUSUMA&entry.2112276150=H" },
    { nisn: "24258032", name: "NYSITA MARWAH", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=NYSITA+MARWAH&entry.2112276150=H" },
    { nisn: "24258033", name: "PRISILA TANIA MAKMUR", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=PRISILA+TANIA+MAKMUR&entry.2112276150=H" },
    { nisn: "24258034", name: "RAIHAN SAKA JAYA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=RAIHAN+SAKA+JAYA&entry.2112276150=H" },
    { nisn: "24258035", name: "RARA AZALIA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=RARA+AZALIA&entry.2112276150=H" },
    { nisn: "24258036", name: "SITI AISYAH", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=SITI+AISYAH&entry.2112276150=H" },
    { nisn: "24258037", name: "SITI SHARAH KHOERUNISA", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=SITI+SHARAH+KHOERUNISA&entry.2112276150=H" },
    { nisn: "24258038", name: "TIARA AGUSTINA RAMADANI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=TIARA+AGUSTINA+RAMADANI&entry.2112276150=H" },
    { nisn: "24258039", name: "VIOLA FEBRIYANTI", class: "8A", link: "https://docs.google.com/forms/d/e/1FAIpQLSddVTbGsgAcawIbAyctWbRptSqekCsuOiv9ImJ8Injp7kMovQ/formResponse?usp=pp_url&entry.1390122158=VIOLA+FEBRIYANTI&entry.2112276150=H" },
];

const MOCK_STUDENTS = STUDENTS_DB.map((student, index) => {
    const qrId = 313 + index;
    const studentId = `S-${qrId}`;
    const googleFormLink = student.link;
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(googleFormLink)}&color=4f46e5&bgcolor=ffffff&margin=10`;

    return {
        id: studentId,
        qrImage: qrImageUrl,
        googleFormLink: googleFormLink,
        nisn: student.nisn,
        name: student.name,
        class: student.class,
        history: []
    };
});

// --- 2. DATA LAINNYA ---

const NOW = new Date().getTime();
const MOCK_ANNOUNCEMENTS = [
    {
        id: 1,
        title: "Jadwal Ujian Tengah Semester (UTS)",
        category: "Akademik",
        date: new Date(NOW - 2 * 60 * 60 * 1000),
        content: "UTS Semester Ganjil akan dilaksanakan mulai tanggal 15 November. Cek jadwal lengkap di papan pengumuman.",
        gradient: "from-orange-500 to-pink-600",
        icon: "calendar-days"
    },
    {
        id: 2,
        title: "Peringatan Hari Guru Nasional",
        category: "Acara",
        date: new Date(NOW - 5 * 60 * 60 * 1000),
        content: "Upacara bendera spesial Hari Guru akan diadakan Senin depan. Siswa diharapkan memakai seragam lengkap.",
        gradient: "from-blue-500 to-cyan-500",
        icon: "flag"
    },
    {
        id: 3,
        title: "Libur Kenaikan Isa Almasih",
        category: "Libur",
        date: new Date(NOW - 24 * 60 * 60 * 1000),
        content: "Sehubungan dengan tanggal merah, kegiatan belajar mengajar diliburkan pada hari Kamis.",
        gradient: "from-emerald-500 to-teal-600",
        icon: "coffee"
    },
    {
        id: 4,
        title: "Ekskul Basket Dibatalkan",
        category: "Ekskul",
        date: new Date(NOW - 2 * 24 * 60 * 60 * 1000),
        content: "Latihan basket sore ini ditiadakan karena lapangan sedang dalam perbaikan.",
        gradient: "from-purple-500 to-indigo-600",
        icon: "trophy"
    }
];

const SCHEDULE_8A = [
    {
        day: "Senin", subjects: [
            { time: "07:00 - 07:45", name: "Upacara Bendera", type: "Wajib", color: "bg-red-100 text-red-700" },
            { time: "07:45 - 09:15", name: "Matematika", type: "Pelajaran", color: "bg-blue-100 text-blue-700" },
            { time: "09:15 - 10:45", name: "Bahasa Indonesia", type: "Pelajaran", color: "bg-indigo-100 text-indigo-700" },
            { time: "10:45 - 11:15", name: "Istirahat", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "11:15 - 12:35", name: "IPA", type: "Pelajaran", color: "bg-emerald-100 text-emerald-700" },
            { time: "12:35 - 13:00", name: "Ishoma", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "13:00 - 14:00", name: "PKN", type: "Pelajaran", color: "bg-cyan-100 text-cyan-700" },
        ]
    },
    {
        day: "Selasa", subjects: [
            { time: "07:00 - 08:30", name: "Bahasa Inggris", type: "Pelajaran", color: "bg-orange-100 text-orange-700" },
            { time: "08:30 - 10:00", name: "IPS", type: "Pelajaran", color: "bg-amber-100 text-amber-700" },
            { time: "10:00 - 10:30", name: "Istirahat", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "10:30 - 12:00", name: "Seni Budaya", type: "Pelajaran", color: "bg-pink-100 text-pink-700" },
            { time: "12:00 - 12:30", name: "Ishoma", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "12:30 - 14:00", name: "Prakarya", type: "Pelajaran", color: "bg-teal-100 text-teal-700" },
        ]
    },
    {
        day: "Rabu", subjects: [
            { time: "07:00 - 09:00", name: "PJOK", type: "Praktek", color: "bg-lime-100 text-lime-700" },
            { time: "09:00 - 10:30", name: "Prakarya", type: "Pelajaran", color: "bg-teal-100 text-teal-700" },
            { time: "10:30 - 11:00", name: "Istirahat", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "11:00 - 12:30", name: "Bahasa Sunda", type: "Pelajaran", color: "bg-purple-100 text-purple-700" },
            { time: "12:30 - 13:00", name: "Ishoma", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "13:00 - 14:00", name: "IPS (Pendalaman)", type: "Tambahan", color: "bg-indigo-100 text-indigo-700" },
        ]
    },
    {
        day: "Kamis", subjects: [
            { time: "07:00 - 08:30", name: "PAI & Budi Pekerti", type: "Pelajaran", color: "bg-green-100 text-green-700" },
            { time: "08:30 - 10:00", name: "Informatika", type: "Praktek", color: "bg-blue-100 text-blue-700" },
            { time: "10:00 - 10:30", name: "Istirahat", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "10:30 - 12:00", name: "Bahasa Sunda", type: "Pelajaran", color: "bg-purple-100 text-purple-700" },
            { time: "12:00 - 12:30", name: "Ishoma", type: "Break", color: "bg-slate-100 text-slate-500" },
            { time: "12:30 - 14:00", name: "B. Inggris (Tambahan)", type: "Tambahan", color: "bg-rose-100 text-rose-700" },
        ]
    },
    {
        day: "Jumat", subjects: [
            { time: "07:00 - 08:00", name: "Yasinan / Rohis", type: "Ibadah", color: "bg-green-100 text-green-700" },
            { time: "08:00 - 09:30", name: "Matematika", type: "Pelajaran", color: "bg-blue-100 text-blue-700" },
            { time: "09:30 - 11:00", name: "BK / Wali Kelas", type: "Konseling", color: "bg-rose-100 text-rose-700" },
        ]
    },
];

// --- 3. KOMPONEN ---

const Icon = ({ name, size = 20, className = "" }) => {
    const iconContainerRef = useRef(null);

    useEffect(() => {
        if (window.lucide && iconContainerRef.current) {
            iconContainerRef.current.innerHTML = '';
            const iElement = document.createElement('i');
            iElement.setAttribute('data-lucide', name);
            iElement.style.width = `${size}px`;
            iElement.style.height = `${size}px`;

            iconContainerRef.current.appendChild(iElement);
            window.lucide.createIcons({
                root: iconContainerRef.current,
                nameAttr: 'data-lucide',
                attrs: {
                    class: className,
                    width: size,
                    height: size,
                    stroke: "currentColor"
                }
            });
        }
    }, [name, size, className]);

    return <span ref={iconContainerRef} className={`inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}></span>;
};

const DigitalClock = () => {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    return (
        <div className="flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800 drop-shadow-sm">
                {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
            </h2>
            <p className="text-sm md:text-base text-slate-500 font-medium mt-1 bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                {time.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
        </div>
    );
};

const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - date) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " tahun yang lalu";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " bulan yang lalu";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " hari yang lalu";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " jam yang lalu";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " menit yang lalu";
    return "Baru saja";
};

const KevinChat = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState([
        { role: 'model', text: 'Halo! Saya Kevin, asisten virtualmu. Ada yang bisa saya bantu tentang sekolah atau pelajaran?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const apiKey = "AIzaSyA428BzgqIY7glYgOtwXk42LrCStPmVYgo";

        if (!apiKey) {
            setTimeout(() => {
                setMessages(prev => [...prev, { role: 'model', text: "Maaf, fitur Kevin sedang dalam mode offline karena API Key belum dikonfigurasi oleh admin. Silakan coba lagi nanti ya!" }]);
                setIsLoading(false);
            }, 1500);
            return;
        }

        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: input }] }]
                })
            });

            const data = await response.json();
            const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, Kevin sedang pusing (Error).";

            setMessages(prev => [...prev, { role: 'model', text: aiText }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'model', text: "Gagal terhubung ke Kevin. Cek koneksi internetmu." }]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-slide-up">
            <div className="bg-indigo-600 px-4 py-4 flex items-center justify-between text-white shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <Icon name="bot" size={24} className="text-white" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg leading-tight">Tanya Kevin</h3>
                        <p className="text-xs text-indigo-100 flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Online
                        </p>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
                    <Icon name="x" size={24} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                ? 'bg-indigo-600 text-white chat-bubble-user'
                                : 'bg-white text-slate-800 border border-slate-100 chat-bubble-ai'
                            }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-2">
                            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-slate-100 pb-safe">
                <form onSubmit={handleSend} className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Tanya sesuatu ke Kevin..."
                        className="flex-1 px-4 py-3 bg-slate-100 rounded-full border-none focus:ring-2 focus:ring-indigo-500 transition outline-none text-slate-700 placeholder-slate-400"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-indigo-200"
                    >
                        <Icon name="send" size={20} className={input.trim() ? "ml-1" : ""} />
                    </button>
                </form>
            </div>
        </div>
    );
};

const LoginScreen = ({ onLogin }) => {
    const [selectedClass, setSelectedClass] = useState("8A");
    const [selectedId, setSelectedId] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");

    const availableStudents = useMemo(() => {
        if (!selectedClass) return [];
        return MOCK_STUDENTS.filter(s => s.class === selectedClass);
    }, [selectedClass]);

    const handleLogin = () => {
        setError("");
        if (!selectedId) { setError("Silahkan pilih nama siswa."); return; }
        if (password !== "1234567890") { setError("Kata sandi salah! (Default: 1234567890)"); return; }
        if (!email || !phone) { setError("Mohon lengkapi Email dan No. Telepon."); return; }
        onLogin(selectedId, { email, phone });
    };

    return (
        <div className="min-h-screen w-full bg-white flex flex-col md:flex-row relative overflow-hidden animate-fade-in">
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-indigo-600 to-purple-700 relative flex-col justify-center items-center text-white p-12 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <div className="relative z-10 text-center">
                    <div className="bg-white/10 p-8 rounded-[2rem] backdrop-blur-xl mb-8 inline-block shadow-2xl border border-white/20">
                        <Icon name="school" size={72} className="text-white" />
                    </div>
                    <h1 className="text-5xl font-extrabold mb-4 tracking-tight">{SCHOOL_NAME}</h1>
                    <p className="text-indigo-100 text-lg max-w-md mx-auto leading-relaxed">Platform kehadiran digital terintegrasi untuk masa depan pendidikan Indonesia.</p>
                </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-16 relative z-10 bg-white/50 backdrop-blur-sm md:bg-white h-screen overflow-y-auto hide-scrollbar">
                <div className="max-w-md mx-auto w-full py-10">
                    <div className="text-center md:text-left mb-8">
                        <div className="md:hidden flex justify-center mb-6">
                            <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-5 rounded-3xl shadow-lg shadow-indigo-200">
                                <Icon name="school" size={40} className="text-white" />
                            </div>
                        </div>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Selamat Datang</h2>
                        <p className="text-slate-500 mt-2 text-lg">Sistem Absensi {SCHOOL_NAME}</p>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">1. Pilih Kelas</label>
                            <div className="relative group">
                                <select
                                    value={selectedClass}
                                    onChange={(e) => setSelectedClass(e.target.value)}
                                    className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-slate-800 font-semibold appearance-none focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:border-indigo-300"
                                >
                                    {CLASS_LIST.map(cls => (
                                        <option key={cls} value={cls}>Kelas {cls}</option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-indigo-500 transition-colors">
                                    <Icon name="chevron-down" size={20} />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">2. Nama Siswa</label>
                            <div className="relative group">
                                <select
                                    value={selectedId}
                                    onChange={(e) => setSelectedId(e.target.value)}
                                    className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-slate-800 font-semibold appearance-none focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:border-indigo-300"
                                >
                                    <option value="">-- Pilih Nama Siswa --</option>
                                    {availableStudents.map(s => (
                                        <option key={s.id} value={s.id}>{s.name}</option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-indigo-500 transition-colors">
                                    <Icon name="user" size={20} />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Kata Sandi</label>
                            <div className="relative group">
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Masukkan kata sandi..."
                                    className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:border-indigo-300"
                                />
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-indigo-500 transition-colors">
                                    <Icon name="lock" size={20} />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email</label>
                                <div className="relative group">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="email@sekolah.sch.id"
                                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:border-indigo-300"
                                    />
                                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-indigo-500 transition-colors">
                                        <Icon name="mail" size={20} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">No. HP</label>
                                <div className="relative group">
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="0812..."
                                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:border-indigo-300"
                                    />
                                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-indigo-500 transition-colors">
                                        <Icon name="phone" size={20} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {error && (
                            <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-center gap-3 animate-fade-in font-medium">
                                <div className="bg-red-100 p-1 rounded-full">
                                    <Icon name="alert-circle" size={18} />
                                </div>
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleLogin}
                            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-2xl shadow-xl shadow-indigo-200 transform active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-6 text-lg"
                        >
                            <span>Masuk Aplikasi</span>
                            <Icon name="arrow-right" size={22} />
                        </button>
                    </div>

                    <p className="mt-8 text-center text-xs font-medium text-slate-400">Versi Siswa • v3.4 Final Release</p>
                </div>
            </div>
        </div>
    );
};

const StudentApp = ({ student, onLogout, onUpdateStudent }) => {
    const [activeTab, setActiveTab] = useState('home');
    const [currentDay, setCurrentDay] = useState("Senin");
    const [showQrModal, setShowQrModal] = useState(false);
    const [showAiChat, setShowAiChat] = useState(false);
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 60000);
        return () => clearInterval(interval);
    }, []);

    const isAbsensiOpen = () => {
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const currentTimeInMinutes = currentHour * 60 + currentMinute;

        const startTime = 5 * 60;
        const endTime = 14 * 60;
        return currentTimeInMinutes >= startTime && currentTimeInMinutes <= endTime;
    };

    const handleManualAbsence = () => {
        const now = new Date();
        const newEntry = {
            date: now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
            time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            status: "Hadir"
        };

        const newHistory = [newEntry, ...(student.history || [])];
        onUpdateStudent({ history: newHistory });

        setShowQrModal(false);
        alert("Absensi Berhasil Dicatat!");
    };

    const handleClearHistory = () => {
        if (confirm("Apakah Anda yakin ingin menghapus semua riwayat absensi?")) {
            onUpdateStudent({ history: [] });
        }
    };

    const renderContent = () => {
        if (activeTab === 'home') return (
            <div className="space-y-6 animate-fade-in pb-24 max-w-3xl mx-auto w-full">
                <div className="bg-white rounded-[2rem] p-6 shadow-xl shadow-indigo-100/50 border border-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-bl-[100px] -z-0 transition-transform group-hover:scale-110 duration-700"></div>
                    <div className="relative z-10">
                        <DigitalClock />
                        <div className="mt-8 flex flex-col items-center">
                            <div className="flex flex-col items-center w-full">

                                {isAbsensiOpen() ? (
                                    <>
                                        <div
                                            onClick={() => setShowQrModal(true)}
                                            className="bg-white p-4 rounded-3xl shadow-2xl shadow-indigo-100 border-4 border-white mb-4 relative transform hover:scale-105 transition duration-300 cursor-pointer"
                                        >
                                            <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 animate-[scan_2s_infinite] rounded-t-full"></div>
                                            <img
                                                src={student.qrImage}
                                                alt={`QR Code: ${student.name}`}
                                                className="w-48 h-48 opacity-90 object-cover bg-slate-100"
                                            />
                                            <div className="absolute bottom-2 right-2 bg-white/80 p-1.5 rounded-full backdrop-blur-sm">
                                                <Icon name="maximize" size={16} className="text-indigo-600" />
                                            </div>
                                        </div>
                                        <p className="text-[10px] text-slate-400 bg-slate-50 px-3 py-1 rounded-full text-center max-w-[250px] truncate">
                                            Siap Scan Absensi
                                        </p>
                                    </>
                                ) : (
                                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 text-center w-full max-w-xs mb-4">
                                        <div className="bg-slate-200 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                                            <Icon name="clock" size={24} className="text-slate-500" />
                                        </div>
                                        <h3 className="font-bold text-slate-700 mb-1">Absensi Ditutup</h3>
                                        <p className="text-xs text-slate-500">QR Code hanya tersedia pukul <br /> <strong>05:00 - 14:00 WIB</strong></p>
                                    </div>
                                )}

                                <button
                                    onClick={() => window.location.reload()}
                                    className="flex items-center gap-2 mt-4 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition px-5 py-3 rounded-full text-sm font-bold mb-2 border border-indigo-100 shadow-sm cursor-pointer active:scale-95"
                                >
                                    <Icon name="refresh-cw" size={16} className="text-indigo-600" />
                                    <span>Refresh Halaman</span>
                                </button>

                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center px-2 mb-3">
                        <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                            <Icon name="book-open" size={18} className="text-indigo-500" />
                            Pelajaran Hari Ini ({currentDay})
                        </h3>
                        <button onClick={() => setActiveTab('schedule')} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center">
                            Lihat Semua <Icon name="chevron-right" size={14} />
                        </button>
                    </div>
                    <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition cursor-pointer relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-500"></div>
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-xs font-bold text-indigo-500 uppercase tracking-wide mb-1">Jadwal Kelas {student.class}</p>
                                <h4 className="font-bold text-lg text-slate-800">
                                    {SCHEDULE_8A.find(s => s.day === currentDay)?.subjects[1]?.name || "Tidak ada KBM"}
                                </h4>
                                <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                                    <Icon name="clock" size={14} /> 07:00 - Selesai
                                </p>
                            </div>
                            <div className="bg-indigo-50 p-2.5 rounded-2xl">
                                <Icon name="book" size={24} className="text-indigo-600" />
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-base font-bold text-slate-800 mb-3 px-2 flex items-center gap-2">
                        <Icon name="bell" size={18} className="text-orange-500" />
                        Info Terbaru
                    </h3>
                    <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 px-2 -mx-2 snap-x">
                        {MOCK_ANNOUNCEMENTS.map((item) => (
                            <div key={item.id} className={`flex-shrink-0 w-[85%] md:w-[320px] bg-gradient-to-r ${item.gradient} rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all snap-center`}>
                                <div className="absolute right-[-20px] bottom-[-20px] opacity-20 rotate-12 transition-transform group-hover:scale-110 duration-500">
                                    <Icon name={item.icon} size={120} className="text-white" />
                                </div>
                                <div className="relative z-10 h-full flex flex-col">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-sm border border-white/20 uppercase tracking-wider">{item.category}</span>
                                        <span className="text-xs font-medium text-white/80">{getTimeAgo(item.date)}</span>
                                    </div>
                                    <h4 className="font-bold mt-2 text-xl leading-tight mb-2">{item.title}</h4>
                                    <p className="text-sm text-white/90 leading-relaxed line-clamp-3">
                                        {item.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );

        if (activeTab === 'schedule') return (
            <div className="space-y-6 animate-fade-in pb-24 max-w-3xl mx-auto w-full">
                <div className="flex justify-between items-end px-2">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Jadwal Pelajaran</h2>
                        <p className="text-slate-500 text-sm">Kelas {student.class} • TP 2024/2025</p>
                    </div>
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100">
                        <Icon name="calendar" size={20} className="text-indigo-600" />
                    </div>
                </div>

                <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 px-1 pr-6">
                    {SCHEDULE_8A.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentDay(s.day)}
                            className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${currentDay === s.day ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}
                        >
                            {s.day}
                        </button>
                    ))}
                </div>

                <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 min-h-[400px]">
                    {SCHEDULE_8A.find(s => s.day === currentDay)?.subjects.map((subj, idx) => (
                        <div key={idx} className="relative pl-8 pb-8 last:pb-0 group">
                            {idx !== SCHEDULE_8A.find(s => s.day === currentDay).subjects.length - 1 && (
                                <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-slate-100 group-hover:bg-indigo-100 transition-colors"></div>
                            )}
                            <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-white shadow-sm z-10 ${subj.type === 'Break' ? 'bg-slate-300' : 'bg-indigo-500'}`}></div>

                            <div className={`p-4 rounded-2xl border transition-all hover:scale-[1.02] duration-200 ${subj.color} border-transparent bg-opacity-20`}>
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-xs font-bold opacity-80 bg-white/50 px-2 py-0.5 rounded-md backdrop-blur-sm">{subj.type}</span>
                                    <span className="text-xs font-bold font-mono">{subj.time}</span>
                                </div>
                                <h4 className="font-bold text-lg leading-tight">{subj.name}</h4>
                                {subj.type === 'Pelajaran' && (
                                    <p className="text-xs mt-1 opacity-80 flex items-center gap-1">
                                        <Icon name="map-pin" size={12} /> Ruang Kelas {student.class}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );

        if (activeTab === 'history') return (
            <div className="space-y-4 animate-fade-in pb-24 max-w-3xl mx-auto w-full">
                <div className="flex justify-between items-center px-2">
                    <h3 className="text-xl font-bold text-slate-800">Riwayat Kehadiran</h3>
                    <button
                        onClick={handleClearHistory}
                        className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100 hover:bg-red-100 transition"
                    >
                        Hapus Semua
                    </button>
                </div>

                {student.history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] border border-dashed border-slate-200 text-center">
                        <div className="bg-slate-50 p-6 rounded-full mb-4 shadow-sm">
                            <Icon name="clipboard-x" size={40} className="text-slate-300" />
                        </div>
                        <p className="text-slate-600 font-bold text-lg">Belum ada riwayat</p>
                        <p className="text-sm text-slate-400 mt-1 max-w-xs">Data absensi akan muncul di sini setelah kamu melakukan scan QR.</p>
                    </div>
                ) : (
                    student.history.map((h, i) => (
                        <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition group cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-sm ${h.status === 'Hadir' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                    <Icon name={h.status === 'Hadir' ? 'check' : 'alert-circle'} size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-800 text-base">{h.status}</p>
                                    <p className="text-xs text-slate-500 mt-1 font-medium bg-slate-100 px-2 py-0.5 rounded inline-block">{h.date}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-mono font-bold text-slate-600">{h.time}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">WIB</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        );

        if (activeTab === 'profile') return (
            <div className="animate-fade-in pb-24 max-w-3xl mx-auto w-full">
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 text-center mb-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
                    <div className="relative z-10 mt-12">
                        <div className="w-28 h-28 bg-white rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-xl relative group cursor-pointer">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} alt="Avatar" className="w-full h-full transform group-hover:scale-110 transition duration-500" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                <Icon name="camera" className="text-white" />
                            </div>
                        </div>
                        <h2 className="font-bold text-2xl text-slate-800">{student.name}</h2>
                        <p className="text-sm text-slate-500 font-medium mt-1">Kelas {student.class} • {student.nisn}</p>
                    </div>
                </div>

                <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-6 pt-6 pb-2">Informasi Pribadi</h3>
                    <div className="divide-y divide-slate-50">
                        {[
                            { l: "Email", v: student.email, i: "mail", c: "text-blue-500 bg-blue-50" },
                            { l: "No. HP", v: student.phone, i: "phone", c: "text-green-500 bg-green-50" },
                            { l: "Wali Kelas", v: "Bpk. Suherman, S.Pd", i: "user-check", c: "text-purple-500 bg-purple-50" },
                            { l: "File QR", v: "Auto-Generated", i: "qr-code", c: "text-indigo-500 bg-indigo-50" },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center p-5 hover:bg-slate-50 transition cursor-pointer group">
                                <div className={`mr-5 p-3 rounded-2xl ${item.c} group-hover:scale-110 transition-transform`}>
                                    <Icon name={item.i} size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 font-medium mb-0.5">{item.l}</p>
                                    <p className="text-sm font-bold text-slate-700 truncate max-w-[200px]">{item.v}</p>
                                </div>
                                <div className="ml-auto text-slate-300">
                                    <Icon name="chevron-right" size={16} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-[2rem] shadow-soft border border-slate-100 overflow-hidden mb-8 mt-6">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-6 pt-6 pb-2">Profil Sekolah</h3>
                    <div className="p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                                <Icon name="school" size={32} className="text-indigo-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-slate-800">{SCHOOL_NAME}</h4>
                                <p className="text-xs text-slate-500">NPSN: 20200694</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex gap-3">
                                <Icon name="map-pin" size={18} className="text-slate-400 shrink-0 mt-0.5" />
                                <p className="text-sm text-slate-600 font-medium leading-relaxed">{SCHOOL_INFO.address}</p>
                            </div>
                            <div className="flex gap-3">
                                <Icon name="award" size={18} className="text-slate-400 shrink-0 mt-0.5" />
                                <p className="text-sm text-slate-600 font-medium">{SCHOOL_INFO.akreditasi}</p>
                            </div>
                            <div className="flex gap-3">
                                <Icon name="phone" size={18} className="text-slate-400 shrink-0 mt-0.5" />
                                <p className="text-sm text-slate-600 font-medium">{SCHOOL_INFO.phone}</p>
                            </div>
                            <div className="flex gap-3">
                                <Icon name="globe" size={18} className="text-slate-400 shrink-0 mt-0.5" />
                                <p className="text-sm text-indigo-600 font-bold">{SCHOOL_INFO.email}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 mb-32 relative z-10 px-2">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            onLogout();
                        }}
                        className="w-full bg-white border-2 border-red-100 text-red-500 py-4 rounded-2xl font-bold text-base hover:bg-red-50 hover:border-red-200 transition-all flex items-center justify-center gap-3 shadow-sm active:scale-95 cursor-pointer group"
                    >
                        <Icon name="log-out" size={20} className="group-hover:-translate-x-1 transition-transform" />
                        Keluar Aplikasi
                    </button>
                    <p className="text-center text-[10px] text-slate-400 mt-6 font-medium tracking-wide">
                        Versi Aplikasi 3.2.0 • Build 2024
                    </p>
                </div>
            </div>
        );

        return null;
    };

    return (
        <div className="h-screen bg-slate-50 w-full relative flex flex-col overflow-hidden">

            <div className={`bg-white/90 px-6 py-4 flex justify-between items-center fixed top-0 left-0 w-full z-40 shadow-sm backdrop-blur-md border-b border-slate-100 transition-transform duration-500 ease-in-out ${showQrModal || showAiChat ? '-translate-y-full' : 'translate-y-0'}`}>
                <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
                        <Icon name="school" size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-slate-800 text-base leading-tight">SmartSiswa</h1>
                        <p className="text-[10px] text-slate-400 font-medium">{SCHOOL_NAME}</p>
                    </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden border-2 border-white shadow-md cursor-pointer hover:scale-105 transition" onClick={() => setActiveTab('profile')}>
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} alt="Profile" />
                </div>
            </div>

            <div className="flex-1 w-full overflow-y-auto p-4 md:p-6 pt-24 pb-28 hide-scrollbar">
                {renderContent()}
            </div>

            <div className={`fixed bottom-0 w-full z-[999] transition-transform duration-500 ease-in-out ${showQrModal || showAiChat ? 'translate-y-full' : 'translate-y-0'}`}>
                <div className="glass-morphism flex justify-around py-3 px-2 pb-safe rounded-t-[2rem] shadow-[0_-5px_20px_rgba(0,0,0,0.03)] w-full relative">
                    <button
                        key='home'
                        type="button"
                        onClick={() => setActiveTab('home')}
                        className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 w-16 group relative cursor-pointer touch-manipulation active:scale-95 ${activeTab === 'home' ? 'text-indigo-600 -translate-y-1' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${activeTab === 'home' ? 'bg-indigo-50 ring-4 ring-white shadow-sm' : ''}`}>
                            <Icon name='layout-grid' size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
                        </div>
                        <span className={`text-[10px] font-bold mt-1 transition-opacity duration-300 ${activeTab === 'home' ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>Beranda</span>
                    </button>

                    <button
                        key='schedule'
                        type="button"
                        onClick={() => setActiveTab('schedule')}
                        className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 w-16 group relative cursor-pointer touch-manipulation active:scale-95 ${activeTab === 'schedule' ? 'text-indigo-600 -translate-y-1' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${activeTab === 'schedule' ? 'bg-indigo-50 ring-4 ring-white shadow-sm' : ''}`}>
                            <Icon name='calendar-range' size={24} strokeWidth={activeTab === 'schedule' ? 2.5 : 2} />
                        </div>
                        <span className={`text-[10px] font-bold mt-1 transition-opacity duration-300 ${activeTab === 'schedule' ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>Jadwal</span>
                    </button>

                    <button
                        key='ai-kevin'
                        type="button"
                        onClick={() => setShowAiChat(true)}
                        className="flex flex-col items-center justify-center -mt-8 mb-2 group relative cursor-pointer touch-manipulation active:scale-95 transition-transform"
                    >
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-300 border-4 border-white relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                            <div className="absolute inset-0 bg-white opacity-10 animate-pulse-slow"></div>
                            <Icon name='sparkles' size={28} className="text-white" />
                        </div>
                        <span className="text-[10px] font-bold mt-1 text-indigo-600">Tanya Kevin</span>
                    </button>


                    <button
                        key='history'
                        type="button"
                        onClick={() => setActiveTab('history')}
                        className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 w-16 group relative cursor-pointer touch-manipulation active:scale-95 ${activeTab === 'history' ? 'text-indigo-600 -translate-y-1' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${activeTab === 'history' ? 'bg-indigo-50 ring-4 ring-white shadow-sm' : ''}`}>
                            <Icon name='history' size={24} strokeWidth={activeTab === 'history' ? 2.5 : 2} />
                        </div>
                        <span className={`text-[10px] font-bold mt-1 transition-opacity duration-300 ${activeTab === 'history' ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>Riwayat</span>
                    </button>

                    <button
                        key='profile'
                        type="button"
                        onClick={() => setActiveTab('profile')}
                        className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 w-16 group relative cursor-pointer touch-manipulation active:scale-95 ${activeTab === 'profile' ? 'text-indigo-600 -translate-y-1' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${activeTab === 'profile' ? 'bg-indigo-50 ring-4 ring-white shadow-sm' : ''}`}>
                            <Icon name='user' size={24} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
                        </div>
                        <span className={`text-[10px] font-bold mt-1 transition-opacity duration-300 ${activeTab === 'profile' ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>Profil</span>
                    </button>
                </div>
            </div>

            <KevinChat isOpen={showAiChat} onClose={() => setShowAiChat(false)} />

            {showQrModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black animate-fade-in" onClick={() => setShowQrModal(false)}>
                    <div className="bg-white p-5 rounded-3xl max-w-[300px] w-full relative animate-scale-up shadow-2xl" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setShowQrModal(false)} className="absolute top-3 right-3 p-1.5 bg-slate-100 rounded-full hover:bg-slate-200 transition text-slate-500">
                            <Icon name="x" size={20} />
                        </button>
                        <div className="text-center mt-1">
                            <h3 className="font-bold text-xl mb-0.5 text-slate-800">Scan Absensi</h3>
                            <p className="text-xs text-slate-400 mb-4">Tunjukkan QR Code ke petugas</p>

                            <div className="bg-white p-2.5 rounded-2xl border-2 border-dashed border-indigo-200 inline-block mb-4 shadow-inner">
                                <img
                                    src={student.qrImage}
                                    alt={`QR Code: ${student.name}`}
                                    className="w-40 h-40 object-cover"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={handleManualAbsence}
                                    className="block w-full bg-emerald-600 text-white font-bold py-3 text-sm rounded-xl hover:bg-emerald-700 transition shadow-lg shadow-emerald-200 active:scale-95 transform duration-200"
                                >
                                    Absensi Berhasil
                                </button>
                                <button onClick={() => setShowQrModal(false)} className="text-xs font-bold text-slate-400 py-2">
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const App = () => {
    const [currentStudent, setCurrentStudent] = useState(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const savedSession = localStorage.getItem('smart_absensi_session');
        if (savedSession) {
            try {
                setCurrentStudent(JSON.parse(savedSession));
            } catch (e) {
                console.error("Gagal memuat sesi", e);
            }
        }
        const timer = setTimeout(() => setReady(true), 500);
        return () => clearTimeout(timer);
    }, []);

    if (!ready) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white text-slate-800 font-medium">
            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="animate-pulse text-sm text-slate-400">Memuat Smart Absensi...</p>
        </div>
    );

    const handleLogin = (studentId, extraData) => {
        const student = MOCK_STUDENTS.find(s => s.id === studentId);

        const savedDb = JSON.parse(localStorage.getItem('smart_absensi_db') || '{}');
        const savedHistory = savedDb[studentId]?.history || [];

        const fullStudentData = { ...student, ...extraData, history: savedHistory };

        localStorage.setItem('smart_absensi_session', JSON.stringify(fullStudentData));
        setCurrentStudent(fullStudentData);
    };

    const handleLogout = () => {
        localStorage.removeItem('smart_absensi_session');
        setCurrentStudent(null);
    };

    const handleUpdateStudent = (updatedData) => {
        const newData = { ...currentStudent, ...updatedData };

        setCurrentStudent(newData);
        localStorage.setItem('smart_absensi_session', JSON.stringify(newData));

        if (updatedData.history) {
            const savedDb = JSON.parse(localStorage.getItem('smart_absensi_db') || '{}');
            savedDb[newData.id] = { history: newData.history };
            localStorage.setItem('smart_absensi_db', JSON.stringify(savedDb));
        }
    };

    if (!currentStudent) return <LoginScreen onLogin={handleLogin} />;
    return <StudentApp student={currentStudent} onLogout={handleLogout} onUpdateStudent={handleUpdateStudent} />;
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);