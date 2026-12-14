/* ============================================================================
   Akademik Məzmun Məlumatları (data.js)
   Dil: Akademik Azərbaycan dili
============================================================================ */

window.DECK_DATA = {
  timeline: [
    {
      year: "1936",
      shortTitle: "Alan Türinq",
      fullTitle: "Alan Türinq və Universal Hesablama Modeli",
      era: "classical",
      eraLabel: "Klassik Nəzəriyyə",
      summary:
        "Alan Türinq «On Computable Numbers» məqaləsində Türinq maşını riyazi modelini irəli sürdü. Bu model alqoritm, hesablanabilənlik və universal kompüter anlayışlarının nəzəri əsasını qoydu.",
      impact:
        "Bütün müasir klassik kompüterlər (smartfonlardan superkompüterlərə qədər) hesablama gücü baxımından Türinq maşınına ekvivalentdir."
    },
    {
      year: "1947",
      shortTitle: "Tranzistor",
      fullTitle: "Bell Laboratoriyasında Tranzistorun İxtirası",
      era: "classical",
      eraLabel: "Klassik Aparat",
      summary:
        "Con Bardin, Uolter Bratteyn və Uilyam Şokli ilk yarımkeçirici tranzistoru yaratdılar. Elektron lampaları əvəz edən tranzistorlar miniatürləşmə və inteqral sxem inqilabını başlatdı.",
      impact:
        "Mur qanunu boyunca milyardlarla tranzistorun bir çipə yerləşdirilməsini təmin etdi; lakin nanometr miqyasda kvant tunellənməsi yeni fiziki limit yaratdı."
    },
    {
      year: "1981–82",
      shortTitle: "Riçard Feynman",
      fullTitle: "Riçard Feynman: «Təbiət Klassik Deyil»",
      era: "quantum",
      eraLabel: "Kvant Konsepsiyası",
      summary:
        "Nobel mükafatçısı Riçard Feynman MIT konfransında (1981) və məşhur 1982 məqaləsində kvant mexaniki sistemlərin klassik kompüterlərdə eksponensial resurs tələb etdiyini göstərərək kvant simulyatoru ideyasını irəli sürdü.",
      impact:
        "«Təbiətin simulyasiyasını qurmaq istəyirsinizsə, onu kvant mexaniki edin» fikri kvant kompüter elminin rəsmi başlanğıc nöqtəsi sayılır."
    },
    {
      year: "1985",
      shortTitle: "Devid Doyç",
      fullTitle: "Devid Doyç və Universal Kvant Kompüteri",
      era: "quantum",
      eraLabel: "Kvant Nəzəriyyəsi",
      summary:
        "Oksford fiziki Devid Doyç Universal Kvant Türinq Maşını və kvant məntiq qapıları dövrəsi modelini formallaşdıraraq istənilən fiziki prosesi simulyasiya edə bilən kvant cihazı nəzəriyyəsini qurdu.",
      impact:
        "Kvant paralelizmi və kvant interferensiyasının ilk riyazi alqoritm nümunəsini (Doyç alqoritmi) təqdim etdi."
    },
    {
      year: "1994",
      shortTitle: "Peter Şor",
      fullTitle: "Peter Şor və Polinomial Faktorizasiya Alqoritmi",
      era: "quantum",
      eraLabel: "Alqoritmik Sıçrayış",
      summary:
        "Peter Şor böyük tam ədədlərin sadə vuruqlara ayrılması və diskret loqarifm məsələsi üçün polinomial zamanlı kvant alqoritmini kəşf etdi.",
      impact:
        "Kvant hesablamasını nəzəri maraqdan qlobal kibertəhlükəsizlik məsələsinə çevirdi: RSA və ECC kriptoqrafiyasına qarşı Post-Kvant Kriptoqrafiya (PQC) ehtiyacını doğurdu."
    },
    {
      year: "1996",
      shortTitle: "Lov Qrover",
      fullTitle: "Lov Qrover və Kvant Axtarış Alqoritmi",
      era: "quantum",
      eraLabel: "Alqoritmik Sıçrayış",
      summary:
        "Lov Qrover strukturlaşmamış N elementli fəzada axtarış məsələsini klassik O(N) əvəzinə O(√N) sorğu ilə həll edən amplitud gücləndirmə alqoritmini yaratdı.",
      impact:
        "Geniş spektrli axtarış və optimallaşdırma məsələlərində kvadratik sürətlənmə göstərdi və simmetrik şifrələmə (AES) üçün açar ölçülərinin 256-bitə qaldırılmasını əsaslandırdı."
    },
    {
      year: "2019",
      shortTitle: "Google Sycamore",
      fullTitle: "Google Eksperimental Kvant Üstünlüyü (Sycamore)",
      era: "quantum",
      eraLabel: "Eksperimental Mərhələ",
      summary:
        "Google AI Quantum komandası 53 aktiv superkeçirici kubitlik Sycamore prosessorunda təsadüfi kvant dövrəsi nümunələməsini (RCS) ~200 saniyədə icra etdiyini Nature jurnalında dərc etdi.",
      impact:
        "Praktiki faydalı məsələ olmasa da, laboratoriya şəraitində real kvant prosessorunun xüsusi tapşırıqda klassik superkompüterləri üstələyə bildiyini nümayiş etdirdi."
    }
  ],

  vonNeumann: {
    cu: {
      title: "CU — İdarəetmə Qurğusu (Control Unit)",
      latency: "1 takt (~0.25 ns @ 4 GHz)",
      desc: "Yaddaşdan proqram təlimatlarını ardıcıl oxuyur (Fetch), deşifrələyir (Decode) və icra üçün ALU, registrlər və yaddaş arasında sinxron idarəetmə siqnalları göndərir."
    },
    alu: {
      title: "ALU — Hesab-Məntiq Qurğusu (Arithmetic Logic Unit)",
      latency: "1–3 takt (~0.3–1 ns)",
      desc: "Milyonlarla məntiq qapısından (AND, OR, XOR, NAND) qurulmuşdur. İkili ədədlər üzərində toplama, çıxma, bit sürüşdürmə və məntiqi müqayisə əməliyyatlarını yerinə yetirir."
    },
    reg: {
      title: "CPU Registrləri (Registers)",
      latency: "< 0.3 ns · Bir neçə yüz bayt",
      desc: "Prosessorun nüvəsi daxilində yerləşən ən sürətli yaddaş yuvalarıdır. ALU-nun cari anda emal etdiyi operandları, ünvanları və status bayraqlarını saxlayır."
    },
    cache: {
      title: "Keş Yaddaş (L1 / L2 / L3 Cache · SRAM)",
      latency: "1–15 ns · KiB – MiB",
      desc: "CPU ilə RAM arasındakı sürət fərqini («Fon Neyman dar boğazı»nı) azaltmaq üçün tez-tez istifadə olunan təlimat və verilənləri prosessora yaxın saxlayır."
    },
    ram: {
      title: "RAM — Operativ Yaddaş (DRAM)",
      latency: "50–100 ns · 8 – 256+ GiB",
      desc: "Aktiv işləyən proqramların kodunu və verilənlərini birgə saxlayır (Fon Neyman prinsipi: «saxlanan proqram» konsepsiyası). Enerji kəsildikdə məzmunu silinir."
    },
    ssd: {
      title: "SSD / NVMe — Daimi Yaddaş (Flash)",
      latency: "20–100 µs · GiB – TiB",
      desc: "Əməliyyat sistemi, fayllar və verilənlər bazalarının uzunmüddətli, enerjidən asılı olmayan saxlanmasını təmin edir. Kvant sistemlərində belə sabit birbaşa kvant yaddaşı yoxdur."
    }
  },

  quantumGates: [
    {
      symbol: "X",
      type: "1-Kubit · Pauli-X",
      name: "Kvant NOT (Bit Çevirməsi)",
      desc: "Bloch sferasında X oxu ətrafında 180° (π) fırlanma icra edir. |0⟩ vəziyyətini |1⟩-ə, |1⟩-i isə |0⟩-a çevirir.",
      action: "X|0⟩ = |1⟩,  X|1⟩ = |0⟩"
    },
    {
      symbol: "Z",
      type: "1-Kubit · Pauli-Z",
      name: "Faza Çevirməsi (Phase Flip)",
      desc: "Z oxu ətrafında π fırlanma edir. |0⟩ dəyişmir, |1⟩ amplitudunun işarəsi mənfiyə çevrilir (interferensiya üçün kritikdir).",
      action: "Z|0⟩ = |0⟩,  Z|1⟩ = −|1⟩"
    },
    {
      symbol: "S",
      type: "1-Kubit · √Z",
      name: "S Faza Qapısı (π/2)",
      desc: "Z oxu ətrafında 90° (π/2) faza sürüşməsi yaradır. |1⟩ vəziyyətini i kompleks ədədinə vurur; Clifford qapı dəstinə daxildir.",
      action: "S|1⟩ = i|1⟩  (S² = Z)"
    },
    {
      symbol: "T",
      type: "1-Kubit · π/8",
      name: "T Qapısı (π/4 Faza)",
      desc: "Clifford qapıları ({H, S, CNOT}) təklikdə klassik kompüterlə simulyasiya oluna bilir. T qapısının əlavə edilməsi universal kvant hesablamasını təmin edir.",
      action: "T|1⟩ = e^(iπ/4)|1⟩  (T² = S)"
    },
    {
      symbol: "CCX",
      type: "3-Kubit · CCNOT",
      name: "Toffoli Qapısı",
      desc: "İki nəzarət kubiti (c₁, c₂) hər ikisi |1⟩ olduqda hədəf kubiti çevirir. Dönər (reversible) məntiqdə klassik NAND qapısının analoqu kimi universaldır.",
      action: "|a, b, c⟩ → |a, b, c ⊕ (a·b)⟩"
    }
  ],

  hardwarePlatforms: [
    {
      name: "Superkeçirici Kubitlər",
      subtitle: "Transmon · Cozefson Keçidləri",
      temp: "~10–20 mK",
      desc: "Alüminium/niobium əsaslı qeyri-xətti Cozefson keçidləri mikrodalğa impulsları ilə idarə olunur. Yarımmikron litografiya ilə istehsal edilə bilir.",
      specs: [
        ["Qapı sürəti", "Çox sürətli (20–100 ns)"],
        ["Koherentlik", "Orta (~100–500 µs)"],
        ["Liderlər", "IBM, Google, Rigetti"]
      ]
    },
    {
      name: "İon Tələləri (Trapped Ions)",
      subtitle: "Elektromaqnit Tələ + Lazer",
      temp: "Ultra-vakuum + Lazer soyutma",
      desc: "Yüklü atomlar (Yb⁺, Ca⁺) elektromaqnit sahəsində asılı saxlanılır. Təbii olaraq identik kubitlər, çox yüksək dəqiqlik (fidelity) və tam əlaqəlilik təklif edir.",
      specs: [
        ["Qapı sürəti", "Nisbətən yavaş (10–200 µs)"],
        ["Əlaqəlilik", "Tam (All-to-All)"],
        ["Liderlər", "Quantinuum, IonQ"]
      ]
    },
    {
      name: "Neytral Atomlar (Ridberq)",
      subtitle: "Optik Maşalar (Optical Tweezers)",
      temp: "µK (Lazer soyutma)",
      desc: "Lazer şüaları ilə 2D/3D massivlərdə düzülən neytral atomlar Ridberq vəziyyətinə həyəcanlandırılaraq dolaşıqlıq yaradır. Hesablama zamanı atomlar fiziki olaraq daşına bilir.",
      specs: [
        ["Miqyaslama", "Yüzlərlə–minlərlə atom"],
        ["Topologiya", "Dinamik dəyişən"],
        ["Liderlər", "QuEra, Pasqal, Atom Computing"]
      ]
    },
    {
      name: "Fotonik Sistemlər",
      subtitle: "İşıq Kvantları · Optik Çiplər",
      temp: "Otaq temperaturu (detektor kriogen)",
      desc: "İnformasiya fotonların polyarizasiyası və ya zaman/yol rejimlərində kodlanır. Dekoherensiyaya çox davamlıdır və mövcud fiber-optik şəbəkələrlə uyğundur.",
      specs: [
        ["Əsas üstünlük", "Ətraf səs-küyə davamlılıq"],
        ["Əsas çətinlik", "Foton itkisi, 2-kubit qapısı"],
        ["Liderlər", "PsiQuantum, Xanadu"]
      ]
    },
    {
      name: "Spin Kubitləri (Silikon)",
      subtitle: "Kvant Nöqtələri · Elektron Spini",
      temp: "~100 mK – 1 K",
      desc: "Silikon yarımkeçirici kvant nöqtələrində tək elektronun spin vəziyyətindən istifadə edir. Mövcud CMOS fabrik infrastrukturundan faydalanma və yüksək sıxlıq potensialına malikdir.",
      specs: [
        ["Fiziki ölçü", "Çox kiçik (~50–100 nm)"],
        ["Üstünlük", "CMOS inteqrasiya potensialı"],
        ["Liderlər", "Intel, Diraq, QuTech"]
      ]
    },
    {
      name: "Topoloji Yanaşma",
      subtitle: "Mayorana Kvazizərrəcikləri",
      temp: "~10 mK",
      desc: "Kvant informasiyasını qlobal topoloji xassələrdə qoruyaraq lokal səs-küyə qarşı təbii aparat müdafiəsi yaratmağı hədəfləyir. Hələ aktiv elmi-eksperimental tədqiqat mərhələsindədir.",
      specs: [
        ["Potensial", "Çox aşağı xəta dərəcəsi"],
        ["Status", "Erkən tədqiqat / prototip"],
        ["Lider", "Microsoft Quantum"]
      ]
    }
  ],

  complexityClasses: {
    P: {
      title: "P — Polinomial Zaman (Deterministik Klassik)",
      desc: "Deterministik klassik kompüterdə giriş ölçüsünə görə polinomial vaxtda (O(nᵏ)) səmərəli həll edilən məsələlər. Nümunələr: çeşidləmə, ən qısa yol (Dijkstra), sadəlik testi (AKS)."
    },
    BPP: {
      title: "BPP — Məhdud Xətalı Ehtimalı Polinomial Zaman",
      desc: "Təsadüfi ədədlərdən istifadə edən klassik kompüterdə polinomial vaxtda ≥2/3 ehtimalla düzgün həll olunan məsələlər. Ehtimal olunur ki, P = BPP."
    },
    BQP: {
      title: "BQP — Məhdud Xətalı Kvant Polinomial Zamanı",
      desc: "Universal kvant kompüterində polinomial sayda qapı ilə ≥2/3 ehtimalla həll olunan məsələlər. P ⊆ BPP ⊆ BQP ⊆ PSPACE. Tam ədədlərin faktorizasiyası (Şor) və kvant sistem simulyasiyası BQP-dədir."
    },
    NP: {
      title: "NP — Qeyri-deterministik Polinomial Zaman",
      desc: "Verilmiş namizəd həllin düzgünlüyünü klassik kompüterdə polinomial vaxtda yoxlamaq mümkün olan məsələlər (məs., faktorizasiya, Sudoku, SAT)."
    },
    NPC: {
      title: "NP-Tam (NP-Complete)",
      desc: "NP sinfinin ən çətin məsələləri (SAT, Səyyar Satıcı). Müasir elmi konsensusa görə NP-tam məsələlər BQP-yə daxil deyil — yəni kvant kompüterləri də onları polinomial vaxtda həll edə bilmir (yalnız Qroverlə kvadratik sürətlənmə mümkündür)."
    }
  },

  comparisonRows: [
    {
      criterion: "1. İnformasiya",
      category: "fundamentals",
      catLabel: "Əsaslar",
      classical: "Bit: yalnız 0 və ya 1 diskret vəziyyəti. n bit eyni anda yalnız 1 klassik kombinasiyanı ifadə edir.",
      quantum: "Kubit: |ψ⟩ = α|0⟩ + β|1⟩ kompleks amplitudlu superpozisiya. n kubit 2ⁿ ölçülü kompleks Hilbert fəzasında işləyir.",
      insight: "2ⁿ amplitud eyni anda 2ⁿ məlumatı oxumaq demək deyil; ölçmə yenə yalnız n klassik bit qaytarır. Güc interferensiyadadır."
    },
    {
      criterion: "2. Əməliyyat",
      category: "fundamentals",
      catLabel: "Əsaslar",
      classical: "Deterministik Bul məntiq qapıları (AND, OR, XOR, NAND). Əməliyyatların əksəriyyəti dönməzdir (informasiya silinə bilər).",
      quantum: "Unitar (dönər) xətti matrislər (H, X, Z, T, CNOT). Ölçmə istisna olmaqla bütün kvant təkamülü riyazi olaraq dönərdir (U†U = I).",
      insight: "Unitarlıq normallaşdırmanı (|α|² + |β|² = 1) qoruyur və amplitudların faza vasitəsilə bir-birini gücləndirməsini və ya ləğv etməsini təmin edir."
    },
    {
      criterion: "3. Nəticə",
      category: "fundamentals",
      catLabel: "Əsaslar",
      classical: "Tam deterministik: eyni proqram və giriş 100% eyni nəticəni verir (tək icra kifayətdir).",
      quantum: "Ehtimalı (stoxastik): ölçmə Born qaydasına görə kollaps yaradır. Etibarlı cavab üçün dövrə yüzlərlə–minlərlə dəfə (shots) təkrarlanır.",
      insight: "Kvant alqoritmlərinin məqsədi doğru cavabın ölçülmə ehtimalını 1-ə yaxınlaşdırmaqdır (BQP tərifində ≥ 2/3)."
    },
    {
      criterion: "4. Yaddaş",
      category: "hardware",
      catLabel: "Aparat & Fizika",
      classical: "İyerarxik və sabit yaddaş (Registr → Keş → RAM → SSD). Məlumat sərbəst kopyalana və illərlə saxlana bilər.",
      quantum: "Çox qısaömürlü koherent vəziyyət (µs–ms). Klonlaşdırmama teoreminə görə naməlum kvant vəziyyəti kopyalanmır; klassik RAM idarəetməsi tələb olunur.",
      insight: "Praktiki, sürətli və böyük həcmli QRAM (Kvant RAM) hələ açıq mühəndislik problemidir."
    },
    {
      criterion: "5. Etibarlılıq",
      category: "hardware",
      catLabel: "Aparat & Fizika",
      classical: "Çox yüksək etibarlılıq: tranzistor xəta ehtimalı < 10⁻¹⁵; sadə ECC yaddaş tam kifayət edir.",
      quantum: "Həssas və səs-küylü: 2-kubit qapı xətaları ~10⁻³–10⁻², dekoherensiya yüksəkdir. 1 məntiqi kubit üçün 100–1000 fiziki kubit (QEC) lazımdır.",
      insight: "Xəta korreksiyası (Surface Code / qLDPC) NISQ-dən xətaya davamlı dövrə keçidin əsas açarıdır."
    },
    {
      criterion: "6. Mühit",
      category: "hardware",
      catLabel: "Aparat & Fizika",
      classical: "Otaq temperaturu, hava/maye soyutma. Cib telefonlarından peyklərə qədər portativ və kütləvi istifadə.",
      quantum: "Ekstremal izolyasiya: ~10–20 mK seyreltmə soyuducuları (kosmosdan soyuq), ultra-vakuum, maqnit ekranlama və ya həssas lazer optikası.",
      insight: "Buna görə yaxın onilliklərdə kvant kompüterləri fərdi noutbuklara deyil, bulud data-mərkəzlərinə inteqrasiya olunacaq."
    },
    {
      criterion: "7. Proqramlar",
      category: "scale",
      catLabel: "Proqram & Miqyas",
      classical: "Ümumi təyinatlı: ƏS, veb, verilənlər bazaları, video/qrafika, süni intellekt təlimi, mühəndislik CAD.",
      quantum: "İxtisaslaşmış elmi alt-məsələlər: kvant kimyası, material simulyasiyası, faktorizasiya (Şor), bəzi optimallaşdırma və xətti sistemlər.",
      insight: "Gündəlik proqramlarda (məs. mətn redaktoru, SQL) kvant kompüterinin heç bir üstünlüyü yoxdur."
    },
    {
      criterion: "8. Miqyaslama",
      category: "scale",
      catLabel: "Proqram & Miqyas",
      classical: "Yetkin CMOS ekosistemi (100+ milyard tranzistor/çip), lakin atom miqyasında fiziki limitlərə və kvant simulyasiyasında eksponensial divara dirənir.",
      quantum: "Hər əlavə kubit vəziyyət fəzasını 2 dəfə artırır, lakin kubitlər arası kross-talk, idarəetmə kabelləri və modul birləşməsi ciddi mühəndislik maneəsidir.",
      insight: "40–50 kubitlik tam vəziyyət vektoru artıq ən böyük klassik superkompüterlərin RAM tutumunu aşır."
    },
    {
      criterion: "9. Enerji",
      category: "scale",
      catLabel: "Proqram & Miqyas",
      classical: "Fərdi cihazlarda vatlarla, böyük superkompüter və AI data-mərkəzlərində isə onlarla Meqavat (MW) enerji sərfiyyatı.",
      quantum: "Superkeçirici çipin özü mikrovatlarla işləsə də, kriogen soyutma və klassik nəzarət elektronikası sabit ~15–25 kVt tələb edir (bəzi ağır kvant məsələlərində eksponensial enerji qənaəti potensialı).",
      insight: "Enerji üstünlüyü yalnız klassik superkompüterin həftələrlə/illərlə həll edə bilmədiyi xüsusi kvant problemlərində ortaya çıxır."
    }
  ],

  glossary: [
    {
      term: "Kubit",
      en: "Qubit",
      def: "Kvant informasiyasının əsas vahidi. İki-səviyyəli kvant sisteminin |0⟩ və |1⟩ baza vəziyyətlərinin kompleks superpozisiyası: |ψ⟩ = α|0⟩ + β|1⟩."
    },
    {
      term: "Amplitud",
      en: "Probability Amplitude",
      def: "Kvant vəziyyətində hər baza vektorunun qarşısındakı kompleks əmsal (α, β ∈ ℂ). Onun modulunun kvadratı (|α|²) ölçmə ehtimalını verir, fazası isə interferensiyanı idarə edir."
    },
    {
      term: "Oracle",
      en: "Quantum Oracle",
      def: "Alqoritmlərdə (məs. Qrover) hədəf elementi tanıyan və onun amplitudunun işarəsini (fazasını) çevirən «qara qutu» unitar kvant alt-dövrəsi."
    },
    {
      term: "Koherentlik",
      en: "Coherence (T₁, T₂)",
      def: "Kubitlərin superpozisiya və nisbi faza münasibətlərini ətraf mühit səs-küyünə qarşı qoruya bildiyi müddət. Hesablama bu müddət bitmədən tamamlanmalıdır."
    },
    {
      term: "Fidelity",
      en: "Gate / State Fidelity",
      def: "Real fiziki cihazda alınan kvant vəziyyətinin və ya qapı əməliyyatının ideal riyazi hədəfə nə qədər yaxın olduğunu ölçən göstərici (0 ilə 1 və ya 0%–100% arası)."
    },
    {
      term: "Superpozisiya",
      en: "Superposition",
      def: "Kvant sisteminin eyni anda bir neçə baza vəziyyətinin kompleks xətti kombinasiyasında olması xassəsi."
    },
    {
      term: "Dolaşıqlıq",
      en: "Entanglement",
      def: "İki və ya daha çox kubitin elə korrelyasiyalı kvant vəziyyəti ki, birinin ölçülməsi digərinin statistikasını dərhal təyin edir (lakin işıqdan sürətli rabitə yaratmır)."
    },
    {
      term: "Dekoherensiya",
      en: "Decoherence",
      def: "İstilik, elektromaqnit radiasiya və digər mühit təsirləri nəticəsində kvant superpozisiyası və faza informasiyasının itirilməsi prosesi."
    },
    {
      term: "NISQ",
      en: "Noisy Intermediate-Scale Quantum",
      def: "Con Preskill tərəfindən adlandırılmış müasir dövr: 50–1000+ səs-küylü fiziki kubitə malik, tam xəta korreksiyası olmayan kvant prosessorları mərhələsi."
    },
    {
      term: "Səth Kodu",
      en: "Surface Code",
      def: "2D kubit şəbəkəsində qonşu qarşılıqlı təsirlər və stabilizator ölçmələri ilə xətaları aşkar edən ən geniş yayılmış kvant xəta korreksiyası sxemi."
    },
    {
      term: "Məntiqi Kubit",
      en: "Logical Qubit",
      def: "Kvant xəta korreksiyası kodu vasitəsilə onlarla–minlərlə fiziki kubitin birləşdirilməsindən yaradılan, səs-küyə davamlı etibarlı virtual kubit."
    },
    {
      term: "Post-Kvant Kriptoqrafiya",
      en: "PQC (NIST 2024)",
      def: "Klassik kompüterlərdə işləyən, lakin həm klassik, həm də kvant alqoritmlərinə (Şor) qarşı davamlı riyazi şifrələmə standartları (ML-KEM, ML-DSA, SLH-DSA)."
    }
  ],

  rawQiskitCode: `# Qiskit ilə 2-kubitlik Bell dolaşıq vəziyyətinin yaradılması və ölçülməsi
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

# 1. 2 kvant kubiti və 2 klassik bitdən ibarət dövrə yaradılır
qc = QuantumCircuit(2, 2)

# 2. q0 kubitinə Hadamard (H) qapısı: |00⟩ → (|00⟩ + |10⟩) / √2
qc.h(0)

# 3. CNOT qapısı (nəzarət: q0, hədəf: q1): |Φ+⟩ = (|00⟩ + |11⟩) / √2
qc.cx(0, 1)

# 4. Kvant vəziyyətini klassik bitlərə ölç
qc.measure([0, 1], [0, 1])

# 5. Lokal kvant simulyatorunda 1024 dəfə icra et
simulator = AerSimulator()
job = simulator.run(qc, shots=1024)
counts = job.result().get_counts()

print("Bell vəziyyəti ölçmə nəticələri:", counts)`
};
