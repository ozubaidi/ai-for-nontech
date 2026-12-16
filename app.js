// Full Bilingual (EN / BM) Dictionary & Interactive State

const TRANSLATIONS = {
  en: {
    skip: "Skip to main content",
    nav_what: "What is AI",
    nav_types: "Types",
    nav_big4: "The Big 4",
    nav_tools: "Creator & Work Apps",
    nav_cases: "Use Cases",
    nav_jargon: "Tech Jargon",
    nav_about: "About Me",
    nav_cta: "Find Your Stack",
    nav_ask: "Ask Me More",
    hero_title: "AI, explained without the tech jargon.",
    hero_lead:
      "You don’t need to know how to code to use AI. Whether you make videos, run an office, analyze spreadsheets, teach kids, or want to build your first app, this visual guide breaks down what AI actually is, which tool does what, and where to start.",
    hero_btn_start: "Start from Scratch",
    hero_btn_pick: "Pick Tools for My Goal",
    jump_label: "Jump to:",
    jump_big4: "Gemini vs ChatGPT vs Claude vs Qwen",
    jump_tools: "ElevenLabs, Wispr, Flow & more",
    jump_cases: "Video, Apps, Office & Kids",
    hero_caption: "Made for everyday people, from content creators and office teams to parents and educators.",
    s1_title: "What actually is AI?",
    s1_sub: "Think of traditional software as a strict recipe book, and AI as an apprentice who studied millions of examples.",
    mode_trad: '<span class="mode-dot"></span>Traditional Software (Rules)',
    mode_ai: '<span class="mode-dot"></span>Artificial Intelligence (Patterns)',
    ana1_title: "How AI “learns”",
    ana1_body: "Instead of memorizing rules, AI reads billions of sentences, images, and videos to spot patterns. It’s just like how a child learns a language by hearing it spoken every day.",
    ana2_title: "What is a “Prompt”?",
    ana2_body: "A prompt is just your instruction in plain English or BM. The clearer you explain what you want (like briefing a teammate), the better the result.",
    ana3_title: "Chatbot vs. AI Agent",
    ana3_body: "A <strong>Chatbot</strong> only talks back to you in a chat box. An <strong>AI Agent</strong> can actually open files, browse, build apps, edit documents, and finish multi-step tasks for you.",
    s2_title: "The 4 types of AI you’ll actually meet",
    s2_sub: "Ignore the academic buzzwords. In everyday work and creativity, AI falls into four simple buckets.",
    t1_title: "1. Thinking & Writing AI (LLMs)",
    t1_body: "Reads, writes, summarizes, translates, brainstorms, and analyzes spreadsheets or PDFs. Great for emails, lesson plans, scripts, and figuring out complex topics.",
    t2_title: "2. Voice & Audio AI",
    t2_body: "Turns typed scripts into realistic human voiceovers (or clones your own voice), creates music and sound effects, or turns your spoken voice into clean, formatted text while you talk.",
    t3_title: "3. Image & Video AI",
    t3_body: "Creates custom illustrations, product photos, cinematic b-roll, and animated scenes from a text description or reference photo, with no camera crew required.",
    t4_title: "4. Action & Builder Agents",
    t4_body: "The newest leap: AI doesn’t just give advice anymore. It actually builds websites, creates educational games, organizes files, and automates workflows step by step.",
    s3_title: "The Big 4 AI Ecosystems (Chat + Builder)",
    s3_sub: "Every major AI company now has two sides: a friendly <strong>chat app</strong> for everyday thinking, and a <strong>builder agent</strong> that actually creates apps and automates work.",
    filter_label: "Highlight best for:",
    f_all: "Overview",
    f_writing: "Natural Writing",
    f_docs: "Huge PDFs & Docs",
    f_visuals: "Images & Video",
    f_building: "Building Apps",
    f_value: "Open & Multilingual",
    tag_chat_agent: "Chat + Agent",
    tag_open: "Open Ecosystem",
    lbl_chat: "Everyday Chat",
    lbl_builder: "Builder Agent",
    lbl_multi: "Everyday & Multilingual",
    lbl_media: "Builder & Media",
    g_tag: "Deeply wired into Google apps, Search, images, and full-project building.",
    g_chat: "Built into Gmail, Docs, Sheets & Search. Huge 1M-token memory for long documents, plus <strong>Nano Banana</strong> for fast image creation & edits.",
    g_agent: "An agentic workspace that builds full websites, interactive tools, generates media, and runs multi-step workflows automatically.",
    g_h1: "<strong>Docs & Data:</strong> Reads spreadsheets & massive files effortlessly.",
    g_h2: "<strong>Visuals:</strong> Nano Banana image generation + Google Flow video.",
    g_h3: "<strong>Best for:</strong> People already living in Google Workspace & visual builders.",
    o_tag: "The crisp monochrome all-rounder for fast ideas, data, images, and tasks.",
    o_chat: "Fast, flexible brainstorming, Deep Research for web reports, drop-in CSV charts, scheduled tasks, and Custom GPTs.",
    o_agent: "OpenAI’s dedicated coding and software agent that can work in the background to build features, fix bugs, and ship projects.",
    o_h1: "<strong>Brainstorming:</strong> Quickest for generating 10 ideas or options on the spot.",
    o_h2: "<strong>Images:</strong> Built-in image generation & design mockups.",
    o_h3: "<strong>Best for:</strong> Generalists who want one familiar app for almost everything.",
    c_tag: "The favorite for natural human writing, deep reading, and thoughtful building.",
    c_chat: "Writes like a smart human (less robotic), reads up to ~1,000-page PDFs, and builds interactive visual previews right in chat.",
    c_agent: "A terminal-based coding agent that edits entire project folders, runs tests, and builds complete apps from plain instructions.",
    c_h1: "<strong>Writing:</strong> Most natural tone for articles, emails, and scripts.",
    c_h2: "<strong>Analysis:</strong> Stress-tests your thinking and builds clean Excel/dashboards.",
    c_h3: "<strong>Best for:</strong> Writers, researchers, and careful multi-step projects.",
    q_tag: "High-performing, multilingual, and open-weight models you can even run privately.",
    q_chat: "Exceptional across English, Chinese, Malay, and Asian languages, with strong reasoning and very low cost.",
    q_agent: "Open-weight coding models and <strong>Wan</strong> video generation that developers can host privately or use via cloud tools.",
    q_h1: "<strong>Open-Weight:</strong> Can run on private servers or local computers for privacy.",
    q_h2: "<strong>Languages:</strong> Top-tier multilingual understanding across Southeast Asia.",
    q_h3: "<strong>Best for:</strong> Cost-efficient automation, multilingual teams, and custom setups.",
    s4_title: "Beyond Chatbots: The Specialist Apps",
    s4_sub: "Chatbots are just the brain. These specialist apps give AI a voice, a camera, a memory, and a place to store your work.",
    tab_all: "All Tools (7)",
    tab_voice: "Voice & Audio",
    tab_video: "Video & Filmmaking",
    tab_work: "Notes & Project Homes",
    cat_voice: "Voice & Audio",
    cat_dict: "Voice Dictation",
    cat_vidstudio: "AI Video Studio",
    cat_film: "AI Filmmaking",
    cat_motion: "Motion & Video",
    cat_brain: "Second Brain",
    cat_home: "Project Home",
    el_desc: "<strong>What it is:</strong> The gold standard for AI voices. Turn any script into lifelike narration in 90+ languages, clone your own voice so you don’t have to re-record, generate background music & sound effects, or dub a video into another language.",
    el_ex: "<strong>Real example:</strong> Write a 60-second Reel script, generate a warm Malay or English voiceover in 10 seconds, and add custom sound effects.",
    wf_desc: "<strong>What it is:</strong> Talk instead of typing, anywhere on your Mac, Windows, or phone. Unlike old voice-to-text, Wispr Flow removes your “ums” and “ahs,” fixes grammar, and formats emails or prompts cleanly in real time.",
    wf_ex: "<strong>Real example:</strong> Speak naturally for 30 seconds into WhatsApp, Gmail, or ChatGPT, and watch a polished paragraph appear 3x faster than typing.",
    hf_desc: "<strong>What it is:</strong> A creator-focused AI video studio built for social media, ads, and viral reels. Famous for cinematic camera controls (dolly zooms, crash zooms, tracking shots) and keeping characters consistent across clips.",
    hf_ex: "<strong>Real example:</strong> Upload one product or character photo and generate dynamic, scroll-stopping video shots for TikTok or Instagram Reels.",
    gf_desc: "<strong>What it is:</strong> Google’s AI filmmaking workspace powered by its <strong>Veo</strong> video model. Designed like a director’s storyboard: generate clips, control camera angles, extend scenes, and keep characters & lighting consistent.",
    gf_ex: "<strong>Real example:</strong> Plan a short brand story frame by frame, extending a 5-second opening shot smoothly into the next scene.",
    sd_desc: "<strong>What it is:</strong> ByteDance’s high-speed AI video generation model. Excels at smooth, natural human motion, multi-shot storytelling, and expressive choreography from a simple prompt or reference image.",
    sd_ex: "<strong>Real example:</strong> Turn a static illustration or concept art into a fluid animated sequence with realistic movement.",
    ob_desc: "<strong>What it is:</strong> A private, super-fast note-taking app stored as simple text files on your own computer. Think of it as your personal Wikipedia. Because the files live locally, AI agents like Antigravity or Claude Code can read and organize your notes for you.",
    ob_ex: "<strong>Real example:</strong> Keep all your client briefs, video ideas, and meeting notes in one vault so AI always remembers your style and context.",
    gh_desc: "<strong>What it is:</strong> Think of GitHub as <strong>Google Drive with a time machine</strong> for websites, apps, and digital projects. Every change is saved as a version, so if an AI builder makes a mistake, you can rewind in one click.",
    gh_ex: "<strong>Real example:</strong> Host your website code or educational mini-game safely online and publish it live for free.",
    s5_title: "What can you actually do with all this?",
    s5_sub: "Click a track below to see how non-technical people combine these tools into real, repeatable workflows.",
    tr_creator_t: "Content Creators & Video",
    tr_creator_s: "Reels, voiceovers & social automation",
    tr_dev_t: "App & Website Dev",
    tr_dev_s: "Build tools without writing code",
    tr_office_t: "Writing & Office Work",
    tr_office_s: "Emails, proposals & second brain",
    tr_data_t: "Data Analysis",
    tr_data_s: "Messy spreadsheets to clear charts",
    tr_edu_t: "Education & Kids",
    tr_edu_s: "Early childhood games, school & uni",
    sj_title: "Plain-English Cheat Sheet: AI &amp; Tech Jargon",
    sj_sub: "When you use AI to build apps or automate work, you’ll hear these words a lot. Here’s what they actually mean in everyday language, without the headache.",
    jt_all: "All (21)",
    jt_coding: "AI Coding Approach",
    jt_tools: "Tools &amp; Connections",
    jt_publish: "Saving &amp; Publishing",
    jt_app: "App Anatomy",
    jt_bonus: "Bonus Jargon",
    j_search_ph: "Search a term (e.g. MCP, Vibe Coding, Localhost)...",
    s6_title: "Not sure where to start? Pick your goal.",
    s6_sub: "Select what you want to achieve this week and get a simple 3-step starter recipe.",
    g_btn_video: "Make a short video / Reel",
    g_btn_app: "Build a simple website or app",
    g_btn_office: "Write faster & organize notes",
    g_btn_data: "Understand a messy spreadsheet",
    g_btn_kids: "Create a kids’ learning game",
    cta_title: "Curious to try one of these, or want to see how it works live?",
    cta_body: "AI moves fast, and the best way to learn isn’t reading 50 articles. It’s building one real thing that saves you time or brings your idea to life. If any part of this guide sparked an idea for your content, business, classroom, or personal project, reach out and ask me!",
    cta_btn: "Ask Me About AI",
    cta_fbf: "Explore Frame by Frame",
    cta_top: "Back to Top",
    cta_q_title: "Great first questions to ask me:",
    cta_q1: "“How do I set up a voice-to-Reel workflow for my brand?”",
    cta_q2: "“Can you show me how to build a simple app with Antigravity?”",
    cta_q3: "“What’s the best AI setup for my child’s age or school subject?”",
    cta_q4: "“How do I connect Obsidian so AI remembers my work?”",
    footer_left: "<strong>AI Field Guide</strong> · Built with human touch as a non-tech module for <em>Frame by Frame</em>.",
    footer_ai_note: "Illustrations on this page are AI-generated for visual explanation.",
    pol_disc_t: "Educational Disclaimer &amp; Personal Views",
    pol_disc_b: "This guide is provided for general educational and informational purposes only. It reflects the author’s personal views and does not represent any employer or organization. AI tool features, pricing, and availability may change over time.",
    pol_tm_t: "Trademarks &amp; Ownership",
    pol_tm_b: "All product names, brand themes, and marks (Gemini, Antigravity, ChatGPT, Codex, Claude, Qwen, ElevenLabs, Wispr Flow, Higgsfield, Google Flow, Seedance, Obsidian, GitHub) belong to their respective owners and are shown without official endorsement.",
    pol_priv_t: "Privacy &amp; Data Policy",
    pol_priv_b: "This page does not collect personal data or use tracking cookies. The helper widget runs 100% locally in your browser. Any email you choose to send to aisafetymy@gmail.com is used solely to reply to your inquiry.",
    about_badge: "About Me · Chemical Eng &amp; OSH",
    about_title: "Hi, I’m Edy. I’m not a computer science grad, and that’s why I built this.",
    about_lead: "My background is in <strong>Chemical Engineering</strong> and <strong>Occupational Safety &amp; Health Management</strong>. Everything I share about AI comes from solving real-world problems on the ground, step by step.",
    j1_t: "Algae &amp; Biomass Research Engineer",
    j1_d: "Started my career in the lab and field studying algae for biomass energy.",
    j2_t: "Safety Officer in Ports",
    j2_d: "Moved into port operations as an HSE Officer, managing frontline safety and risk management.",
    j3_t: "HSE Digitalization &amp; Process Builder",
    j3_d: "Started building practical apps, digitalizing HSE workflows, and improving daily work processes.",
    j4_t: "AI Enthusiast for Everyday People",
    j4_d: "Now helping non-tech creators, teams, parents, and educators turn AI into real tools and stories.",
    bot_name: "Edy",
    bot_status: "Answers from this guide · BM/EN",
    bot_placeholder: "Ask about Gemini, video, kids...",
    bot_pill: "Ask Edy"
  },
  bm: {
    skip: "Langkau ke kandungan utama",
    nav_what: "Apa itu AI",
    nav_types: "Jenis AI",
    nav_big4: "4 Gergasi AI",
    nav_tools: "Aplikasi Kreatif & Kerja",
    nav_cases: "Kegunaan Sebenar",
    nav_jargon: "Kamus Istilah",
    nav_about: "Tentang Saya",
    nav_cta: "Cari Pilihan Anda",
    nav_ask: "Tanya Saya",
    hero_title: "AI, diterangkan tanpa istilah teknikal yang pening.",
    hero_lead:
      "Anda tak perlu tahu coding pun untuk guna AI. Sama ada anda buat video, kerja pejabat, analisis data, mengajar anak-anak, atau nak bina aplikasi pertama, panduan visual ini terangkan apa itu AI dan mana satu yang sesuai untuk anda.",
    hero_btn_start: "Mula Dari Asas",
    hero_btn_pick: "Pilih AI Ikut Matlamat",
    jump_label: "Terus ke:",
    jump_big4: "Gemini vs ChatGPT vs Claude vs Qwen",
    jump_tools: "ElevenLabs, Wispr, Flow & lain-lain",
    jump_cases: "Video, Aplikasi, Pejabat & Pendidikan",
    hero_caption: "Dibina untuk orang biasa, daripada pencipta kandungan dan pekerja pejabat hingga ibu bapa dan pendidik.",
    s1_title: "Apa sebenarnya AI ni?",
    s1_sub: "Bayangkan perisian biasa macam buku resipi yang ketat, manakala AI pula macam pelatih yang sudah belajar jutaan contoh.",
    mode_trad: '<span class="mode-dot"></span>Perisian Biasa (Ikut Peraturan)',
    mode_ai: '<span class="mode-dot"></span>Kecerdasan Buatan / AI (Belajar Corak)',
    ana1_title: "Macam mana AI “belajar”?",
    ana1_body: "Daripada menghafal peraturan kaku, AI membaca bilion ayat, gambar, dan video untuk kesan corak. Sama macam budak kecil belajar bercakap dengan mendengar setiap hari.",
    ana2_title: "Apa itu “Prompt”?",
    ana2_body: "Prompt ialah arahan anda dalam bahasa harian (BM atau English). Lagi jelas anda terangkan apa yang anda nak, macam bagi arahan kepada kawan sekerja, lagi cantik hasilnya.",
    ana3_title: "Chatbot vs. Ejen AI",
    ana3_body: "<strong>Chatbot</strong> hanya membalas mesej dalam kotak chat. <strong>Ejen AI</strong> pula boleh buka fail, bina laman web, sunting dokumen, dan siapkan kerja berperingkat untuk anda.",
    s2_title: "4 jenis AI yang anda akan jumpa",
    s2_sub: "Lupakan istilah akademik yang berat. Dalam kerja harian dan kreativiti, AI terbahagi kepada empat kategori mudah.",
    t1_title: "1. AI Berfikir & Menulis (LLM)",
    t1_body: "Membaca, menulis, meringkaskan, menterjemah, cari idea, dan menganalisis fail PDF atau Excel. Bagus untuk e-mel, skrip video, pelan mengajar, dan faham topik susah.",
    t2_title: "2. AI Suara & Audio",
    t2_body: "Tukar skrip bertulis jadi suara latar manusia yang realistik (atau klon suara sendiri), buat muzik & kesan bunyi, atau tukar percakapan anda jadi teks kemas secara langsung.",
    t3_title: "3. AI Gambar & Video",
    t3_body: "Hasilkan ilustrasi khas, gambar produk, video b-roll sinematik, dan animasi hanya daripada penerangan teks atau gambar rujukan, tanpa perlukan kru kamera.",
    t4_title: "4. Ejen Tindakan & Pembina",
    t4_body: "Lonjakan terbaru: AI bukan sekadar bagi nasihat lagi. Ia betul-betul membina laman web, permainan pendidikan, menyusun fail, dan mengautomasikan tugasan langkah demi langkah.",
    s3_title: "4 Ekosistem Utama AI (Chat + Pembina)",
    s3_sub: "Setiap syarikat AI besar kini ada dua bahagian: <strong>aplikasi chat</strong> yang mesra untuk berfikir, dan <strong>ejen pembina</strong> yang betul-betul menyiapkan projek.",
    filter_label: "Serlahkan terbaik untuk:",
    f_all: "Semua",
    f_writing: "Penulisan Natural",
    f_docs: "PDF & Dokumen Besar",
    f_visuals: "Gambar & Video",
    f_building: "Bina Aplikasi",
    f_value: "Terbuka & Pelbagai Bahasa",
    tag_chat_agent: "Chat + Ejen",
    tag_open: "Ekosistem Terbuka",
    lbl_chat: "Chat Harian",
    lbl_builder: "Ejen Pembina",
    lbl_multi: "Harian & Pelbagai Bahasa",
    lbl_media: "Pembina & Media",
    g_tag: "Terhubung terus dengan aplikasi Google, Search, gambar, dan pembinaan projek penuh.",
    g_chat: "Terbina dalam Gmail, Docs, Sheets & Search. Memori besar 1M token untuk dokumen panjang, serta <strong>Nano Banana</strong> untuk jana & sunting gambar pantas.",
    g_agent: "Ruang kerja ejenik yang membina laman web penuh, alat interaktif, jana media, dan jalankan aliran kerja automatik.",
    g_h1: "<strong>Dokumen & Data:</strong> Baca jadual & fail besar dengan mudah.",
    g_h2: "<strong>Visual:</strong> Penjanaan gambar Nano Banana + video Google Flow.",
    g_h3: "<strong>Terbaik untuk:</strong> Pengguna tegar Google Workspace & pembina visual.",
    o_tag: "Serba boleh hitam-putih yang pantas untuk idea, data, gambar, dan tugasan.",
    o_chat: "Sumbang saran pantas, Deep Research untuk laporan web, carta CSV terus dalam chat, tugasan berjadual, dan Custom GPT.",
    o_agent: "Ejen pengaturcaraan khas OpenAI yang bekerja di belakang tabir untuk membina ciri, baiki ralat, dan siapkan projek.",
    o_h1: "<strong>Cari Idea:</strong> Paling laju untuk bagi 10 pilihan idea serta-merta.",
    o_h2: "<strong>Gambar:</strong> Penjanaan gambar & lakaran rekaan terbina dalam.",
    o_h3: "<strong>Terbaik untuk:</strong> Pengguna umum yang mahukan satu aplikasi untuk hampir semua perkara.",
    c_tag: "Pilihan ramai untuk penulisan paling natural, pembacaan mendalam, dan pembinaan teliti.",
    c_chat: "Menulis macam manusia sebenar (kurang bunyi robot), mampu baca PDF sehingga ~1,000 muka surat, dan bina pratonton visual terus dalam chat.",
    c_agent: "Ejen terminal yang menyunting keseluruhan folder projek, jalankan ujian, dan membina aplikasi lengkap daripada arahan mudah.",
    c_h1: "<strong>Penulisan:</strong> Nada paling semula jadi untuk artikel, e-mel, dan skrip.",
    c_h2: "<strong>Analisis:</strong> Menguji logik anda dan membina fail Excel/papan pemuka yang kemas.",
    c_h3: "<strong>Terbaik untuk:</strong> Penulis, penyelidik, dan projek berperingkat yang teliti.",
    q_tag: "Model berprestasi tinggi, hebat pelbagai bahasa, dan boleh dijalankan secara peribadi.",
    q_chat: "Sangat cekap dalam Bahasa Inggeris, Cina, Melayu, dan bahasa Asia dengan penaakulan kuat serta kos rendah.",
    q_agent: "Model coding sumber terbuka dan penjanaan video <strong>Wan</strong> yang boleh dihoskan sendiri atau diguna melalui awan.",
    q_h1: "<strong>Sumber Terbuka:</strong> Boleh dipasang pada pelayan peribadi atau komputer sendiri untuk privasi.",
    q_h2: "<strong>Bahasa:</strong> Kefahaman bahasa serantau Asia Tenggara yang mantap.",
    q_h3: "<strong>Terbaik untuk:</strong> Automasi jimat kos, pasukan pelbagai bahasa, dan tetapan khas.",
    s4_title: "Selain Chatbot: Aplikasi Pakar",
    s4_sub: "Chatbot hanyalah otak. Aplikasi pakar ini memberi AI suara, kamera, memori, dan rumah untuk menyimpan hasil kerja anda.",
    tab_all: "Semua (7)",
    tab_voice: "Suara & Audio",
    tab_video: "Video & Filem",
    tab_work: "Nota & Rumah Projek",
    cat_voice: "Suara & Audio",
    cat_dict: "Imbasan Suara",
    cat_vidstudio: "Studio Video AI",
    cat_film: "Pembikinan Filem AI",
    cat_motion: "Gerakan & Video",
    cat_brain: "Otak Kedua",
    cat_home: "Rumah Projek",
    el_desc: "<strong>Apa itu:</strong> Standard emas untuk suara AI. Tukar skrip jadi suara latar hidup dalam 90+ bahasa, klon suara sendiri supaya tak perlu rakam semula, jana muzik & kesan bunyi, atau alih bahasa video.",
    el_ex: "<strong>Contoh sebenar:</strong> Tulis skrip Reel 60 saat, jana suara latar BM atau English dalam 10 saat, dan tambah kesan bunyi khas.",
    wf_desc: "<strong>Apa itu:</strong> Bercakap ganti menaip, di mana-mana pada Mac, Windows, atau telefon. Tidak seperti suara-ke-teks biasa, Wispr Flow buang bunyi “erm/aaa”, baiki tatabahasa, dan susun ayat kemas secara langsung.",
    wf_ex: "<strong>Contoh sebenar:</strong> Cakap secara santai 30 saat ke dalam WhatsApp, Gmail, atau ChatGPT, dan lihat perenggan kemas muncul 3x lebih laju.",
    hf_desc: "<strong>Apa itu:</strong> Studio video AI khusus untuk pencipta kandungan media sosial, iklan, dan reel tular. Terkenal dengan kawalan kamera sinematik (dolly zoom, tracking shot) serta mengekalkan rupa watak antara klip.",
    hf_ex: "<strong>Contoh sebenar:</strong> Muat naik satu gambar produk atau watak dan jana klip video dinamik yang menarik perhatian di TikTok atau Reels.",
    gf_desc: "<strong>Apa itu:</strong> Ruang pembikinan filem AI daripada Google dikuasakan model video <strong>Veo</strong>. Direka macam papan cerita pengarah: jana klip, kawal sudut kamera, sambung babak, dan kekalkan pencahayaan.",
    gf_ex: "<strong>Contoh sebenar:</strong> Rancang cerita jenama pendek frame demi frame, menyambung babak pembukaan 5 saat ke babak seterusnya dengan lancar.",
    sd_desc: "<strong>Apa itu:</strong> Model penjanaan video AI berkelajuan tinggi daripada ByteDance. Hebat menghasilkan pergerakan manusia yang licin, penceritaan berbilang babak, dan koreografi ekspresif daripada satu gambar atau prompt.",
    sd_ex: "<strong>Contoh sebenar:</strong> Tukar ilustrasi statik atau konsep rekaan menjadi animasi yang bergerak lancar dan semula jadi.",
    ob_desc: "<strong>Apa itu:</strong> Aplikasi nota peribadi yang sangat pantas disimpan sebagai fail teks ringkas di komputer anda sendiri. Macam Wikipedia peribadi anda, dan ejen AI seperti Antigravity atau Claude Code boleh membaca serta menyusun nota anda.",
    ob_ex: "<strong>Contoh sebenar:</strong> Simpan semua brief klien, idea video, dan nota mesyuarat dalam satu vault supaya AI sentiasa ingat gaya dan konteks anda.",
    gh_desc: "<strong>Apa itu:</strong> Anggap GitHub macam <strong>Google Drive dengan mesin masa</strong> untuk laman web, aplikasi, dan projek digital. Setiap perubahan disimpan versinya, jadi kalau AI tersilap, anda boleh undur dengan satu klik.",
    gh_ex: "<strong>Contoh sebenar:</strong> Simpan kod laman web atau permainan mini pendidikan anda dengan selamat dan terbitkan secara percuma.",
    s5_title: "Apa yang anda boleh buat dengan semua ini?",
    s5_sub: "Klik satu bidang di bawah untuk lihat bagaimana orang bukan teknikal menggabungkan alat ini menjadi aliran kerja sebenar.",
    tr_creator_t: "Pencipta Kandungan & Video",
    tr_creator_s: "Reels, suara latar & automasi sosial",
    tr_dev_t: "Bina Aplikasi & Laman Web",
    tr_dev_s: "Bina alat tanpa perlu tulis kod",
    tr_office_t: "Penulisan & Kerja Pejabat",
    tr_office_s: "E-mel, kertas kerja & otak kedua",
    tr_data_t: "Analisis Data",
    tr_data_s: "Fail Excel serabut jadi carta jelas",
    tr_edu_t: "Pendidikan & Kanak-kanak",
    tr_edu_s: "Permainan prasekolah, sekolah & uni",
    sj_title: "Kamus Santai: Istilah AI &amp; Tech",
    sj_sub: "Bila anda guna AI untuk bina aplikasi atau automasi, anda akan selalu dengar perkataan di bawah. Ini maksudnya dalam bahasa harian, tanpa pening kepala.",
    jt_all: "Semua (21)",
    jt_coding: "Cara Coding AI",
    jt_tools: "Alat &amp; Sambungan",
    jt_publish: "Simpan &amp; Terbit",
    jt_app: "Struktur Aplikasi",
    jt_bonus: "Istilah Bonus",
    j_search_ph: "Cari istilah (cth: MCP, Vibe Coding, Localhost)...",
    s6_title: "Tak pasti nak mula mana? Pilih matlamat anda.",
    s6_sub: "Pilih apa yang anda nak capai minggu ini dan dapatkan resipi permulaan 3 langkah.",
    g_btn_video: "Buat video pendek / Reel",
    g_btn_app: "Bina laman web atau aplikasi mudah",
    g_btn_office: "Menulis lebih laju & susun nota",
    g_btn_data: "Fahami fail Excel yang serabut",
    g_btn_kids: "Cipta permainan belajar kanak-kanak",
    cta_title: "Berminat nak cuba, atau nak tengok demo secara langsung?",
    cta_body: "AI bergerak pantas, dan cara terbaik untuk belajar bukan dengan membaca 50 artikel, tetapi membina satu benda sebenar yang menjimatkan masa atau menghidupkan idea anda. Kalau panduan ini mencetuskan idea untuk kandungan, bisnes, kelas, atau projek anda, jom tanya saya!",
    cta_btn: "Tanya Saya Tentang AI",
    cta_fbf: "Terokai Frame by Frame",
    cta_top: "Kembali ke Atas",
    cta_q_title: "Soalan bagus untuk mula bertanya:",
    cta_q1: "“Macam mana nak buat aliran kerja suara-ke-Reel untuk jenama saya?”",
    cta_q2: "“Boleh tunjukkan cara bina aplikasi mudah guna Antigravity?”",
    cta_q3: "“Apa tetapan AI terbaik ikut umur anak atau subjek sekolah?”",
    cta_q4: "“Macam mana nak sambung Obsidian supaya AI ingat kerja saya?”",
    footer_left: "<strong>AI Field Guide</strong> · Dihasilkan dengan sentuhan manusia sebagai modul bukan teknikal untuk <em>Frame by Frame</em>.",
    footer_ai_note: "Ilustrasi pada halaman ini dijana menggunakan AI untuk tujuan penerangan visual.",
    pol_disc_t: "Penafian Pendidikan &amp; Pandangan Peribadi",
    pol_disc_b: "Kandungan ini disediakan untuk tujuan pendidikan dan penerangan umum sahaja. Ia mencerminkan pandangan peribadi pengarang dan tidak mewakili mana-mana majikan atau organisasi. Ciri, harga, dan keupayaan alat AI boleh berubah mengikut penyedia masing-masing.",
    pol_tm_t: "Tanda Dagangan &amp; Hak Milik",
    pol_tm_b: "Semua nama produk, tema jenama, dan tanda dagangan (Gemini, Antigravity, ChatGPT, Codex, Claude, Qwen, ElevenLabs, Wispr Flow, Higgsfield, Google Flow, Seedance, Obsidian, GitHub) adalah milik pemilik masing-masing dan dipaparkan tanpa tajaan rasmi.",
    pol_priv_t: "Polisi Privasi &amp; Data",
    pol_priv_b: "Halaman ini tidak mengumpul data peribadi atau menggunakan kuki penjejakan. Bot di halaman ini berjalan 100% di dalam pelayar anda. E-mel yang dihantar ke aisafetymy@gmail.com hanya digunakan untuk membalas pertanyaan anda.",
    about_badge: "Tentang Saya · Kejuruteraan Kimia &amp; OSH",
    about_title: "Hai, saya Edy. Saya bukan graduan sains komputer, dan itulah sebabnya saya bina panduan ini.",
    about_lead: "Latar belakang saya dalam <strong>Kejuruteraan Kimia</strong> dan <strong>Pengurusan Keselamatan &amp; Kesihatan Pekerjaan (OSH)</strong>. Semua yang saya kongsi tentang AI datang daripada menyelesaikan masalah sebenar di lapangan.",
    j1_t: "Jurutera Penyelidikan Alga &amp; Biojisim",
    j1_d: "Memulakan kerjaya di makmal dan lapangan mengkaji alga untuk tenaga biojisim.",
    j2_t: "Pegawai Keselamatan di Pelabuhan",
    j2_d: "Beralih ke operasi pelabuhan sebagai Pegawai HSE untuk mengurus keselamatan barisan hadapan dan pengurusan risiko.",
    j3_t: "Pendigitalan HSE &amp; Pembina Proses",
    j3_d: "Mula membina aplikasi praktikal, mendigitalkan aliran kerja HSE, dan menambah baik proses kerja harian.",
    j4_t: "Peminat AI untuk Orang Biasa",
    j4_d: "Kini membantu pencipta kandungan, pasukan kerja, ibu bapa, dan pendidik menukar AI menjadi alat sebenar.",
    bot_name: "Edy",
    bot_status: "Jawapan dari panduan ini · BM/EN",
    bot_placeholder: "Tanya pasal Gemini, video, anak...",
    bot_pill: "Tanya Edy"
  }
};

