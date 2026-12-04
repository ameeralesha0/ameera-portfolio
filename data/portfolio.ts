// ============================================================
//  EDIT YOUR PORTFOLIO HERE
//  Semua content website ada dalam fail ni. Tukar teks, save,
//  dan page akan update sendiri (masa `npm run dev`).
// ============================================================

export type ArtKind = "mobile" | "design" | "web" | "iot" | "security" | "qa" | "robot";

export type Project = {
  category: string;          // dipakai untuk butang filter
  title: string;
  meta: string;              // tahun · role · subjek
  description: string;
  points: string[];
  stack: string[];
  badge?: string;            // contoh: "2nd place"
  art: ArtKind;              // ilustrasi default kalau tiada gambar
  image?: string;            // letak screenshot dalam /public/projects, contoh: "/projects/supsup.png"
  link?: string;             // GitHub / Behance / Figma link (optional)
};

export const profile = {
  name: "Ameera Alesha Saidatulnissa",
  fullName: "Ameera Alesha Saidatulnissa binti Ali Shukor",
  initials: "AA",
  // Letak gambar awak dalam /public (contoh: public/profile.jpg) dan tukar jadi "/profile.jpg"
  photo: "/profile.jpg" as string,
  chips: ["Software Engineering", "Flutter & Web", "UI/UX (Figma)", "Open to internship · Feb–Aug 2027"],
  email: "saidatulnissa0@gmail.com",
  // Nombor telefon tak ditunjuk dalam website (lebih selamat). Isi kalau nak tunjuk.
  phone: "" as string,       // contoh: "+6014-000 0000"
  phoneRaw: "" as string,    // contoh: "+60140000000"
  linkedin: "https://www.linkedin.com/in/ameera-alesha-saidatulnissa",
  linkedinLabel: "linkedin.com/in/ameera-alesha-saidatulnissa",
  behance: "", // letak link Behance kalau nak tunjuk butang Behance
  github: "", // contoh: "https://github.com/username"
  location: "Pekan, Pahang, Malaysia",
};

// Konsep "album" — tema K-pop x lautan. Tukar nama album / ayat ikut suka.
export const concept = {
  hint: "Click the sky to make a wish  ✦  move your cursor to draw constellations",
  ticker: [
    "Open for internship · 22 Feb – 7 Aug 2027",
    "Software Engineering",
    "Flutter & Web",
    "UI/UX in Figma",
  ],
};

// Belakang photocard (klik photocard untuk flip). Tukar ikut diri awak.
export const photocardBack = [
  { label: "Studying", value: "Software Engineering · UMPSA" },
  { label: "Based in", value: "Pontian, Johor" },
  { label: "Languages", value: "English · Malay" },
  { label: "Graduating", value: "2027" },
  { label: "Status", value: "Open to internship" },
];

// Koleksi photocard dalam bahagian About (klik untuk shuffle).
// Letak gambar dalam /public/gallery, contoh: src: "/gallery/bandung.jpg"
// Kalau src kosong, kad akan tunjuk placeholder.
export const gallery = [
  { src: "/gallery/bandung.jpg", caption: "Bandung · 2024" },
  { src: "/gallery/cebu.jpg", caption: "Cebu · 2026" },
  { src: "/gallery/figma.jpg", caption: "Figma competition · 2nd" },
  { src: "/gallery/umpsa-life.jpg", caption: "UMPSA days" },
];

export const about = {
  heading: "Hi, I'm Ameera.",
  lead:
    "I'm a fourth-year Software Engineering student at Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA). For my final year project I'm building a Malaysian Sign Language (BIM) recognition mobile app that uses YOLO-based image classification to read hand signs in real time.",
  paragraphs: [
    "I enjoy the full path from idea to working software: sketching the experience in Figma, writing the requirements, then building it in Flutter, Laravel or PHP and testing it properly. I'm especially keen to grow in C#, SQL, application support and web development.",
    "I've studied in Malaysia and Indonesia and led volunteer work in the Philippines, so I'm comfortable working with diverse teams. I speak English and Malay.",
  ],
  facts: [
    { value: "3.69", label: "CGPA at UMPSA" },
    { value: "6 of 8", label: "semesters on the Dean's List" },
    { value: "2nd", label: "place, inter-university Figma UI/UX competition" },
    { value: "3", label: "countries studied or volunteered in" },
  ],
};

