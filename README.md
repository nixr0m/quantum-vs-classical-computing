# Kvant və Klassik Hesablama Sistemlərinin Müqayisəli Təhlili
## Comparative Analysis of Quantum and Classical Computing Systems

<p align="center">
  <a href="#azərbaycan-dili">🇦🇿 Azərbaycan dili</a> •
  <a href="#english">🇬🇧 English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JavaScript" />
  <img src="https://img.shields.io/badge/KaTeX-329895?style=for-the-badge&logo=latex&logoColor=white" alt="KaTeX" />
</p>

---

<a id="azərbaycan-dili"></a>

## 🇦🇿 Azərbaycan dili

### Layihə haqqında

Bu interaktiv veb-təqdimat **Bakı Mühəndislik Universiteti (BMU)**, **Kompüter mühəndisliyi** ixtisası üzrə **I kurs**, **"İnformatika və kompüter mühəndisliyi"** fənni çərçivəsində hazırlanmış **sərbəst iş** layihəsidir.

Layihə klassik və kvant hesablama sistemlərinin nəzəri əsaslarını, arxitektura fərqlərini, fiziki reallaşdırma üsullarını, əsas alqoritmlərini və tətbiq sahələrini interaktiv simulyatorlar və riyazi vizuallaşdırmalar vasitəsilə müqayisəli şəkildə təqdim edir.

### Müəlliflər

- **İlkin Əliyev**
- **Heydərli Murad**
- **Yusif Ələkbərzadə**

### Layihənin Əsas Bölmələri

Təqdimat 10 strukturlaşdırılmış bölmədən ibarətdir (həm slayd, həm də məqalə rejimində oxuna bilər):