const EXPLAINER_MODES = {
  en: {
    traditional: {
      heading: "Follows exact step-by-step instructions",
      description:
        "Normal apps (like a calculator or Excel formula) only do what a programmer explicitly typed out. If you ask it something slightly unexpected, it breaks or gives an error.",
      bullets: [
        '<strong>How it works:</strong> “If user clicks Button A, show Screen B.”',
        "<strong>Strength:</strong> 100% predictable every single time.",
        "<strong>Limit:</strong> Cannot understand messy human language, tone, or creativity."
      ],
      input: "“2 + 2 =”",
      middleTag: "Fixed Rule",
      middleText: "Add numbers",
      middleClass: "flow-box-accent",
      output: "Always “4”"
    },
    ai: {
      heading: "Learns patterns from millions of examples",
      description:
        "AI isn’t following a rigid script. It studied billions of pages, images, and conversations so it can understand what you mean, even if you type casually or make typos.",
      bullets: [
        '<strong>How it works:</strong> “Based on patterns, what is the most helpful next response?”',
        "<strong>Strength:</strong> Understands context, summarizes messy notes, and creates new ideas.",
        "<strong>Good to know:</strong> Always double-check important facts, just like reviewing a junior teammate’s draft."
      ],
      input: "“Write a warm invite for parents”",
      middleTag: "Pattern Brain",
      middleText: "Understands tone & context",
      middleClass: "flow-box-ai",
      output: "A friendly, ready-to-send message"
    }
  },
  bm: {
    traditional: {
      heading: "Mengikut arahan langkah demi langkah yang tepat",
      description:
        "Aplikasi biasa (macam kalkulator atau formula Excel) hanya buat apa yang pengaturcara sudah tulis. Kalau anda taip benda di luar jangkaan, ia terus keluar ralat (error).",
      bullets: [
        '<strong>Cara kerja:</strong> “Jika pengguna tekan Butang A, papar Skrin B.”',
        "<strong>Kelebihan:</strong> 100% konsisten setiap masa.",
        "<strong>Had:</strong> Tak faham bahasa manusia yang santai, nada suara, atau kreativiti."
      ],
      input: "“2 + 2 =”",
      middleTag: "Peraturan Kaku",
      middleText: "Tambah nombor",
      middleClass: "flow-box-accent",
      output: "Sentiasa “4”"
    },
    ai: {
      heading: "Belajar corak daripada jutaan contoh",
      description:
        "AI bukan ikut skrip kaku. Ia sudah mengkaji bilion halaman, gambar, dan perbualan supaya ia faham maksud anda, walaupun anda menaip secara santai atau ada typo.",
      bullets: [
        '<strong>Cara kerja:</strong> “Berdasarkan corak, apakah jawapan seterusnya yang paling membantu?”',
        "<strong>Kelebihan:</strong> Faham konteks, ringkaskan nota serabut, dan jana idea baharu.",
        "<strong>Tip penting:</strong> Sentiasa semak semula fakta penting, macam menyemak draf rakan sekerja."
      ],
      input: "“Tulis jemputan mesra untuk ibu bapa”",
      middleTag: "Otak Corak",
      middleText: "Faham nada & konteks",
      middleClass: "flow-box-ai",
      output: "Mesej mesra sedia dihantar"
    }
  }
};