export const journey = [
  {
    when: "2023",
    title: "Kolej Matrikulasi Johor",
    where: "Computer Science course · CGPA 3.79",
    text: "Built my foundation in programming and mathematics before entering university.",
  },
  {
    when: "2023",
    title: "UMPSA — BCS (Software Engineering) with Honours",
    where: "Pekan, Pahang · CGPA 3.69 · Dean's List 6 of 8 semesters",
    text: "Started my degree, covering software requirements, design, quality assurance, maintenance, networking and IoT.",
  },
  {
    when: "2024",
    title: "Exchange semester, Telkom University",
    where: "Bandung, Indonesia · Informatics Engineering · GPA 3.84",
    text: "Spent a fall semester abroad on credit transfer, learning in Indonesian and adapting to a new academic culture. Earned Cisco CCNA ITN and Microsoft SC-900 certifications the same year.",
  },
  {
    when: "2025",
    title: "2nd place, inter-university Figma competition",
    where: "Team leader · SupSup smart-campus website",
    text: "Led my team to design SupSup (Support & Supervise), a platform that helps students discover and request FYP supervisors, competing against teams from other universities.",
  },
  {
    when: "2026",
    title: "Final year project & Cebu mobility programme",
    where: "BIM sign language app · Kembara Mobiliti UMPSA",
    text: "Building my FYP mobile app, and led the education cluster on a volunteer programme in Cebu, Philippines.",
  },
  {
    when: "2027",
    title: "Industrial training, then graduation",
    where: "Internship 22 Feb – 7 Aug 2027",
    text: "Ready to apply what I've learned in a real team.",
    next: true,
  },
];

export const projects: Project[] = [
  {
    category: "Mobile",
    art: "mobile",
    badge: "Final year project",
    title: "BIM Sign Language Recognition App",
    meta: "2026 · Individual · Supervised by Ts. Dr. Abdul Sahli Bin Fakharudin",
    description:
      "A Flutter mobile app that reads Malaysian Sign Language (BIM) letters through the phone camera and shows the letter on screen, helping deaf users communicate with hearing people. Includes a learning mode for hearing users.",
    points: [
      "Self-collected per-letter BIM image dataset (static letters A–Z, excluding J and Z)",
      "Pivoted from MediaPipe Model Maker to YOLOv8 Nano after Windows training issues",
      "UI designed in Figma for everyday ease of use",
    ],
    stack: ["Flutter", "YOLOv8", "Python", "Google Colab", "Figma"],
  },
  {
    category: "Design",
    art: "design",
    badge: "2nd place",
    title: "SupSup — Find Your FYP Supervisor",
    meta: "2025 · Team leader · Inter-university Figma competition",
    description:
      "SupSup (Support & Supervise) is a smart campus web platform where students discover supervisors, view their expertise, send requests and track applications in one place.",
    points: [
      "Flow: login → dashboard → discover supervisor → request → saved & my applications",
      "Managed timeline and documentation; delivered every part ahead of schedule",
    ],
    stack: ["Figma", "UI/UX", "Prototyping"],
    link: "https://www.figma.com/design/vtmbL09AJvGwUmgei3SDX5/FIGMA-COMPETITION?node-id=0-1&t=vn6l2gWf",
  },
  {
    category: "Mobile",
    art: "mobile",
    title: "SAMS — SA Management System for PUPUK UMPSA",
    meta: "2026 · Group project (BCS3133)",
    description:
      "A Flutter app to manage the university's entrepreneurship unit. I own the Media & Bulletin module and also help with Company Registration.",
    points: ["Wrote the SRS and SDD for my module", "Team collaboration through GitHub"],
    stack: ["Flutter", "GitHub", "SRS / SDD"],
  },
  {
    category: "IoT",
    art: "iot",
    title: "Smart Cold Chain Monitoring System",
    meta: "IoT Data Integration (BCI3313)",
    description:
      "Simulated an ESP32 sensor node streaming temperature data over MQTT into Node-RED, storing it and pushing alerts to staff in real time.",
    points: [
      "Node-RED flows with SQLite and Firebase",
      "Telegram alert integration",
      "Laravel dashboard with Pusher live updates",
    ],
    stack: ["ESP32", "MQTT", "Node-RED", "Firebase", "Laravel"],
  },
  {
    category: "Web",
    art: "web",
    title: "Customer Management Website",
    meta: "2026 · Integrated Application Development Framework (BCS3453)",
    description: "A Laravel web app for managing customer records, seeded with realistic test data generated by Faker.",
    points: ["MVC structure with routes, controllers and Blade views", "Database factories and seeders"],
    stack: ["Laravel", "PHP", "MySQL", "Faker"],
  },
  {
    category: "Quality",
    art: "qa",
    title: "CareClinic Appointment System — QA",
    meta: "Software Quality Assurance (BCS3263)",
    description:
      "Planned and documented quality assurance for an appointment booking system, then evaluated it against ISO/IEC 25010.",
    points: [
      "Wrote SQAP and SQAD following IEEE 730-2014",
      "PHPUnit tests; my module covered usability, performance efficiency and reliability",
    ],
    stack: ["PHPUnit", "IEEE 730", "ISO/IEC 25010"],
    link: "https://indah.ump.edu.my/BCS3263-1AG5/public_html/careclinic/Module-1/index.php",
  },
  {
    category: "Security",
    art: "security",
    title: "SecureLink — Network Penetration Test",
    meta: "Information Security (BCN2023) · Penetration tester",
    description:
      "Ran an authorised penetration test on campus lab network targets and reported findings, including why some exploit attempts failed.",
    points: ["Reconnaissance, scanning and exploitation with Metasploit", "Wrote report and presentation"],
    stack: ["Kali Linux", "Nmap", "Metasploit"],
  },
];

