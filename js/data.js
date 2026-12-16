/* ============================================================================
   Təqdimat Məlumatları (data.js)
   Dil: Sadə, anlaşıqlı Azərbaycan dili + gündəlik həyat bənzətmələri
============================================================================ */

window.DECK_DATA = {
  timeline: [
    {
      year: "1936",
      shortTitle: "Alan Türinq",
      fullTitle: "Alan Türinq — Müasir Kompüterin İdeyası",
      era: "classical",
      eraLabel: "Klassik Başlanğıc",
      summary:
        "Riyaziyyatçı Alan Türinq kağız üzərində istənilən hesablamanı addım-addım yerinə yetirə bilən sadə bir maşın (Türinq maşını) ideyasını yaratdı.",
      impact:
        "Bu gün cibimizdəki telefonlardan ən böyük serverlərə qədər bütün adi kompüterlər məhz bu prinsip əsasında işləyir."
    },
    {
      year: "1947",
      shortTitle: "Tranzistor",
      fullTitle: "Tranzistorun İxtirası — Kiçik Elektron Açar",
      era: "classical",
      eraLabel: "Klassik Aparat",
      summary:
        "Bell Laboratoriyasında alimlər böyük şüşə lampaları əvəz edən kiçik yarımkeçirici açar — tranzistoru icad etdilər.",
      impact:
        "Tranzistorlar sayəsində otaq boyda kompüterlər cibimizə sığdı. Amma indi o qədər kiçiliblər ki, atom ölçüsünə çatanda fiziki sərhədlərə dirənirlər."
    },
    {
      year: "1981–82",
      shortTitle: "Riçard Feynman",
      fullTitle: "Riçard Feynman: «Təbiəti Anlamaq Üçün Kvant Kompüteri Lazımdır»",
      era: "quantum",
      eraLabel: "Kvant İdeyası",
      summary:
        "Nobel mükafatlı fizik Riçard Feynman gördü ki, adi kompüterlər atom və molekulların davranışını hesablamaqda çox çətinlik çəkir.",
      impact:
        "«Təbiət kvant qanunları ilə işləyirsə, onu hesablayan kompüter də kvant olmalıdır» fikri kvant kompüter elmini başlatdı."
    },
    {
      year: "1985",
      shortTitle: "Devid Doyç",
      fullTitle: "Devid Doyç — İlk Kvant Kompüteri Planı",
      era: "quantum",
      eraLabel: "Kvant Modeli",
      summary:
        "Fizik Devid Doyç kvant kompüterinin nəzəri iş sxemini və kubitlər üzərində işləyən ilk sadə kvant alqoritmini təqdim etdi.",
      impact:
        "Kvant kompüterinin yalnız molekullar üçün deyil, bir çox müxtəlif məsələlər üçün qurula biləcəyini sübut etdi."
    },
    {
      year: "1994",
      shortTitle: "Peter Şor",
      fullTitle: "Peter Şor — Şifrələri Sındıran Alqoritm",
      era: "quantum",
      eraLabel: "Böyük Sıçrayış",
      summary:
        "Peter Şor çox böyük ədədləri sadə vuruqlara (məsələn, 15 = 3 × 5 kimi, amma yüzlərlə rəqəmli ədədləri) olduqca sürətli ayıran kvant alqoritmi tapdı.",
      impact:
        "Bütün dünya internet şifrələməsini (RSA) yenidən düşünməyə başladı və kvanta davamlı yeni təhlükəsizlik standartlarının yaradılmasına təkan verdi."
    },
    {
      year: "1996",
      shortTitle: "Lov Qrover",
      fullTitle: "Lov Qrover — Qarışıq Siyahıda Sürətli Axtarış",
      era: "quantum",
      eraLabel: "Böyük Sıçrayış",
      summary:
        "Lov Qrover sıralanmamış böyük bir bazada (məsələn, 10,000 səhifəlik qarışıq kitabda) axtarılan məlumatı adi üsuldan qat-qat az addımda tapan üsul yaratdı.",
      impact:
        "Axtarış və optimallaşdırma məsələlərində kvant üstünlüyünü hamının başa düşəcəyi sadə formada göstərdi."
    },
    {
      year: "2019",
      shortTitle: "Google Sycamore",
      fullTitle: "Google Sycamore — İlk Real Sınaq Rekordu",
      era: "quantum",
      eraLabel: "Real Cihazlar",
      summary:
        "Google komandası 53 kubitlik real kvant prosessorunda xüsusi bir hesablamanı cəmi 200 saniyəyə yerinə yetirdi.",
      impact:
        "Bu hələ gündəlik məsələ olmasa da, kvant kompüterlərinin artıq nəzəriyyədən çıxıb real laboratoriyalarda işlədiyini sübut etdi."
    }
  ],

  vonNeumann: {
    cu: {
      title: "CU — İdarəetmə Qurğusu (Ofisin Rəhbəri)",
      latency: "Saniyənin milyardda biri (~0.25 ns)",
      desc: "Proqramın əmrlərini növbə ilə oxuyur və digər hissələrə «indi topla», «indi yaddaşdan götür» kimi göstərişlər verir. Mətbəxdə işləri bölüşdürən baş aşpaz kimidir."
    },
    alu: {
      title: "ALU — Hesab-Məntiq Qurğusu (Əsas Usta)",
      latency: "Çox sürətli (~0.3–1 ns)",
      desc: "Bütün riyazi hesablamaları (toplama, çıxma) və müqayisələri (böyükdür/kiçikdir) yerinə yetirir. İçərisində milyonlarla sadə məntiq qapısı (AND, OR, XOR) işləyir."
    },
    reg: {
      title: "Registrlər (Əlinin Altındakı Qeyd Kağızı)",
      latency: "Ən sürətli (< 0.3 ns)",
      desc: "Prosessorun düz içində olan ən sürətli, amma çox kiçik yaddaşdır. Hal-hazırda üzərində işlənilən rəqəmlər saniyəlik olaraq burada saxlanılır."
    },
    cache: {
      title: "Keş Yaddaş — L1/L2/L3 (İş Masası)",
      latency: "Çox sürətli (1–15 ns)",
      desc: "Tez-tez lazım olan məlumatları prosessorun düz yanında saxlayır ki, hər dəfə uzaqdakı RAM-a gedib vaxt itirməsin."
    },
    ram: {
      title: "RAM — Operativ Yaddaş (Açıq Rəf)",
      latency: "Orta sürət (50–100 ns)",
      desc: "Hazırda açıq olan proqramların və oyunların işlədiyi yerdir. Kompüteri söndürəndə (elektrik kəsiləndə) buradakı məlumatlar silinir."
    },
    ssd: {
      title: "SSD / Disk — Daimi Yaddaş (Böyük Anbar)",
      latency: "Nisbətən yavaş (20–100 µs)",
      desc: "Şəkillər, sənədlər və proqramlar burada illərlə qalır. Maraqlı fərq: kvant kompüterlərində kubitləri uzun müddət saxlayan belə bir «kvant SSD» hələ mövcud deyil."
    }
  },

  hardwarePlatforms: [
    {
      name: "Superkeçirici Çiplər",
      subtitle: "Ən Məşhur Yanaşma",
      temp: "-273°C (Kosmosdan soyuq)",
      desc: "Xüsusi soyuducularda sıfıra yaxın temperaturda işləyən mikroçiplərdir. Adi çip texnologiyasına bənzər üsulla hazırlanır və çox sürətli əməliyyat aparır.",
      specs: [
        ["Üstünlük", "Çox sürətli işləmə"],
        ["Çətinlik", "Nəhəng soyuducu tələb edir"],
        ["Kimlər istifadə edir", "IBM, Google"]
      ]
    },
    {
      name: "İon Tələləri (Atomlar)",
      subtitle: "Lazerlə İdarə Olunan Atomlar",
      temp: "Vakuum + Lazer",
      desc: "Tək-tək yüklü atomlar havada elektromaqnit sahəsində saxlanılır və lazer şüaları ilə idarə olunur. Kubitləri çox dəqiq və az xətalı olur.",
      specs: [
        ["Üstünlük", "Çox yüksək dəqiqlik"],
        ["Çətinlik", "Əməliyyatlar nisbətən yavaşdır"],
        ["Kimlər istifadə edir", "IonQ, Quantinuum"]
      ]
    },
    {
      name: "Fotonik (İşıq) Sistemlər",
      subtitle: "İşıq Zərrəcikləri (Fotonlar)",
      temp: "Otaq temperaturuna yaxın",
      desc: "Məlumatı atomlar əvəzinə işıq zərrəciklərində (fotonlarda) daşıyır. Mövcud fiber-optik internet kabelləri ilə uyğun işləyə bilir.",
      specs: [
        ["Üstünlük", "Ətraf səs-küyə davamlıdır"],
        ["Çətinlik", "İşıq zərrəciklərini itirməmək çətindir"],
        ["Kimlər istifadə edir", "Xanadu, PsiQuantum"]
      ]
    },
    {
      name: "Silikon Spin Kubitləri",
      subtitle: "Adi Çip Materialında Kubit",
      temp: "Çox soyuq (~-272°C)",
      desc: "Müasir prosessorların hazırlandığı silikondan istifadə edir və tək bir elektronun fırlanma (spin) istiqamətini kubit kimi işlədir.",
      specs: [
        ["Üstünlük", "Çox kiçikdir, milyonlarla yerləşə bilər"],
        ["Çətinlik", "Hələ inkişaf mərhələsindədir"],
        ["Kimlər istifadə edir", "Intel, QuTech"]
      ]
    }
  ],

  comparisonRows: [
    {
      criterion: "1. Əsas Vahid",
      category: "fundamentals",
      catLabel: "Əsaslar",
      classical: "Bit: ya 0, ya 1. Masa üstündə duran qəpik kimi — yalnız bir üzü görünür.",
      quantum: "Kubit: fırlanan qəpik kimi ölçülənə qədər 0 və 1-in hər ikisinin ehtimalını daşıyır (Superpozisiya).",
      insight: "10 kubit eyni anda 1,024 kombinasiyanın ehtimalını idarə edə bilər, amma ölçəndə yenə tək bir 10-bitlik cavab oxunur."
    },
    {
      criterion: "2. İşləmə Üsulu",
      category: "fundamentals",
      catLabel: "Əsaslar",
      classical: "Addım-addım işıq açarları (AND, OR, XOR) ilə qəti qaydalar üzrə hesablayır.",
      quantum: "Dalğalar kimi işləyən kvant qapıları ilə doğru cavabları gücləndirir, yanlışları söndürür (İnterferensiya).",
      insight: "Kvant kompüterinin sirri «hər şeyi eyni anda yoxlamaq» deyil, yanlış cavabların dalğalarını bir-birinə söndürtməkdir."
    },
    {
      criterion: "3. Nəticənin Dəqiqliyi",
      category: "fundamentals",
      catLabel: "Əsaslar",
      classical: "100% qəti nəticə: proqramı 1 dəfə işlətsəniz kifayətdir, həmişə eyni cavab çıxır.",
      quantum: "Ehtimallı nəticə: cavab təsadüfilik daşıdığı üçün proqram 1000 dəfə işlədilir və ən çox çıxan cavab götürülür.",
      insight: "Məhz buna görə interaktiv sınaqlarda «1024 dəfə ölç» (shots) düyməsindən istifadə edirik."
    },
    {
      criterion: "4. Yaddaş və Kopyalama",
      category: "hardware",
      catLabel: "Aparat & Fizika",
      classical: "RAM və SSD-də illərlə saxlanır; istənilən faylı saniyədə min dəfə kopyalamaq (Ctrl+C) olur.",
      quantum: "Kubitlər saniyənin mində birində məlumatı itirir və naməlum kvant vəziyyətini kopyalamaq fiziki olaraq mümkün deyil.",
      insight: "Kopyalamağın mümkünsüz olması yaddaş üçün çətinlikdir, amma gizli məlumatı dinləmədən qorumaq üçün üstünlükdür."
    },
    {
      criterion: "5. Xəta və Etibarlılıq",
      category: "hardware",
      catLabel: "Aparat & Fizika",
      classical: "Çox etibarlıdır — trilyonlarla əməliyyatda demək olar heç xəta olmur.",
      quantum: "Çox həssasdır — ən kiçik istilik və ya titrəyiş xəta yaradır. 1 etibarlı kubit üçün 100–1000 fiziki kubit lazımdır.",
      insight: "Bugünkü mərhələyə NISQ (səs-küylü orta ölçülü kvant cihazları) deyilir."
    },
    {
      criterion: "6. İşləmə Mühiti",
      category: "hardware",
      catLabel: "Aparat & Fizika",
      classical: "Otaq temperaturunda, cibimizdə, masamızda rahat işləyir.",
      quantum: "Xüsusi laboratoriyalarda -273°C soyuducular və ya lazerli vakuum kameraları tələb edir.",
      insight: "Buna görə «kvant noutbuk» olmayacaq — kvant cihazlarına bulud (internet) üzərindən qoşulacağıq."
    },
    {
      criterion: "7. Harada Güclüdür?",
      category: "scale",
      catLabel: "İstifadə & Güc",
      classical: "Gündəlik hər işdə: telefonlar, oyunlar, veb saytlar, Word/Excel, video, adi süni intellekt.",
      quantum: "Yalnız xüsusi çətin elmi işlərdə: yeni dərman və batareya kəşfi, böyük şifrələrin təhlili, mürəkkəb optimallaşdırma.",
      insight: "YouTube izləmək və ya mətn yazmaq üçün kvant kompüterinin heç bir faydası yoxdur."
    },
    {
      criterion: "8. Böyümə Sürəti",
      category: "scale",
      catLabel: "İstifadə & Güc",
      classical: "Hər yeni bit yaddaşı sadəcə +1 artırır; 50 kubitlik sistemi təqlid etməyə adi kompüterin RAM-ı çatmır.",
      quantum: "Hər əlavə 1 kubit vəziyyət imkanını 2 DƏFƏ artırır (2ⁿ), amma yüzlərlə kubiti bir arada sakit saxlamaq çətindir.",
      insight: "30 kubit ≈ 16 GB RAM (güclü noutbuk), 50 kubit isə 16 Petabayt RAM tələb edir!"
    },
    {
      criterion: "9. Enerji Sərfiyyatı",
      category: "scale",
      catLabel: "İstifadə & Güc",
      classical: "Noutbukda az (30–60 Vt), amma nəhəng superkompüter mərkəzlərində çox böyük enerji (Meqavatlar) sərf edir.",
      quantum: "Çipin özü az enerji işlətsə də, soyuducular sabit ~20 kVt işlədir; lakin çox ağır elmi hesablamalarda enerji qənaəti vəd edir.",
      insight: "Adi superkompüterin aylarla işləyəcəyi molekulyar hesablamanı kvant prosessoru dəqiqələrdə bitirə bilər."
    }
  ],

  glossary: [
    {
      term: "Bit",
      en: "Classical Bit",
      def: "Adi kompüterin ən kiçik məlumat vahidi. İşıq açarı kimi yalnız 0 (sönülü) və ya 1 (yanılı) ola bilər."
    },
    {
      term: "Kubit",
      en: "Qubit",
      def: "Kvant kompüterinin əsas vahidi. Fırlanan qəpik kimi ölçülənə qədər 0 və 1-in hər ikisinin ehtimalını daşıya bilir."
    },
    {
      term: "Superpozisiya",
      en: "Superposition",
      def: "Kubitin ölçmədən əvvəl 0 və 1 vəziyyətlərinin qarışığında olması halı. Ölçən kimi yalnız bir cavaba (0 və ya 1) düşür."
    },
    {
      term: "Dolaşıqlıq",
      en: "Entanglement",
      def: "İki kubitin bir cüt ayaqqabı kimi bir-birinə bağlı olması: birini ölçüb 0 görən kimi, o birinin də nəticəsi dərhal bəlli olur."
    },
    {
      term: "İnterferensiya",
      en: "Interference",
      def: "Kvant dalğalarının üst-üstə düşərək doğru cavabın ehtimalını gücləndirməsi, yanlış cavabları isə söndürməsi."
    },
    {
      term: "Dekoherensiya",
      en: "Decoherence",
      def: "Ətraf mühitin istiliyi və səs-küyü ucbatından kubitin kvant xassəsini itirməsi (isti otaqda buzun əriməsi kimi)."
    },
    {
      term: "Shots (Ölçmə sayı)",
      en: "Measurement Shots",
      def: "Kvant cavabı ehtimallı olduğu üçün eyni proqramın yüzlərlə dəfə (məsələn, 1024 dəfə) təkrar işlədilməsi."
    },
    {
      term: "NISQ Dövrü",
      en: "Noisy Intermediate-Scale Quantum",
      def: "Hazırda yaşadığımız mərhələ: 50–1000 kubitlik real kvant cihazları var, amma hələ səs-küylü və xətalıdırlar."
    },
    {
      term: "PQC (Post-Kvant Şifrələmə)",
      en: "Post-Quantum Cryptography",
      def: "Adi kompüterlərdə işləyən, amma gələcəyin kvant kompüterlərinin belə sındıra bilməyəcəyi yeni təhlükəsizlik kilidləri (NIST 2024)."
    },
    {
      term: "Hibrid Hesablama",
      en: "Hybrid CPU + QPU",
      def: "Gündəlik işləri adi prosessorun (CPU), ən çətin elmi hissələri isə kvant prosessorunun (QPU) birlikdə görməsi."
    }
  ],

  rawQiskitCode: `# Python (Qiskit) ilə 2 kubiti bir-birinə dolaşdırmaq (Bell vəziyyəti)
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

# 1. 2 kubit və nəticəni yazmaq üçün 2 adi bit yaradırıq
qc = QuantumCircuit(2, 2)

# 2. Birinci kubiti "fırlanan qəpik" (superpozisiya) halına gətiririk
qc.h(0)

# 3. İki kubiti bir-birinə bağlayırıq (dolaşıqlıq - CNOT qapısı)
qc.cx(0, 1)

# 4. Kubitləri ölçüb nəticəni adi bitlərə yazırıq
qc.measure([0, 1], [0, 1])

# 5. Proqramı simulyatorda 1024 dəfə sınaqdan keçiririk
simulator = AerSimulator()
job = simulator.run(qc, shots=1024)
counts = job.result().get_counts()

print("1024 ölçmənin nəticəsi:", counts)`
};