const TRACKS = {
  en: {
    creator: {
      pill: "Track 01 · Creators & Social Media",
      title: "From one rough idea to a finished video & scheduled posts",
      desc: "You don’t need an editing team to publish consistently. Talk out your idea, let AI structure the script, generate your voiceover and b-roll, and automate the caption & posting schedule.",
      steps: [
        "<strong>Speak your idea:</strong> Use <em>Wispr Flow</em> + <em>Claude</em> to turn a 1-minute voice ramble into a punchy 45-second hook &amp; script.",
        "<strong>Voice &amp; Visuals:</strong> Generate narration in <em>ElevenLabs</em>, and create custom b-roll clips in <em>Higgsfield</em>, <em>Google Flow</em>, or <em>Seedance</em>.",
        "<strong>Social Automation:</strong> Use <em>ChatGPT</em> or <em>Antigravity</em> to repurpose one video into Threads posts, IG captions, and a weekly content calendar."
      ],
      image: "assets/track-creator.jpg",
      alt: "Claymorphism illustration of a Malay content creator wearing a hijab filming at a desk with AI video frames and waveforms"
    },
    dev: {
      pill: "Track 02 · App & Website Dev (No Coding Needed)",
      title: "Describe what you want in plain English, and watch AI build it",
      desc: "You no longer need to memorize programming languages to launch a landing page, booking form, or custom tool. Builder agents write the code, preview it, and save it safely.",
      steps: [
        "<strong>Describe the goal:</strong> Tell <em>Antigravity</em>, <em>Codex</em>, or <em>Claude Code</em> what your website or mini-app should do and look like.",
        "<strong>Review &amp; tweak:</strong> Click through the live preview and ask for changes in plain words (“make the button bigger” or “add BM/EN toggle”).",
        "<strong>Save &amp; publish:</strong> Store your project on <em>GitHub</em> so every version is backed up and ready to share with a real link."
      ],
      image: "assets/track-dev.jpg",
      alt: "Claymorphism illustration of Edy building a floating website and mobile app interface"
    },
    office: {
      pill: "Track 03 · Writing & Office Work",
      title: "Clear your inbox, draft proposals, and build a Second Brain",
      desc: "Stop staring at blank pages. Speak your thoughts, let AI polish the structure in your natural voice, and keep your team’s knowledge organized.",
      steps: [
        "<strong>Talk instead of typing:</strong> Use <em>Wispr Flow</em> to dictate replies, meeting recaps, and WhatsApp updates 3x faster.",
        "<strong>Draft &amp; polish:</strong> Use <em>Claude</em> for human-sounding proposals or <em>Gemini</em> directly inside Gmail and Google Docs.",
        "<strong>Never lose context:</strong> Save your best notes and templates in <em>Obsidian</em> so AI can reference your exact style next time."
      ],
      image: "assets/hero-ai-guide.jpg",
      alt: "Claymorphism illustration of Malaysian creators and office workers collaborating with AI"
    },
    data: {
      pill: "Track 04 · Data Analysis & Spreadsheets",
      title: "Turn messy CSVs and sales sheets into clear charts in seconds",
      desc: "You don’t need to know complex Excel formulas. Upload your spreadsheet and ask plain questions like “Which product grew fastest last quarter?”",
      steps: [
        "<strong>Upload your file:</strong> Drop a CSV or Excel file into <em>ChatGPT</em>, <em>Claude</em>, or <em>Gemini</em>.",
        "<strong>Ask real questions:</strong> Ask for top trends, unusual spikes, or a clean summary for your boss or client.",
        "<strong>Export visuals:</strong> Generate ready-to-paste charts, clean spreadsheets, or an interactive dashboard."
      ],
      image: "assets/track-data.jpg",
      alt: "Claymorphism illustration of Edy looking at a laptop with colorful 3D charts and data graphs"
    },
    education: {
      pill: "Track 05 · Education (Early Childhood, School & Uni)",
      title: "Interactive learning games for kids, visual tutors for students",
      desc: "AI makes learning hands-on instead of passive. Parents and teachers can create custom games for toddlers, visual explainers for school, and study guides for university.",
      steps: [
        "<strong>Early Childhood Dev:</strong> Ask <em>Antigravity</em> or <em>Claude</em> to build a safe, ad-free phonics, counting, or shape-matching tablet game tailored to your child’s name.",
        "<strong>Primary &amp; High School:</strong> Turn tough science or math topics into step-by-step visual stories and practice quizzes.",
        "<strong>University &amp; Research:</strong> Drop 200-page PDFs into <em>Claude</em> or <em>Gemini</em> to summarize key arguments, test your understanding, and organize notes in <em>Obsidian</em>."
      ],
      image: "assets/track-education.jpg",
      alt: "Claymorphism illustration of a Malay mother in a hijab and child playing an interactive star-and-shape game on a tablet"
    }
  },
  bm: {
    creator: {
      pill: "Laluan 01 · Pencipta Kandungan & Media Sosial",
      title: "Dari satu idea kasar kepada video siap & jadual pos automatik",
      desc: "Anda tak perlukan pasukan suntingan untuk konsisten berkongsi kandungan. Sebut idea anda, biar AI susun skrip, jana suara latar & b-roll, dan automatikkan jadual kapsyen.",
      steps: [
        "<strong>Sebut idea anda:</strong> Guna <em>Wispr Flow</em> + <em>Claude</em> untuk tukar rakaman suara 1 minit jadi hook &amp; skrip 45 saat yang padu.",
        "<strong>Suara &amp; Visual:</strong> Jana suara latar dalam <em>ElevenLabs</em>, dan hasilkan klip b-roll khas guna <em>Higgsfield</em>, <em>Google Flow</em>, atau <em>Seedance</em>.",
        "<strong>Automasi Sosial:</strong> Guna <em>ChatGPT</em> atau <em>Antigravity</em> untuk olah satu video jadi pos Threads, kapsyen IG, dan kalendar kandungan mingguan."
      ],
      image: "assets/track-creator.jpg",
      alt: "Ilustrasi claymorphism pencipta kandungan wanita Melayu bertudung merakam video di meja dengan bingkai video AI"
    },
    dev: {
      pill: "Laluan 02 · Bina Aplikasi & Laman Web (Tanpa Coding)",
      title: "Terangkan apa yang anda nak dalam bahasa biasa, dan lihat AI binanya",
      desc: "Anda tak perlu hafal bahasa pengaturcaraan untuk lancarkan laman web, borang tempahan, atau alat khas. Ejen pembina tulis kod, tunjuk pratonton, dan simpan dengan selamat.",
      steps: [
        "<strong>Terangkan matlamat:</strong> Beritahu <em>Antigravity</em>, <em>Codex</em>, atau <em>Claude Code</em> fungsi dan gaya laman web atau aplikasi mini anda.",
        "<strong>Semak &amp; ubah suai:</strong> Uji pratonton secara langsung dan minta ubah suai dalam ayat mudah (“besarkan butang” atau “tambah butang BM/EN”).",
        "<strong>Simpan &amp; terbit:</strong> Simpan projek di <em>GitHub</em> supaya setiap versi selamat dan sedia dikongsi dengan pautan sebenar."
      ],
      image: "assets/track-dev.jpg",
      alt: "Ilustrasi claymorphism Edy membina antara muka laman web dan aplikasi mudah alih"
    },
    office: {
      pill: "Laluan 03 · Penulisan & Kerja Pejabat",
      title: "Kosongkan inbox, draf kertas kerja, dan bina Otak Kedua",
      desc: "Tak perlu termenung depan skrin kosong. Sebutkan buah fikiran anda, biar AI kemaskan struktur mengikut gaya anda, dan simpan ilmu pasukan dengan teratur.",
      steps: [
        "<strong>Cakap ganti menaip:</strong> Guna <em>Wispr Flow</em> untuk tulis balasan e-mel, rumusan mesyuarat, dan mesej WhatsApp 3x lebih pantas.",
        "<strong>Draf &amp; kemaskan:</strong> Guna <em>Claude</em> untuk kertas kerja bernada natural atau <em>Gemini</em> terus di dalam Gmail dan Google Docs.",
        "<strong>Jangan hilang konteks:</strong> Simpan nota dan templat terbaik dalam <em>Obsidian</em> supaya AI sentiasa rujuk gaya anda."
      ],
      image: "assets/hero-ai-guide.jpg",
      alt: "Ilustrasi claymorphism warga kreatif dan pekerja pejabat Malaysia bekerjasama dengan AI"
    },
    data: {
      pill: "Laluan 04 · Analisis Data & Hamparan",
      title: "Tukar fail CSV dan jadual jualan serabut jadi carta jelas",
      desc: "Anda tak perlu hafal formula Excel yang rumit. Muat naik fail anda dan tanya soalan biasa seperti “Produk mana paling laju naik suku lepas?”",
      steps: [
        "<strong>Muat naik fail:</strong> Masukkan fail CSV atau Excel terus ke dalam <em>ChatGPT</em>, <em>Claude</em>, atau <em>Gemini</em>.",
        "<strong>Tanya soalan sebenar:</strong> Minta trend utama, lonjakan pelik, atau ringkasan kemas untuk bos atau klien.",
        "<strong>Eksport visual:</strong> Jana carta sedia tampal, fail bersih, atau papan pemuka interaktif."
      ],
      image: "assets/track-data.jpg",
      alt: "Ilustrasi claymorphism Edy melihat komputer riba dengan carta 3D dan graf data"
    },
    education: {
      pill: "Laluan 05 · Pendidikan (Prasekolah, Sekolah & Universiti)",
      title: "Permainan belajar interaktif untuk anak, tutor visual untuk pelajar",
      desc: "AI jadikan pembelajaran lebih aktif. Ibu bapa dan guru boleh bina permainan khas untuk anak kecil, penerangan visual sekolah, dan panduan ulang kaji universiti.",
      steps: [
        "<strong>Perkembangan Awal Kanak-kanak:</strong> Minta <em>Antigravity</em> atau <em>Claude</em> bina permainan tablet bebas iklan (ejaan, kiraan, bentuk) khas dengan nama anak anda.",
        "<strong>Sekolah Rendah &amp; Menengah:</strong> Tukar topik sains atau matematik yang susah jadi cerita visual langkah demi langkah dan kuiz latihan.",
        "<strong>Universiti &amp; Penyelidikan:</strong> Masukkan PDF 200 muka surat ke dalam <em>Claude</em> atau <em>Gemini</em> untuk ringkaskan hujah utama dan susun nota dalam <em>Obsidian</em>."
      ],
      image: "assets/track-education.jpg",
      alt: "Ilustrasi claymorphism ibu Melayu bertudung bersama anak bermain permainan bentuk dan bintang di atas tablet"
    }
  }
};