export const skills = [
  { heading: "Programming", items: ["C, C++", "Python", "Java", "PHP", "Dart (Flutter)"] },
  { heading: "Web & data", items: ["HTML, CSS", "Laravel", "MySQL, SQLite", "Firebase"] },
  { heading: "Design", items: ["Figma (UI/UX, prototyping)", "Canva", "SRS & SDD documentation"] },
  { heading: "Tools & IoT", items: ["Visual Studio Code, GitHub", "Node-RED, MQTT", "Google Colab", "Microsoft Word, PowerPoint"] },
  { heading: "Languages", items: ["English", "Malay"] },
];

export const leadership = [
  {
    title: "Head of Education Cluster",
    where: "Kembara Mobiliti UMPSA · Cebu, Philippines · 15–22 Nov 2026",
    text: "Led the education cluster running school programmes for around 70 students, including Street Science sessions and DIY STEM kit activities. Helped a crowdfunding campaign raise over RM3,000 toward a learning centre for new Muslims in the local community, and joined community clean-up work.",
  },
  {
    title: "Team Leader, UI/UX Figma Competition",
    where: "2025 · 2nd place",
    text: "Managed the timeline and documentation, ran brainstorming sessions, assigned tasks and delivered our final prototype ahead of schedule and aligned with the rubric.",
  },
  {
    title: "Tech Run Committee & Beach Cleanup",
    where: "2024 · 2023",
    text: "Coordinated runner check-ins and hydration at a race checkpoint, and supported volunteers during a beach clean-up.",
  },
];

export const certifications = [
  { seal: "C", title: "CCNAv7: Introduction to Networks", by: "Cisco Networking Academy · 2024" },
  { seal: "M", title: "Security, Compliance & Identity Fundamentals", by: "Microsoft Certified · 2024" },
  { seal: "D", title: "Dean's List", by: "UMPSA · 6 of 8 semesters" },
];

export const contact = {
  heading: "Let's work together",
  text: "I'm looking for an internship from 22 Feb to 7 Aug 2027 in software development, web development, UI/UX or application support.",
};