1. **Giriş və Tarixi Xronologiya** — Hesablama elminin təkamülü (1936–2019) və əsas tezis.
2. **Klassik Hesablama & Qapılar** — Bit/Bayt, CMOS tranzistorlar, Bul cəbri, Fon Neyman arxitekturası və məntiq qapıları.
3. **Kubit & Bloch Sferası** — Kubitin riyazi ifadəsi, 3D Bloch sferası və $2^n$ kompleks amplitud / klassik RAM müqayisəsi.
4. **Kvant Hadisələri & Bell Lab** — Superpozisiya, kvant dolaşıqlığı (entanglement), interferensiya, ölçmə kollapsı, klonlaşdırmama teoremi və Bell dövrəsi.
5. **Fiziki Reallaşdırma** — İfratkeçirici kubitlər, tələyə salınmış ionlar, fotonlar, neytral atomlar və hesablama modelləri.
6. **Alqoritmlər & Qrover Lab** — Mürəkkəblik sinifləri ($P, BPP, BQP, NP$), Şor, Qrover, VQE və QAOA alqoritmləri.
7. **Praktiki Kod (Qiskit)** — Kvant proqramlaşdırma çərçivələri (Qiskit, Cirq, PennyLane, Q#) və Qiskit üzərində Bell halı nümunəsi.
8. **9 Meyarlı Müqayisə Cədvəli** — Klassik və kvant sistemlərinin 9 əsas parametr üzrə ətraflı müqayisəsi.
9. **Tətbiqlər, PQC & NISQ** — Kimya, maliyyə, Kvant AI, RSA/ECC təhlükəsi, NIST 2024 Post-Kvant Kriptoqrafiya standartları və hibrid CPU + QPU gələcəyi.
10. **Nəticə, Lüğət & Ədəbiyyat** — Yekun akademik nəticə, axtarış edilə bilən terminlər lüğəti və ədəbiyyat siyahısı.

### İnteraktiv Simulyatorlar və Nümunələr

- **Fon Neyman Diaqramı** — İdarəetmə bloku (CU), Hesab-Məntiq Qurğusu (ALU), yaddaş və giriş/çıxış axınının interaktiv sxemi.
- **Məntiq Qapıları Labı (`AND`, `OR`, `XOR`, `NAND`)** — Real vaxtda giriş bitlərini dəyişməklə həqiqət cədvəli və çıxış nəticələrinin simulyasiyası.
- **3D Bloch Sferası Simulyatoru** — $\theta$ və $\phi$ bucaqlarını tənzimləyərək $|\psi\rangle$ kubit vəziyyətinin 3D fəzada vizuallaşdırılması və $|0\rangle$/$|1\rangle$ ölçmə ehtimallarının hesablanması.
- **Bell Dövrəsi Simulyatoru** — $|00\rangle \xrightarrow{H_0} \xrightarrow{\text{CNOT}_{0,1}} |\Phi^+\rangle$ dolaşıqlıq dövrəsinin addım-addım simulyasiyası və ölçmə statistikası.
- **Qrover vs Klassik Axtarış Yarışı** — Verilənlər bazası ölçüsünə görə Qrover ($O(\sqrt{N})$) və Klassik xətti axtarış ($O(N)$) alqoritmlərinin canlı sürət və addım müqayisəsi.
- **Qiskit Nümunəsi** — Python/Qiskit kodunun interaktiv baxışı, kopyalanması və çıxış histoqramının izahı.

### İstifadə Olunan Texnologiyalar

- **HTML5** — Semantik struktur və əlçatanlıq (`aria-*` atributları)
- **CSS3** — Müasir tünd elmi interfeys, CSS Grid/Flexbox, responsiv dizayn və animasiyalar
- **Vanilla JavaScript (ES6+)** — Canvas əsaslı simulyatorlar, slayd naviqasiyası, klaviatura qısayolları (`←` / `→`) və interaktiv lüğət axtarışı
- **KaTeX** — Riyazi düsturların və Dirac (bra-ket) notasiyasının yüksək keyfiyyətlə göstərilməsi

### Layihə Strukturu

```text
.
├── index.html          # Əsas HTML sənədi (10 bölmə və simulyator interfeysləri)
├── css/
│   └── styles.css      # Dizayn sistemi, slayd/məqalə rejimləri və responsiv stillər
├── js/
│   ├── data.js         # Müqayisə cədvəli, lüğət və ədəbiyyat məlumatları
│   ├── simulators.js   # İnteraktiv simulyatorların məntiqi və Canvas vizuallaşdırmaları
│   └── app.js          # Naviqasiya, tətbiq vəziyyəti və KaTeX inteqrasiyası
├── vercel.json         # Vercel deploy konfiqurasiyası
└── README.md           # Layihə sənədləşməsi
```

### Lokal İşə Salma Qaydası

Layihə heç bir əlavə build aləti və ya paket meneceri tələb etmir.

1. Repozitoriyanı klonlayın:
   ```bash
   git clone https://github.com/nixr0m/quantum-vs-classical-computing.git
   cd quantum-vs-classical-computing
   ```

2. Layihəni açmaq üçün iki üsuldan birini seçin:
   - **Birbaşa brauzerdə:** `index.html` faylını istənilən müasir brauzerdə açın.
   - **Lokal HTTP server ilə (tövsiyə olunur):**
     ```bash
     # Python 3 ilə
     python3 -m http.server 8000

     # və ya Node.js ilə
     npx serve .
     ```
     Daha sonra brauzerdə `http://localhost:8000` ünvanına daxil olun.

---

<a id="english"></a>

## 🇬🇧 English

### About the Project

This interactive web presentation is an independent coursework project (*sərbəst iş*) developed for the **"Informatics and Computer Engineering"** (*İnformatika və kompüter mühəndisliyi*) course by **1st-year Computer Engineering** students at **Baku Engineering University (BMU)**.

The project provides a comparative analysis of classical and quantum computing systems—covering theoretical foundations, hardware architectures, physical qubit implementations, core algorithms, and real-world applications—supported by interactive simulators and mathematical visualizations.

### Authors

- **İlkin Əliyev**
- **Heydərli Murad**
- **Yusif Ələkbərzadə**

### Main Sections

The presentation is organized into 10 structured sections (viewable in both Slide Deck and Article modes):

1. **Introduction & Historical Timeline** — Evolution of computing (1936–2019) and core thesis.
2. **Classical Computing & Logic Gates** — Bits/Bytes, CMOS transistors, Boolean algebra, Von Neumann architecture, and logic gates.
3. **Qubit & Bloch Sphere** — Mathematical representation of qubits, 3D Bloch sphere, and $2^n$ complex amplitude / classical RAM scaling.
4. **Quantum Phenomena & Bell Lab** — Superposition, quantum entanglement, interference, measurement collapse, no-cloning theorem, and Bell circuit.
5. **Physical Realizations** — Superconducting qubits, trapped ions, photonics, neutral atoms, and computing models (gate-based vs annealing).
6. **Algorithms & Grover Lab** — Complexity classes ($P, BPP, BQP, NP$), Shor's, Grover's, VQE, and QAOA algorithms.
7. **Practical Code (Qiskit)** — Quantum SDK overview (Qiskit, Cirq, PennyLane, Q#) and a hands-on Bell state example in Qiskit.
8. **9-Criteria Comparison Table** — Detailed side-by-side comparison of classical and quantum systems across 9 core dimensions.
9. **Applications, PQC & NISQ** — Chemistry, finance, Quantum AI, RSA/ECC threats, NIST 2024 Post-Quantum Cryptography standards, and hybrid CPU + QPU architectures.
10. **Conclusion, Glossary & References** — Academic summary, searchable terminology glossary, and bibliography.

### Interactive Simulators & Examples

- **Von Neumann Architecture Diagram** — Interactive diagram illustrating the Control Unit (CU), Arithmetic Logic Unit (ALU), Memory, and I/O data flow.
- **Logic Gates Lab (`AND`, `OR`, `XOR`, `NAND`)** — Real-time interactive gate simulator with live input toggling and truth table inspection.
- **3D Bloch Sphere Simulator** — Interactive 3D visualization of the $|\psi\rangle$ qubit state via $\theta$ and $\phi$ controls with live $|0\rangle$/$|1\rangle$ measurement probabilities.
- **Bell Circuit Simulator** — Step-by-step simulation of the $|00\rangle \xrightarrow{H_0} \xrightarrow{\text{CNOT}_{0,1}} |\Phi^+\rangle$ entangled circuit with measurement sampling.
- **Grover vs Classical Search Race** — Visual race comparing Grover's $O(\sqrt{N})$ quantum search against classical $O(N)$ linear search across varying dataset sizes.
- **Qiskit Code Example** — Annotated Python/Qiskit implementation for creating and measuring a Bell state with copy-to-clipboard support.

### Technologies Used

- **HTML5** — Semantic markup and accessibility attributes
- **CSS3** — Scientific dark UI, CSS Grid/Flexbox, responsive layout, and smooth transitions
- **Vanilla JavaScript (ES6+)** — Canvas-powered simulators, slide/article mode switching, keyboard navigation (`←` / `→`), and live glossary search
- **KaTeX** — Fast mathematical typesetting and Dirac (bra-ket) notation rendering

### Project Structure

```text
.
├── index.html          # Main HTML document (10 sections & simulator UIs)
├── css/
│   └── styles.css      # Design system, deck/article layouts, responsive styles
├── js/
│   ├── data.js         # Comparison table, glossary, and bibliography data
│   ├── simulators.js   # Interactive simulators & Canvas visualizations
│   └── app.js          # Navigation, UI state management, and KaTeX setup
├── vercel.json         # Vercel deployment configuration
└── README.md           # Project documentation
```

### Running Locally

No build step or external package installation is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/nixr0m/quantum-vs-classical-computing.git
   cd quantum-vs-classical-computing
   ```

2. Open the project using either method:
   - **Directly in a browser:** Open `index.html` in any modern web browser.
   - **Using a local HTTP server (recommended):**
     ```bash
     # With Python 3
     python3 -m http.server 8000

     # or with Node.js
     npx serve .
     ```
     Then visit `http://localhost:8000` in your browser.