const GOAL_RECIPES = {
  en: {
    video: {
      label: "Recommended Starter Stack",
      stack: "Claude + ElevenLabs + Google Flow (or Higgsfield)",
      time: "Setup time: ~15 mins",
      steps: [
        "<strong>Draft the script:</strong> Tell Claude your topic and audience; ask for a 30-second spoken script with visual cues.",
        "<strong>Generate the voice:</strong> Paste the script into ElevenLabs and pick (or clone) a natural voice.",
        "<strong>Create the visuals:</strong> Paste the visual cues into Google Flow, Higgsfield, or Seedance to generate matching clips, then combine them."
      ]
    },
    webapp: {
      label: "Recommended Starter Stack",
      stack: "Antigravity (or Codex / Claude Code) + GitHub",
      time: "First prototype: ~10 mins",
      steps: [
        "<strong>Describe your idea:</strong> Tell Antigravity what the page or tool should do, who it’s for, and what sections you want.",
        "<strong>Preview &amp; refine:</strong> Open the generated page in your browser and ask for plain-English tweaks until it feels right.",
        "<strong>Save on GitHub:</strong> Back up the project on GitHub so you can publish it online and update it anytime."
      ]
    },
    office: {
      label: "Recommended Starter Stack",
      stack: "Wispr Flow + Claude (or Gemini in Docs) + Obsidian",
      time: "Setup time: ~10 mins",
      steps: [
        "<strong>Speak your rough thoughts:</strong> Hold down your Wispr Flow shortcut and talk naturally about what you need to send.",
        "<strong>Polish the tone:</strong> Let Claude or Gemini turn your notes into a crisp email, report, or meeting summary.",
        "<strong>Store key takeaways:</strong> Keep recurring client info or templates in Obsidian so you never start from zero."
      ]
    },
    data: {
      label: "Recommended Starter Stack",
      stack: "ChatGPT or Claude (or Gemini in Sheets)",
      time: "First chart: ~2 mins",
      steps: [
        "<strong>Upload your spreadsheet:</strong> Drag your CSV or Excel file straight into the chat.",
        "<strong>Ask for a plain summary:</strong> Ask “What are the 3 biggest takeaways and any errors in this sheet?”",
        "<strong>Generate charts:</strong> Ask for bar charts, trend lines, or a clean summary table you can paste into slides."
      ]
    },
    kids: {
      label: "Recommended Starter Stack",
      stack: "Antigravity or Claude + ElevenLabs",
      time: "First mini-game: ~15 mins",
      steps: [
        "<strong>Pick a learning skill:</strong> E.g., color matching, Malay/English vocabulary, or basic addition for ages 4 to 6.",
        "<strong>Build the interactive game:</strong> Ask Antigravity or Claude to create a playful, touch-friendly web game with big buttons and zero ads.",
        "<strong>Add friendly audio:</strong> Optionally use ElevenLabs for encouraging voice prompts (“Great job!”)."
      ]
    }
  },
  bm: {
    video: {
      label: "Gabungan Permulaan Disyorkan",
      stack: "Claude + ElevenLabs + Google Flow (atau Higgsfield)",
      time: "Masa siap: ~15 minit",
      steps: [
        "<strong>Draf skrip:</strong> Beritahu Claude topik dan penonton anda; minta skrip 30 saat beserta cadangan visual.",
        "<strong>Jana suara:</strong> Tampal skrip ke dalam ElevenLabs dan pilih (atau klon) suara yang semula jadi.",
        "<strong>Hasilkan visual:</strong> Masukkan cadangan visual ke dalam Google Flow, Higgsfield, atau Seedance, kemudian gabungkan."
      ]
    },
    webapp: {
      label: "Gabungan Permulaan Disyorkan",
      stack: "Antigravity (atau Codex / Claude Code) + GitHub",
      time: "Prototaip pertama: ~10 minit",
      steps: [
        "<strong>Terangkan idea anda:</strong> Beritahu Antigravity fungsi halaman atau aplikasi, siapa penggunanya, dan bahagian yang dimahukan.",
        "<strong>Pratonton &amp; kemaskan:</strong> Buka halaman di pelayar web dan minta perubahan dalam bahasa biasa sehingga puas hati.",
        "<strong>Simpan di GitHub:</strong> Simpan projek di GitHub supaya anda boleh terbitkan secara dalam talian bila-bila masa."
      ]
    },
    office: {
      label: "Gabungan Permulaan Disyorkan",
      stack: "Wispr Flow + Claude (atau Gemini dalam Docs) + Obsidian",
      time: "Masa siap: ~10 minit",
      steps: [
        "<strong>Sebut idea kasar:</strong> Tekan pintasan Wispr Flow dan bercakap macam biasa tentang apa yang anda nak sampaikan.",
        "<strong>Kemaskan nada:</strong> Biar Claude atau Gemini tukar nota anda jadi e-mel, laporan, atau rumusan mesyuarat yang kemas.",
        "<strong>Simpan rujukan:</strong> Simpan info klien atau templat dalam Obsidian supaya anda tak perlu mula dari kosong."
      ]
    },
    data: {
      label: "Gabungan Permulaan Disyorkan",
      stack: "ChatGPT atau Claude (atau Gemini dalam Sheets)",
      time: "Carta pertama: ~2 minit",
      steps: [
        "<strong>Muat naik fail:</strong> Seret fail CSV atau Excel anda terus ke dalam ruang chat.",
        "<strong>Minta rumusan mudah:</strong> Tanya “Apakah 3 penemuan terbesar dan sebarang ralat dalam jadual ini?”",
        "<strong>Jana carta:</strong> Minta carta bar, garis trend, atau jadual ringkas untuk dimasukkan dalam slaid."
      ]
    },
    kids: {
      label: "Gabungan Permulaan Disyorkan",
      stack: "Antigravity atau Claude + ElevenLabs",
      time: "Permainan pertama: ~15 minit",
      steps: [
        "<strong>Pilih kemahiran belajar:</strong> Contohnya padanan warna, kosa kata BM/English, atau tambah tolak asas untuk umur 4 hingga 6 tahun.",
        "<strong>Bina permainan interaktif:</strong> Minta Antigravity atau Claude bina permainan web mesra sentuhan dengan butang besar dan bebas iklan.",
        "<strong>Tambah suara mesra:</strong> Guna ElevenLabs jika mahu suara pujian yang ceria (“Pandainya!”)."
      ]
    }
  }
};

let currentLang = "bm";
let currentMode = "traditional";
let currentTrack = "creator";
let currentGoal = "video";
let currentJargonCat = "all";
let currentJargonSearch = "";

const JARGON_CAT_LABELS = {
  en: {
    coding: "AI Coding",
    tools: "Tools & Connections",
    publish: "Saving & Publishing",
    app: "App Anatomy",
    bonus: "Bonus Jargon"
  },
  bm: {
    coding: "Cara Coding AI",
    tools: "Alat & Sambungan",
    publish: "Simpan & Terbit",
    app: "Struktur Aplikasi",
    bonus: "Istilah Bonus"
  }
};

const JARGON_TERMS = [
  // AI Coding Approach
  {
    cat: "coding",
    term: "Vibe Coding",
    en: {
      meaning: "Building apps or websites by describing what you want in plain words to an AI agent, checking the result, and tweaking it without writing code yourself.",
      analogy: "<strong>Think of it like:</strong> Being the film director who guides the look and feel while the AI crew builds the set."
    },
    bm: {
      meaning: "Membina aplikasi atau laman web dengan menerangkan apa yang anda mahu dalam bahasa biasa kepada ejen AI, semak hasilnya, dan ubah suai tanpa perlu tulis kod sendiri.",
      analogy: "<strong>Bayangkan macam:</strong> Jadi pengarah filem yang tentukan arah dan gaya, manakala kru AI yang siapkan semua kerja teknikal."
    }
  },
  {
    cat: "coding",
    term: "Prompting",
    en: {
      meaning: "The instruction or question you type (or speak) to guide AI. Better context and examples in your prompt give much better outputs.",
      analogy: "<strong>Think of it like:</strong> Giving a clear brief to a new teammate, telling them who it’s for, the tone, and what “done” looks like."
    },
    bm: {
      meaning: "Arahan atau soalan yang anda taip (atau cakap) untuk membimbing AI. Lagi jelas konteks dan contoh yang anda beri, lagi tepat hasilnya.",
      analogy: "<strong>Bayangkan macam:</strong> Memberi taklimat jelas kepada kawan sekerja baharu tentang siapa sasarannya, nada ayat, dan rupa hasil akhir."
    }
  },
  {
    cat: "coding",
    term: "Agentic AI / AI Agent",
    en: {
      meaning: "AI that doesn’t just chat back. It can plan steps, open files, run tools, search, test its own work, and finish a multi-step job for you.",
      analogy: "<strong>Think of it like:</strong> A chatbot is a helpful receptionist; an AI agent is an assistant who actually goes and completes the errand."
    },
    bm: {
      meaning: "AI yang bukan sekadar berbual. Ia boleh merancang langkah, buka fail, guna alat, menguji hasil kerja sendiri, dan menyiapkan tugasan berperingkat untuk anda.",
      analogy: "<strong>Bayangkan macam:</strong> Chatbot itu macam penyambut tetamu; Ejen AI pula pembantu yang terus pergi siapkan kerja sampai selesai."
    }
  },
  {
    cat: "coding",
    term: "Context Window",
    en: {
      meaning: "The AI’s short-term working memory during one chat. Everything you paste in (PDFs, messages, code) must fit inside this window so the AI remembers it.",
      analogy: "<strong>Think of it like:</strong> The size of your desk. A bigger desk lets you spread out a 500-page report without forgetting page 1."
    },
    bm: {
      meaning: "Memori jangka pendek AI dalam satu sesi chat. Semua fail PDF, mesej, dan kod yang anda masukkan perlu muat dalam ruang ini supaya AI kekal ingat.",
      analogy: "<strong>Bayangkan macam:</strong> Saiz meja kerja anda. Meja yang lebih besar membolehkan anda bentang laporan 500 muka surat tanpa lupa muka surat pertama."
    }
  },
  // Tools & Connections
  {
    cat: "tools",
    term: "CLI (Command Line)",
    en: {
      meaning: "A text-only screen (like Terminal on Mac) where you type short commands instead of clicking buttons. Tools like Claude Code and Codex often run here.",
      analogy: "<strong>Think of it like:</strong> Talking directly to the engine room with short text orders instead of using a steering wheel."
    },
    bm: {
      meaning: "Skrin berasaskan teks (seperti Terminal di Mac) di mana anda taip arahan ringkas berbanding klik butang. Alat seperti Claude Code dan Codex sering berjalan di sini.",
      analogy: "<strong>Bayangkan macam:</strong> Bercakap terus dengan bilik enjin menggunakan arahan teks ringkas berbanding menekan butang biasa."
    }
  },
  {
    cat: "tools",
    term: "IDE (Code Workspace)",
    en: {
      meaning: "The main workshop app where projects are built and previewed, combining your file list, editor, and AI assistant in one window (e.g., Antigravity, VS Code, Cursor).",
      analogy: "<strong>Think of it like:</strong> Microsoft Word, but built specifically for organizing websites, apps, and project folders."
    },
    bm: {
      meaning: "Aplikasi bengkel utama tempat projek dibina dan dipratonton, menggabungkan senarai fail, penyunting, dan pembantu AI dalam satu tetingkap (cth: Antigravity, VS Code, Cursor).",
      analogy: "<strong>Bayangkan macam:</strong> Microsoft Word, tetapi direka khas untuk menyusun laman web, aplikasi, dan folder projek."
    }
  },
  {
    cat: "tools",
    term: "MCP (Model Context Protocol)",
    en: {
      meaning: "A universal connector standard that lets AI safely plug into your real apps (like Obsidian, Google Drive, Gmail, or Stripe) without custom hacks.",
      analogy: "<strong>Think of it like:</strong> USB-C for AI. One standard cable so your AI can talk to your notes, calendar, and tools."
    },
    bm: {
      meaning: "Standard penyambung universal yang membolehkan AI berhubung dengan selamat ke aplikasi sebenar anda seperti Obsidian, Google Drive, Gmail, atau Stripe.",
      analogy: "<strong>Bayangkan macam:</strong> Kabel USB-C untuk AI. Satu sambungan standard supaya AI boleh berhubung dengan nota, kalendar, dan alat anda."
    }
  },
  {
    cat: "tools",
    term: "API",
    en: {
      meaning: "A secure messenger rulebook that lets two different apps talk to each other automatically in the background (e.g., your site calling ElevenLabs for audio).",
      analogy: "<strong>Think of it like:</strong> A restaurant waiter who takes your order to the kitchen and brings back the dish, so you never have to step into the kitchen."
    },
    bm: {
      meaning: "Peraturan penghubung selamat yang membolehkan dua aplikasi berlainan bercakap secara automatik di belakang tabir (cth: laman anda meminta audio dari ElevenLabs).",
      analogy: "<strong>Bayangkan macam:</strong> Pelayan restoran yang bawa pesanan anda ke dapur dan hidangkan makanan, jadi anda tak perlu masuk ke dapur sendiri."
    }
  },
  // Saving & Publishing
  {
    cat: "publish",
    term: "Git",
    en: {
      meaning: "A local version-control system on your computer that records every save (“commit”) of your project so you can undo mistakes anytime.",
      analogy: "<strong>Think of it like:</strong> Save points in a video game. If a new change breaks something, you just reload the last working save."
    },
    bm: {
      meaning: "Sistem kawalan versi di komputer anda yang merekod setiap simpanan (“commit”) projek supaya anda boleh undur semula jika berlaku kesilapan.",
      analogy: "<strong>Bayangkan macam:</strong> Save point dalam permainan video. Kalau perubahan baharu rosakkan sesuatu, anda boleh undur ke versi yang elok."
    }
  },
  {
    cat: "publish",
    term: "GitHub",
    en: {
      meaning: "An online home for your Git projects. It backs up your files in the cloud, lets you share code, and connects directly to hosting platforms like Vercel.",
      analogy: "<strong>Think of it like:</strong> Google Drive specifically built for digital projects, complete with a full history of every edit."
    },
    bm: {
      meaning: "Rumah dalam talian untuk projek Git anda. Ia membuat salinan sandaran di awan, memudahkan perkongsian, dan bersambung terus ke hos seperti Vercel.",
      analogy: "<strong>Bayangkan macam:</strong> Google Drive yang dibina khas untuk projek digital, lengkap dengan sejarah setiap suntingan."
    }
  },
  {
    cat: "publish",
    term: "Repo (Repository)",
    en: {
      meaning: "Short for repository. It’s simply the main project folder (on your computer or GitHub) that holds all the files, images, and history for one website or app.",
      analogy: "<strong>Think of it like:</strong> One dedicated binder or folder for a single project."
    },
    bm: {
      meaning: "Singkatan untuk repository, iaitu folder utama projek (di komputer atau GitHub) yang menyimpan semua fail, gambar, dan sejarah untuk satu laman web atau aplikasi.",
      analogy: "<strong>Bayangkan macam:</strong> Satu fail induk khas untuk menyimpan semua dokumen bagi satu projek."
    }
  },
  {
    cat: "publish",
    term: "Deploy / Hosting",
    en: {
      meaning: "Taking your project off your laptop and putting it on a live public server (like Vercel or Cloudflare) so anyone can open it via a real link.",
      analogy: "<strong>Think of it like:</strong> Moving your finished cake from your home oven into a shop display window where customers can enjoy it."
    },
    bm: {
      meaning: "Mengalih projek dari komputer riba anda ke pelayan awam (seperti Vercel atau Cloudflare) supaya sesiapa sahaja boleh membukanya melalui pautan sebenar.",
      analogy: "<strong>Bayangkan macam:</strong> Mengeluarkan kek yang sudah siap dibakar di rumah ke rak pameran kedai untuk dinikmati pelanggan."
    }
  },
  // App Anatomy
  {
    cat: "app",
    term: "Frontend",
    en: {
      meaning: "Everything the visitor actually sees and clicks in their browser, like buttons, colors, text, images, and animations.",
      analogy: "<strong>Think of it like:</strong> The dining room, menu, and decor of a restaurant."
    },
    bm: {
      meaning: "Semua benda yang pelawat nampak dan klik dalam pelayar web seperti butang, warna, teks, gambar, dan animasi.",
      analogy: "<strong>Bayangkan macam:</strong> Ruang makan, buku menu, dan hiasan hadapan sebuah restoran."
    }
  },
  {
    cat: "app",
    term: "Backend",
    en: {
      meaning: "The hidden engine running on a server that handles logins, payments, secret keys, and business rules visitors shouldn’t see or tamper with.",
      analogy: "<strong>Think of it like:</strong> The restaurant’s kitchen and cash register behind the counter."
    },
    bm: {
      meaning: "Enjin tersembunyi yang berjalan di pelayan untuk mengurus log masuk, pembayaran, kunci rahsia, dan logik yang pelawat tak patut nampak atau ubah.",
      analogy: "<strong>Bayangkan macam:</strong> Dapur restoran dan mesin tunai di belakang kaunter."
    }
  },
  {
    cat: "app",
    term: "Database",
    en: {
      meaning: "Organized permanent storage (like Firestore or Supabase) where user accounts, orders, or saved notes live even after you close the page.",
      analogy: "<strong>Think of it like:</strong> The filing cabinet or digital spreadsheet that remembers every customer and order."
    },
    bm: {
      meaning: "Ruang simpanan kekal yang tersusun (seperti Firestore atau Supabase) untuk menyimpan akaun pengguna, tempahan, atau nota walaupun halaman ditutup.",
      analogy: "<strong>Bayangkan macam:</strong> Kabinet fail atau jadual digital yang mengingati setiap pelanggan dan rekod."
    }
  },
  {
    cat: "app",
    term: "Localhost",
    en: {
      meaning: "A private test address (like localhost:8765) that only runs on your own computer. Nobody on the internet can see it while you’re experimenting.",
      analogy: "<strong>Think of it like:</strong> Rehearsing in your own living room before opening the doors to the public."
    },
    bm: {
      meaning: "Alamat ujian peribadi (seperti localhost:8765) yang hanya berjalan di komputer anda sendiri. Orang luar di internet tak boleh nampak semasa anda mencuba.",
      analogy: "<strong>Bayangkan macam:</strong> Berlatih di ruang tamu rumah sendiri sebelum membuka pintu kepada orang ramai."
    }
  },
  {
    cat: "app",
    term: "Cloud",
    en: {
      meaning: "Powerful computers owned by companies like Google, Amazon, or Vercel that stay online 24/7 so your apps, files, and AI models work anywhere.",
      analogy: "<strong>Think of it like:</strong> Renting electricity from the grid instead of building your own power generator at home."
    },
    bm: {
      meaning: "Komputer berkuasa tinggi milik syarikat seperti Google, Amazon, atau Vercel yang sentiasa hidup 24/7 supaya aplikasi dan fail anda boleh diakses di mana-mana.",
      analogy: "<strong>Bayangkan macam:</strong> Guna bekalan elektrik dari TNB berbanding membina generator sendiri di rumah."
    }
  },
  // Bonus Jargon
  {
    cat: "bonus",
    term: "Token",
    en: {
      meaning: "Small chunks of text (roughly ¾ of a word) that AI uses to read, think, and calculate usage costs.",
      analogy: "<strong>Think of it like:</strong> Metered words. It’s how AI measures how much it has read and written."
    },
    bm: {
      meaning: "Potongan kecil teks (kira-kira ¾ daripada satu perkataan) yang digunakan AI untuk membaca, berfikir, dan mengira kos penggunaan.",
      analogy: "<strong>Bayangkan macam:</strong> Unit sukatan perkataan, iaitu cara AI mengukur berapa banyak yang telah dibaca dan ditulis."
    }
  },
  {
    cat: "bonus",
    term: "Hallucination",
    en: {
      meaning: "When an AI confidently invents a wrong fact, fake link, or non-existent law because it’s predicting plausible words rather than checking truth.",
      analogy: "<strong>Think of it like:</strong> Someone bluffing smoothly in a meeting. Always double-check important facts and numbers."
    },
    bm: {
      meaning: "Apabila AI mereka-reka fakta palsu, pautan tak wujud, atau undang-undang salah dengan penuh yakin kerana ia meneka corak ayat.",
      analogy: "<strong>Bayangkan macam:</strong> Seseorang yang ‘tembak’ jawapan dengan yakin dalam mesyuarat. Sentiasa semak fakta dan nombor penting."
    }
  },
  {
    cat: "bonus",
    term: "Open-Source / Open-Weight",
    en: {
      meaning: "Software or AI models (like Qwen) whose blueprint is shared publicly so anyone can inspect, customize, or run them privately on their own hardware.",
      analogy: "<strong>Think of it like:</strong> A published recipe anyone can cook at home, versus a secret restaurant sauce."
    },
    bm: {
      meaning: "Perisian atau model AI (seperti Qwen) yang pelannya dikongsi secara terbuka supaya sesiapa boleh semak, ubah suai, atau jalankan secara peribadi.",
      analogy: "<strong>Bayangkan macam:</strong> Resipi masakan terbuka yang boleh anda masak sendiri di rumah, berbanding sos rahsia restoran."
    }
  },
  {
    cat: "bonus",
    term: "Domain & SSL (HTTPS)",
    en: {
      meaning: "Your Domain is your readable web address (like framekita.vercel.app), and SSL is the padlock encryption that keeps visitor data safe.",
      analogy: "<strong>Think of it like:</strong> Your shop’s street address on Google Maps plus a locked armored delivery van."
    },
    bm: {
      meaning: "Domain ialah alamat web yang mudah dibaca (cth: framekita.vercel.app), manakala SSL ialah kunci keselamatan (mangga hijau) yang melindungi data pelawat.",
      analogy: "<strong>Bayangkan macam:</strong> Alamat kedai anda di papan tanda jalan, lengkap dengan kawalan keselamatan bertutup."
    }
  }
];

function renderExplainer() {
  const data = EXPLAINER_MODES[currentLang][currentMode];
  const container = document.getElementById("explainerContent");
  if (!data || !container) return;

  container.innerHTML = `
    <div class="explainer-grid">
      <div class="explainer-text">
        <h3>${data.heading}</h3>
        <p>${data.description}</p>
        <ul class="plain-list">
          ${data.bullets.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="explainer-diagram" aria-hidden="true">
        <div class="flow-box">
          <span class="flow-tag">${currentLang === "bm" ? "Input" : "Input"}</span>
          <p>${data.input}</p>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-box ${data.middleClass}">
          <span class="flow-tag">${data.middleTag}</span>
          <p>${data.middleText}</p>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-box">
          <span class="flow-tag">${currentLang === "bm" ? "Hasil" : "Output"}</span>
          <p>${data.output}</p>
        </div>
      </div>
    </div>
  `;
}

const TRACK_ORDER = [
  { key: "creator", tKey: "tr_creator_t", sKey: "tr_creator_s" },
  { key: "dev", tKey: "tr_dev_t", sKey: "tr_dev_s" },
  { key: "office", tKey: "tr_office_t", sKey: "tr_office_s" },
  { key: "data", tKey: "tr_data_t", sKey: "tr_data_s" },
  { key: "education", tKey: "tr_edu_t", sKey: "tr_edu_s" }
];

function renderTrack() {
  const accordion = document.getElementById("trackAccordion");
  if (!accordion) return;
  const dict = TRANSLATIONS[currentLang];

  accordion.innerHTML = TRACK_ORDER.map(({ key, tKey, sKey }) => {
    const track = TRACKS[currentLang][key];
    const isOpen = currentTrack === key;
    return `
      <div class="clay-card track-item ${isOpen ? "is-open" : ""}" data-track="${key}">
        <button class="track-btn" type="button" aria-expanded="${isOpen}" data-track="${key}">
          <div class="track-btn-text">
            <strong>${dict[tKey]}</strong>
            <span>${dict[sKey]}</span>
          </div>
          <span class="track-chevron" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </span>
        </button>
        <div class="track-panel" ${isOpen ? "" : "hidden"}>
          <div class="track-content-grid">
            <div class="track-details">
              <span class="track-pill">${track.pill}</span>
              <h3>${track.title}</h3>
              <p>${track.desc}</p>
              <div class="workflow-steps">
                ${track.steps
                  .map(
                    (step, idx) => `
                  <div class="wf-step">
                    <span class="wf-num">${idx + 1}</span>
                    <div>${step}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
            <div class="track-visual">
              <img src="${track.image}" alt="${track.alt}" />
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  accordion.querySelectorAll(".track-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const clickedKey = btn.dataset.track;
      currentTrack = currentTrack === clickedKey ? null : clickedKey;
      renderTrack();
    });
  });
}

function renderFinder() {
  const recipe = GOAL_RECIPES[currentLang][currentGoal];
  const result = document.getElementById("finderResult");
  if (!recipe || !result) return;

  result.innerHTML = `
    <div class="result-top">
      <div>
        <span class="result-label">${recipe.label}</span>
        <h3>${recipe.stack}</h3>
      </div>
      <span class="result-time">${recipe.time}</span>
    </div>
    <ol class="result-steps">
      ${recipe.steps.map((s) => `<li>${s}</li>`).join("")}
    </ol>
  `;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "bm" ? "ms" : "en";

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) {
      el.placeholder = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  renderExplainer();
  renderTrack();
  renderFinder();
  renderJargon();
  if (typeof renderBotChips === "function") renderBotChips();
}

function renderJargon() {
  const grid = document.getElementById("jargonGrid");
  if (!grid) return;

  const q = currentJargonSearch.trim().toLowerCase();
  const filtered = JARGON_TERMS.filter((item) => {
    const matchesCat = currentJargonCat === "all" || item.cat === currentJargonCat;
    if (!matchesCat) return false;
    if (!q) return true;
    const text = `${item.term} ${item[currentLang].meaning} ${item[currentLang].analogy}`.toLowerCase();
    return text.includes(q);
  });

  if (filtered.length === 0) {
    const emptyMsg =
      currentLang === "bm"
        ? "Tiada istilah sepadan ditemui. Cuba kata kunci lain atau tanya Edy di sudut kanan bawah!"
        : "No matching term found. Try another keyword or ask Edy in the bottom-right chat!";
    grid.innerHTML = `<div class="clay-card jargon-empty">${emptyMsg}</div>`;
    return;
  }

  const catLabels = JARGON_CAT_LABELS[currentLang];
  grid.innerHTML = filtered
    .map((item) => {
      const copy = item[currentLang];
      return `
        <article class="clay-card jargon-card">
          <div class="jargon-card-top">
            <h3>${item.term}</h3>
            <span class="jargon-cat-pill jcat-${item.cat}">${catLabels[item.cat]}</span>
          </div>
          <p class="jargon-meaning">${copy.meaning}</p>
          <p class="jargon-analogy">${copy.analogy}</p>
        </article>
      `;
    })
    .join("");
}

// --- Edy Knowledge-Base Bot (100% Client-Side + Email Fallback) ---
const BOT_KB = [
  {
    keys: ["what is ai", "apa itu ai", "prompt", "agent", "ejen", "chatbot", "pattern", "corak"],
    en: {
      text: "AI learns patterns from millions of examples instead of following rigid rules. A <strong>Prompt</strong> is just your plain instruction, while an <strong>AI Agent</strong> actually builds and finishes tasks for you.",
      linkText: "Read: What actually is AI?",
      href: "#what-is-ai"
    },
    bm: {
      text: "AI belajar corak daripada jutaan contoh, bukan ikut peraturan kaku. <strong>Prompt</strong> ialah arahan bahasa harian anda, manakala <strong>Ejen AI</strong> boleh terus siapkan kerja untuk anda.",
      linkText: "Baca: Apa sebenarnya AI ni?",
      href: "#what-is-ai"
    }
  },
  {
    keys: ["type", "jenis", "bucket", "kategori"],
    en: {
      text: "There are 4 main types you’ll meet: <strong>Thinking &amp; Writing AI</strong> (ChatGPT, Claude, Gemini, Qwen), <strong>Voice AI</strong> (ElevenLabs, Wispr), <strong>Image &amp; Video AI</strong> (Flow, Higgsfield, Seedance), and <strong>Builder Agents</strong> (Antigravity, Codex, Claude Code).",
      linkText: "See the 4 Types of AI",
      href: "#types-of-ai"
    },
    bm: {
      text: "Ada 4 jenis AI utama: <strong>AI Berfikir &amp; Menulis</strong>, <strong>AI Suara</strong> (ElevenLabs, Wispr), <strong>AI Gambar &amp; Video</strong> (Flow, Higgsfield, Seedance), dan <strong>Ejen Pembina</strong> (Antigravity, Codex, Claude Code).",
      linkText: "Lihat 4 Jenis AI",
      href: "#types-of-ai"
    }
  },
  {
    keys: ["gemini", "antigravity", "nano banana", "google"],
    en: {
      text: "<strong>Gemini</strong> is Google’s everyday AI inside Gmail, Docs, and Search (with Nano Banana for images). <strong>Antigravity</strong> is the builder agent that creates full websites, interactive tools, and automated workflows.",
      linkText: "See Gemini & Antigravity",
      href: "#big-four"
    },
    bm: {
      text: "<strong>Gemini</strong> ialah AI harian Google dalam Gmail, Docs &amp; Search (serta Nano Banana untuk gambar). <strong>Antigravity</strong> pula ialah ejen pembina yang membina laman web dan aliran kerja automatik.",
      linkText: "Lihat Gemini & Antigravity",
      href: "#big-four"
    }
  },
  {
    keys: ["chatgpt", "codex", "openai"],
    en: {
      text: "<strong>ChatGPT</strong> is the fast all-rounder for brainstorming, CSV charts, and images, while <strong>Codex</strong> is OpenAI’s dedicated software-building agent.",
      linkText: "See ChatGPT & Codex",
      href: "#big-four"
    },
    bm: {
      text: "<strong>ChatGPT</strong> sangat pantas untuk cari idea, carta CSV, dan gambar, manakala <strong>Codex</strong> ialah ejen khas OpenAI untuk membina perisian dan aplikasi.",
      linkText: "Lihat ChatGPT & Codex",
      href: "#big-four"
    }
  },
  {
    keys: ["claude", "anthropic"],
    en: {
      text: "<strong>Claude</strong> is known for the most natural, human-sounding writing and deep PDF reading (~1,000 pages). <strong>Claude Code</strong> is its terminal agent for building full apps.",
      linkText: "See Claude & Claude Code",
      href: "#big-four"
    },
    bm: {
      text: "<strong>Claude</strong> terkenal dengan gaya penulisan paling natural macam manusia dan bacaan PDF besar (~1,000 muka surat). <strong>Claude Code</strong> ialah ejen pembina aplikasinya.",
      linkText: "Lihat Claude & Claude Code",
      href: "#big-four"
    }
  },
  {
    keys: ["qwen", "alibaba", "wan", "multilingual", "bahasa"],
    en: {
      text: "<strong>Qwen</strong> excels across English, Malay, and Asian languages at low cost, with open-weight coding models and <strong>Wan</strong> for video generation.",
      linkText: "See Qwen Ecosystem",
      href: "#big-four"
    },
    bm: {
      text: "<strong>Qwen</strong> sangat cekap dalam Bahasa Melayu, Inggeris, dan bahasa Asia pada kos rendah, lengkap dengan model coding terbuka dan <strong>Wan</strong> untuk video.",
      linkText: "Lihat Ekosistem Qwen",
      href: "#big-four"
    }
  },
  {
    keys: ["elevenlabs", "voice", "suara", "wispr", "dictation", "cakap", "audio"],
    en: {
      text: "<strong>ElevenLabs</strong> turns scripts into realistic voiceovers, clones voices, and generates music/SFX. <strong>Wispr Flow</strong> lets you speak naturally anywhere on your computer or phone instead of typing.",
      linkText: "See Voice & Audio Apps",
      href: "#toolkit"
    },
    bm: {
      text: "<strong>ElevenLabs</strong> menukar skrip jadi suara latar realistik, klon suara, dan muzik. <strong>Wispr Flow</strong> membolehkan anda bercakap ganti menaip di mana-mana aplikasi.",
      linkText: "Lihat Aplikasi Suara & Audio",
      href: "#toolkit"
    }
  },
  {
    keys: ["video", "reel", "reels", "higgsfield", "flow", "seedance", "content", "creator", "social", "sosial"],
    en: {
      text: "For video &amp; Reels, pair <strong>Claude</strong> (script) + <strong>ElevenLabs</strong> (voice) + <strong>Higgsfield</strong>, <strong>Google Flow</strong>, or <strong>Seedance</strong> (cinematic b-roll &amp; motion).",
      linkText: "See Creator & Video Track",
      href: "#use-cases"
    },
    bm: {
      text: "Untuk video &amp; Reels, gabungkan <strong>Claude</strong> (skrip) + <strong>ElevenLabs</strong> (suara) + <strong>Higgsfield</strong>, <strong>Google Flow</strong>, atau <strong>Seedance</strong> (klip b-roll &amp; gerakan).",
      linkText: "Lihat Laluan Pencipta & Video",
      href: "#use-cases"
    }
  },
  {
    keys: ["obsidian", "github", "note", "nota", "second brain", "otak kedua"],
    en: {
      text: "<strong>Obsidian</strong> is your private Second Brain for notes that AI agents can read, and <strong>GitHub</strong> acts like Google Drive with a time machine for your website or app projects.",
      linkText: "See Notes & Project Homes",
      href: "#toolkit"
    },
    bm: {
      text: "<strong>Obsidian</strong> ialah Otak Kedua peribadi untuk nota anda, manakala <strong>GitHub</strong> bertindak macam Google Drive dengan mesin masa untuk projek laman web dan aplikasi.",
      linkText: "Lihat Nota & Rumah Projek",
      href: "#toolkit"
    }
  },
  {
    keys: ["app", "website", "web", "laman", "aplikasi", "code", "coding", "no code"],
    en: {
      text: "You don’t need to code! Describe what you want in plain English or BM to <strong>Antigravity</strong>, <strong>Codex</strong>, or <strong>Claude Code</strong>, preview it live, and save versions on <strong>GitHub</strong>.",
      linkText: "See App & Website Dev Track",
      href: "#use-cases"
    },
    bm: {
      text: "Tak perlu tahu coding! Terangkan saja apa yang anda mahu kepada <strong>Antigravity</strong>, <strong>Codex</strong>, atau <strong>Claude Code</strong>, semak pratonton, dan simpan di <strong>GitHub</strong>.",
      linkText: "Lihat Laluan Bina Aplikasi",
      href: "#use-cases"
    }
  },
  {
    keys: ["data", "excel", "csv", "chart", "carta", "spreadsheet", "analisis"],
    en: {
      text: "Drop any messy CSV or Excel sheet into <strong>ChatGPT</strong>, <strong>Claude</strong>, or <strong>Gemini</strong> and ask plain questions to get instant charts and executive summaries.",
      linkText: "See Data Analysis Track",
      href: "#use-cases"
    },
    bm: {
      text: "Masukkan fail CSV atau Excel ke dalam <strong>ChatGPT</strong>, <strong>Claude</strong>, atau <strong>Gemini</strong> dan tanya soalan biasa untuk dapatkan carta serta rumusan pantas.",
      linkText: "Lihat Laluan Analisis Data",
      href: "#use-cases"
    }
  },
  {
    keys: ["kid", "kids", "child", "anak", "kanak", "education", "pendidikan", "school", "sekolah", "uni", "game", "permainan"],
    en: {
      text: "You can ask <strong>Antigravity</strong> or <strong>Claude</strong> to build ad-free early childhood learning games, visual school tutors, or use <strong>Obsidian + Claude</strong> for university study notes.",
      linkText: "See Education & Kids Track",
      href: "#use-cases"
    },
    bm: {
      text: "Anda boleh minta <strong>Antigravity</strong> atau <strong>Claude</strong> bina permainan belajar bebas iklan untuk anak kecil, tutor visual sekolah, atau nota ulang kaji universiti.",
      linkText: "Lihat Laluan Pendidikan & Kanak-kanak",
      href: "#use-cases"
    }
  },
  {
    keys: ["frame by frame", "framekita", "join", "harga", "price", "rm50"],
    en: {
      text: "<strong>Frame by Frame</strong> is Edy’s bilingual (BM/EN) learning hub for Malaysian creators and small businesses. Check out the full program at framekita.vercel.app!",
      linkText: "Visit Frame by Frame →",
      href: "https://framekita.vercel.app/join.html",
      external: true
    },
    bm: {
      text: "<strong>Frame by Frame</strong> ialah hab pembelajaran dwibahasa (BM/EN) oleh Edy untuk pencipta kandungan dan PKS Malaysia. Layari framekita.vercel.app untuk info penuh!",
      linkText: "Lawati Frame by Frame →",
      href: "https://framekita.vercel.app/join.html",
      external: true
    }
  },
  {
    keys: ["vibe coding", "context window", "cli", "ide", "mcp", "api", "git", "repo", "deploy", "hosting", "frontend", "backend", "database", "localhost", "cloud", "token", "hallucination", "ssl", "domain", "jargon", "istilah", "kamus"],
    en: {
      text: "Check out our <strong>Plain-English Cheat Sheet</strong>! It explains Vibe Coding, Context Window, CLI, IDE, MCP, API, Git/Repo/Deploy, Frontend/Backend/Database, Localhost, Cloud, and more with simple analogies.",
      linkText: "Jump to Tech Jargon Cheat Sheet",
      href: "#jargon-notes"
    },
    bm: {
      text: "Lihat bahagian <strong>Kamus Santai: Istilah AI &amp; Tech</strong>! Ia terangkan Vibe Coding, Context Window, CLI, IDE, MCP, API, Git/Repo/Deploy, Frontend/Backend/Database, Localhost, Cloud, dan banyak lagi dalam bahasa harian.",
      linkText: "Pergi ke Kamus Istilah",
      href: "#jargon-notes"
    }
  }
];

function appendBotMsg(html, sender = "bot") {
  const box = document.getElementById("botMessages");
  if (!box) return;
  const div = document.createElement("div");
  div.className = `bot-msg ${sender === "user" ? "is-user" : "is-bot"}`;
  div.innerHTML = html;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function renderBotChips() {
  const chipsEl = document.getElementById("botChips");
  if (!chipsEl) return;
  const chips =
    currentLang === "bm"
      ? ["Apa itu Antigravity?", "AI terbaik untuk video?", "Permainan anak?", "Hubungi Edy"]
      : ["What is Antigravity?", "Best AI for video?", "Kids learning game?", "Contact Edy"];

  chipsEl.innerHTML = chips.map((c) => `<button type="button" class="bot-chip">${c}</button>`).join("");
  chipsEl.querySelectorAll(".bot-chip").forEach((btn) => {
    btn.addEventListener("click", () => handleBotQuery(btn.textContent));
  });
}

function handleBotQuery(rawText) {
  const query = rawText.trim();
  if (!query) return;

  appendBotMsg(query.replace(/</g, "&lt;"), "user");
  const lower = query.toLowerCase();

  const wantsContact = ["contact", "email", "hubungi", "emel", "tanya edy", "whatsapp", "pm", "human", "person"].some(
    (w) => lower.includes(w)
  );

  if (!wantsContact) {
    const match = BOT_KB.find((item) => item.keys.some((k) => lower.includes(k)));
    if (match) {
      const reply = match[currentLang];
      const targetAttr = reply.external ? 'target="_blank" rel="noopener noreferrer"' : "";
      appendBotMsg(
        `${reply.text}<br><a class="bot-msg-action" href="${reply.href}" ${targetAttr}>${reply.linkText}</a>`
      );
      return;
    }
  }

  const mailHref = `mailto:aisafetymy@gmail.com?subject=${encodeURIComponent("Question from AI Field Guide")}&body=${encodeURIComponent("Hi Edy,\n\n" + query)}`;
  const fallbackText =
    currentLang === "bm"
      ? `Soalan menarik untuk tanya saya terus! Klik butang di bawah untuk hantar e-mel ke <strong>aisafetymy@gmail.com</strong>.`
      : `That’s a great question to ask me directly! Click below to email me at <strong>aisafetymy@gmail.com</strong>.`;
  const btnLabel = currentLang === "bm" ? "E-mel Edy (aisafetymy@gmail.com)" : "Email Edy (aisafetymy@gmail.com)";

  appendBotMsg(`${fallbackText}<br><a class="bot-msg-action is-email" href="${mailHref}">${btnLabel}</a>`);
}

document.addEventListener("DOMContentLoaded", () => {
  // Language Switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Mobile Navigation Drawer
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // What is AI Mode Switcher
  const modeButtons = document.querySelectorAll(".mode-btn");
  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMode = btn.dataset.mode;
      modeButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderExplainer();
    });
  });

  // Big 4 Ecosystem Strength Highlighter
  const filterPills = document.querySelectorAll(".filter-pill");
  const ecoCards = document.querySelectorAll(".eco-card");
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const focus = pill.dataset.focus;
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      ecoCards.forEach((card) => {
        const strengths = (card.dataset.strengths || "").split(" ");
        card.classList.remove("is-dimmed", "is-highlighted");
        if (focus === "all") return;
        if (strengths.includes(focus)) {
          card.classList.add("is-highlighted");
        } else {
          card.classList.add("is-dimmed");
        }
      });
    });
  });

  // Specialist Toolkit Category Tabs
  const toolTabs = document.querySelectorAll(".tool-tab");
  const toolRows = document.querySelectorAll(".tool-row");
  toolTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.cat;
      toolTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      toolRows.forEach((row) => {
        row.hidden = cat !== "all" && row.dataset.cat !== cat;
      });
    });
  });

  // Use-Case Tracks Switcher handled dynamically inside renderTrack()

  // Interactive Goal Stack Finder
  const goalBtns = document.querySelectorAll(".goal-btn");
  goalBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentGoal = btn.dataset.goal;
      goalBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFinder();
    });
  });

  // Jargon Cheat Sheet Tabs & Search
  const jargonTabs = document.querySelectorAll(".jargon-tab");
  const jargonSearch = document.getElementById("jargonSearch");

  jargonTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentJargonCat = tab.dataset.jcat;
      jargonTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderJargon();
    });
  });

  if (jargonSearch) {
    jargonSearch.addEventListener("input", (e) => {
      currentJargonSearch = e.target.value;
      renderJargon();
    });
  }

  // Smooth Back-to-Top handler (sticky header #top alone won't scroll when sticky)
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Initial render (BM first)
  applyLanguage("bm");

  // Edy Bot Widget Controls
  const botWindow = document.getElementById("botWindow");
  const botLauncher = document.getElementById("botLauncher");
  const botCloseBtn = document.getElementById("botCloseBtn");
  const botForm = document.getElementById("botForm");
  const botInput = document.getElementById("botInput");
  const askMeBtn = document.getElementById("askMeBtn");
  let botGreeted = false;

  function openBot() {
    if (!botWindow || !botLauncher) return;
    botWindow.hidden = false;
    botLauncher.setAttribute("aria-expanded", "true");
    if (!botGreeted) {
      const greeting =
        currentLang === "bm"
          ? "Hai! Saya Edy. Tanya apa-apa tentang panduan AI ini, atau klik untuk e-mel saya di <strong>aisafetymy@gmail.com</strong>."
          : "Hi! I’m Edy. Ask me anything from this AI guide, or ask to email me directly at <strong>aisafetymy@gmail.com</strong>.";
      appendBotMsg(greeting);
      botGreeted = true;
    }
    if (botInput) botInput.focus();
  }

  function closeBot() {
    if (!botWindow || !botLauncher) return;
    botWindow.hidden = true;
    botLauncher.setAttribute("aria-expanded", "false");
  }

  if (botLauncher) {
    botLauncher.addEventListener("click", () => {
      if (botWindow.hidden) openBot();
      else closeBot();
    });
  }
  if (botCloseBtn) botCloseBtn.addEventListener("click", closeBot);
  if (askMeBtn) askMeBtn.addEventListener("click", openBot);

  if (botForm && botInput) {
    botForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = botInput.value;
      botInput.value = "";
      handleBotQuery(val);
    });
  }
});
