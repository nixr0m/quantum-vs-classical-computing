/* ============================================================================
   İnteraktiv Elmi Simulyatorlar (simulators.js)
   1. Klassik Məntiq Qapıları Simulyatoru (AND, OR, XOR, NAND)
   2. 3D Proyeksiya Bloch Sferası + Ölçmə Ehtimalı
   3. N Kubit 2^n Amplitud və Klassik RAM Kalkulyatoru
   4. 2-Kubit Bell Dövrəsi Vəziyyət Vektoru Simulyatoru (1024 Shots + NISQ Noise)
   5. Qrover vs Klassik Axtarış Animasiyalı Sürət Müqayisəsi
============================================================================ */

window.Simulators = (function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. KLASSİK MƏNTİQ QAPILARI SİMULYATORU
  -------------------------------------------------------------------------- */
  function initLogicGatesSimulator() {
    let valA = 0;
    let valB = 0;

    const btnA = document.getElementById("toggleA");
    const btnB = document.getElementById("toggleB");
    const voltA = document.getElementById("voltageA");
    const voltB = document.getElementById("voltageB");
    const gatesGrid = document.getElementById("logicGatesGrid");
    const truthTable = document.getElementById("truthTable");

    if (!btnA || !btnB) return;

    function update() {
      btnA.dataset.state = String(valA);
      btnA.setAttribute("aria-pressed", String(valA === 1));
      btnA.querySelector(".bit-val").textContent = String(valA);
      voltA.textContent = valA ? "+5 V (HIGH)" : "0 V (LOW)";

      btnB.dataset.state = String(valB);
      btnB.setAttribute("aria-pressed", String(valB === 1));
      btnB.querySelector(".bit-val").textContent = String(valB);
      voltB.textContent = valB ? "+5 V (HIGH)" : "0 V (LOW)";

      const results = {
        AND: valA & valB,
        OR: valA | valB,
        XOR: valA ^ valB,
        NAND: (valA & valB) ? 0 : 1
      };

      Object.entries(results).forEach(([gate, out]) => {
        const box = gatesGrid.querySelector(`.gate-box[data-gate="${gate}"]`);
        const pill = document.getElementById(`out${gate}`);
        if (!box || !pill) return;

        pill.textContent = String(out);
        pill.classList.toggle("high", out === 1);
        box.classList.toggle("output-high", out === 1);

        const wireA = box.querySelector(".wire-a");
        const wireB = box.querySelector(".wire-b");
        const wireOut = box.querySelector(".wire-out");
        if (wireA) wireA.classList.toggle("high", valA === 1);
        if (wireB) wireB.classList.toggle("high", valB === 1);
        if (wireOut) wireOut.classList.toggle("high", out === 1);
      });

      const pairKey = `${valA}${valB}`;
      truthTable.querySelectorAll("tbody tr").forEach((tr) => {
        tr.classList.toggle("active-row", tr.dataset.pair === pairKey);
      });
    }

    btnA.addEventListener("click", () => {
      valA = valA ? 0 : 1;
      update();
    });

    btnB.addEventListener("click", () => {
      valB = valB ? 0 : 1;
      update();
    });

    // Clicking any truth table row also sets A and B
    truthTable.querySelectorAll("tbody tr").forEach((tr) => {
      tr.style.cursor = "pointer";
      tr.addEventListener("click", () => {
        const pair = tr.dataset.pair;
        valA = Number(pair[0]);
        valB = Number(pair[1]);
        update();
      });
    });

    update();
  }

  /* --------------------------------------------------------------------------
     2. İNTERAKTİV BLOCH SFERASI (3D CANVAS PROYEKSİYASI)
  -------------------------------------------------------------------------- */
  function initBlochSphere() {
    const canvas = document.getElementById("blochCanvas");
    const thetaSlider = document.getElementById("thetaSlider");
    const phiSlider = document.getElementById("phiSlider");
    const thetaVal = document.getElementById("thetaVal");
    const phiVal = document.getElementById("phiVal");
    const stateEq = document.getElementById("blochStateEq");
    const coordsEl = document.getElementById("blochCoords");
    const prob0Text = document.getElementById("prob0Text");
    const prob1Text = document.getElementById("prob1Text");
    const prob0Bar = document.getElementById("prob0Bar");
    const prob1Bar = document.getElementById("prob1Bar");
    const presetsWrap = document.getElementById("blochPresets");

    if (!canvas || !thetaSlider || !phiSlider) return;
    const ctx = canvas.getContext("2d");

    // 3D -> 2D isometric-like camera projection
    // Standard Bloch convention: Z up, X front-left, Y right
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const R = 132;
    const camYaw = -Math.PI / 6; // slight rotation for clear 3D perspective
    const camPitch = 0.34;

    function project(x, y, z) {
      // Map Bloch (x=front, y=right, z=up) into screen coordinates
      const rx = y * Math.cos(camYaw) - x * Math.sin(camYaw);
      const ryDepth = y * Math.sin(camYaw) + x * Math.cos(camYaw);
      const screenX = cx + rx * R;
      const screenY = cy - (z * Math.cos(camPitch) - ryDepth * Math.sin(camPitch)) * R;
      return { x: screenX, y: screenY, depth: ryDepth };
    }

    function drawEllipse3D(pointFn, strokeStyle, dashed, lineWidth) {
      ctx.save();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth || 1.2;
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const steps = 72;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const p = pointFn(t);
        const s = project(p[0], p[1], p[2]);
        if (i === 0) ctx.moveTo(s.x, s.y);
        else ctx.lineTo(s.x, s.y);
      }
      ctx.stroke();
      ctx.restore();
    }

    function drawArrow(from, to, color, width) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      const angle = Math.atan2(to.y - from.y, to.x - from.x);
      const headLen = 11;
      ctx.beginPath();
      ctx.moveTo(to.x, to.y);
      ctx.lineTo(to.x - headLen * Math.cos(angle - 0.38), to.y - headLen * Math.sin(angle - 0.38));
      ctx.lineTo(to.x - headLen * Math.cos(angle + 0.38), to.y - headLen * Math.sin(angle + 0.38));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function formatComplexBeta(sinHalf, phiRad) {
      const re = sinHalf * Math.cos(phiRad);
      const im = sinHalf * Math.sin(phiRad);
      if (Math.abs(sinHalf) < 1e-3) return "0.000";
      if (Math.abs(im) < 1e-3) return `${re >= 0 ? "" : "−"}${Math.abs(re).toFixed(3)}`;
      if (Math.abs(re) < 1e-3) return `${im >= 0 ? "" : "−"}${Math.abs(im).toFixed(3)}i`;
      const sign = im >= 0 ? "+" : "−";
      return `(${re.toFixed(2)} ${sign} ${Math.abs(im).toFixed(2)}i)`;
    }

    function render() {
      const thetaDeg = Number(thetaSlider.value);
      const phiDeg = Number(phiSlider.value);
      const theta = (thetaDeg * Math.PI) / 180;
      const phi = (phiDeg * Math.PI) / 180;

      // Update numeric readouts
      thetaVal.textContent = `${thetaDeg}° (${(thetaDeg / 180).toFixed(2)}π)`;
      phiVal.textContent = `${phiDeg}° (${(phiDeg / 180).toFixed(2)}π)`;

      const cosHalf = Math.cos(theta / 2);
      const sinHalf = Math.sin(theta / 2);
      const p0 = cosHalf * cosHalf;
      const p1 = sinHalf * sinHalf;

      prob0Text.textContent = `${(p0 * 100).toFixed(1)}%`;
      prob1Text.textContent = `${(p1 * 100).toFixed(1)}%`;
      prob0Bar.style.width = `${(p0 * 100).toFixed(2)}%`;
      prob1Bar.style.width = `${(p1 * 100).toFixed(2)}%`;

      const bx = Math.sin(theta) * Math.cos(phi);
      const by = Math.sin(theta) * Math.sin(phi);
      const bz = Math.cos(theta);

      coordsEl.textContent = `(${bx.toFixed(2)}, ${by.toFixed(2)}, ${bz.toFixed(2)})`;

      const betaStr = formatComplexBeta(sinHalf, phi);
      const plusOrMinus = betaStr.startsWith("−") ? " " : " + ";
      stateEq.textContent = `${cosHalf.toFixed(3)}|0⟩${plusOrMinus}${betaStr}|1⟩`;

      // Highlight matching preset chip
      presetsWrap.querySelectorAll(".chip-btn").forEach((btn) => {
        const matchTheta = Number(btn.dataset.theta) === thetaDeg;
        const matchPhi = thetaDeg === 0 || thetaDeg === 180 ? true : Number(btn.dataset.phi) === phiDeg;
        btn.classList.toggle("active", matchTheta && matchPhi);
      });

      // Draw Bloch Sphere on Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Outer sphere glow & silhouette
      const grad = ctx.createRadialGradient(cx - 35, cy - 35, 12, cx, cy, R);
      grad.addColorStop(0, "rgba(192, 132, 252, 0.16)");
      grad.addColorStop(0.65, "rgba(34, 211, 238, 0.06)");
      grad.addColorStop(1, "rgba(15, 23, 42, 0.28)");
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.38)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Equator & Meridians
      drawEllipse3D((t) => [Math.cos(t), Math.sin(t), 0], "rgba(148, 163, 184, 0.34)", false, 1.3);
      drawEllipse3D((t) => [Math.cos(t), 0, Math.sin(t)], "rgba(148, 163, 184, 0.16)", true, 1);
      drawEllipse3D((t) => [0, Math.cos(t), Math.sin(t)], "rgba(148, 163, 184, 0.16)", true, 1);

      // Axes
      const origin = project(0, 0, 0);
      const axisEndpoints = [
        { p: project(1.18, 0, 0), neg: project(-1.12, 0, 0), label: "X (|+⟩)", color: "rgba(34, 211, 238, 0.55)" },
        { p: project(0, 1.18, 0), neg: project(0, -1.12, 0), label: "Y (|+i⟩)", color: "rgba(52, 211, 153, 0.55)" },
        { p: project(0, 0, 1.2), neg: project(0, 0, -1.2), label: "|0⟩ (+Z)", negLabel: "|1⟩ (−Z)", color: "rgba(192, 132, 252, 0.6)" }
      ];

      ctx.font = "600 12px 'JetBrains Mono', monospace";
      axisEndpoints.forEach((ax) => {
        ctx.save();
        ctx.strokeStyle = ax.color;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(ax.neg.x, ax.neg.y);
        ctx.lineTo(ax.p.x, ax.p.y);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = "#cbd5e1";
        ctx.textAlign = "center";
        ctx.fillText(ax.label, ax.p.x, ax.p.y - 6);
        if (ax.negLabel) {
          ctx.fillText(ax.negLabel, ax.neg.x, ax.neg.y + 16);
        }
      });

      // XY Projection (phase angle visual)
      const tip = project(bx, by, bz);
      const xyProj = project(bx, by, 0);

      ctx.save();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.55)";
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(xyProj.x, xyProj.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.stroke();
      ctx.restore();

      // Phase arc on equator
      if (Math.sin(theta) > 0.05 && phiDeg > 2) {
        ctx.save();
        ctx.strokeStyle = "rgba(251, 191, 36, 0.78)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        const arcSteps = 24;
        for (let i = 0; i <= arcSteps; i++) {
          const a = (i / arcSteps) * phi;
          const pt = project(0.32 * Math.cos(a), 0.32 * Math.sin(a), 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // State Vector Arrow
      ctx.save();
      ctx.shadowColor = "rgba(232, 121, 249, 0.85)";
      ctx.shadowBlur = 12;
      drawArrow(origin, tip, "#e879f9", 3.2);
      ctx.restore();

      // Glowing tip dot
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.strokeStyle = "#e879f9";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Center point
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#94a3b8";
      ctx.fill();
    }

    thetaSlider.addEventListener("input", render);
    phiSlider.addEventListener("input", render);

    presetsWrap.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        thetaSlider.value = btn.dataset.theta;
        phiSlider.value = btn.dataset.phi;
        render();
      });
    });

    render();
  }

  /* --------------------------------------------------------------------------
     3. N KUBİT 2^n AMPLİTUD & RAM KALKULYATORU
  -------------------------------------------------------------------------- */
  function initAmplitudeCalculator() {
    const slider = document.getElementById("nQubitSlider");
    const nDisplay = document.getElementById("nQubitDisplay");
    const ampCountVal = document.getElementById("ampCountVal");
    const ampSciVal = document.getElementById("ampSciVal");
    const ramReqVal = document.getElementById("ramReqVal");
    const hwScaleVal = document.getElementById("hwScaleVal");
    const hwScaleDesc = document.getElementById("hwScaleDesc");
    const presets = document.getElementById("qubitPresets");

    if (!slider) return;

    function formatBytesIEC(n) {
      // Each complex128 amplitude = 16 bytes = 2^4 bytes
      // Total bytes = 2^(n + 4)
      const exp = n + 4;
      const units = ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB"];
      const unitIndex = Math.min(Math.floor(exp / 10), units.length - 1);
      const val = Math.pow(2, exp - unitIndex * 10);
      const formatted = val >= 100 ? Math.round(val).toLocaleString("en-US") : val.toFixed(val % 1 === 0 ? 0 : 2);
      return `${formatted} ${units[unitIndex]} RAM`;
    }

    function getHardwareComparison(n) {
      if (n <= 14) {
        return ["Mikrokontroller / Brauzer", "Saniyənin mində birində lokal simulyasiya olunur"];
      }
      if (n <= 24) {
        return ["Adi Noutbuk (8–16 GiB)", "Python/Qiskit Aer ilə saniyələr ərzində rahat simulyasiya"];
      }
      if (n <= 31) {
        return ["Güclü İş Stansiyası (16–32 GiB)", "30 kubit = 16 GiB RAM — fərdi kompüterin fiziki sərhədi"];
      }
      if (n <= 38) {
        return ["Server Klasteri (TiB miqyası)", "Yüksək yaddaşlı məlumat mərkəzi düyünləri tələb edir"];
      }
      if (n <= 44) {
        return ["Milli Superkompüter", "40 kubit = 16 TiB RAM — yüzlərlə serverin paralel yaddaşı"];
      }
      return ["Exascale Superkompüter Həddi", "50 kubit = 16 PiB RAM — tam vəziyyət vektoru saxlamaq praktiki mümkünsüzdür"];
    }

    function update() {
      const n = Number(slider.value);
      nDisplay.textContent = `${n} kubit`;

      const amps = Math.pow(2, n);
      if (n <= 33) {
        ampCountVal.textContent = amps.toLocaleString("en-US");
      } else {
        const expStr = amps.toExponential(3).replace("e+", " × 10^");
        ampCountVal.textContent = expStr;
      }

      const log10 = n * Math.LOG10E * Math.LN2;
      const mantissa = Math.pow(10, log10 - Math.floor(log10)).toFixed(2);
      ampSciVal.textContent = n <= 12
        ? `2^${n} = ${amps} baza vəziyyəti`
        : `≈ ${mantissa} × 10^${Math.floor(log10)} baza vəziyyəti`;

      ramReqVal.textContent = formatBytesIEC(n);

      const [hwTitle, hwDesc] = getHardwareComparison(n);
      hwScaleVal.textContent = hwTitle;
      hwScaleDesc.textContent = hwDesc;

      presets.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.n) === n);
      });
    }

    slider.addEventListener("input", update);
    presets.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        slider.value = btn.dataset.n;
        update();
      });
    });

    update();
  }

  /* --------------------------------------------------------------------------
     4. İNTERAKTİV BELL DÖVRƏSİ SİMULYATORU (2-KUBİT STATEVECTOR + 1024 SHOTS)
  -------------------------------------------------------------------------- */
  function initBellSimulator() {
    const applyHBtn = document.getElementById("applyHBtn");
    const applyCnotBtn = document.getElementById("applyCnotBtn");
    const runShotsBtn = document.getElementById("runShotsBtn");
    const resetBtn = document.getElementById("resetBellBtn");
    const noiseToggle = document.getElementById("bellNoiseToggle");

    const slotH = document.getElementById("slotH")?.querySelector(".gate-chip");
    const slotCtrl = document.getElementById("slotCtrl")?.querySelector(".ctrl-dot");
    const slotTarget = document.getElementById("slotTarget")?.querySelector(".target-plus");
    const cnotConn = document.getElementById("cnotConnector");

    const diracEl = document.getElementById("bellDirac");
    const statusBadge = document.getElementById("bellStatusBadge");
    const stepNote = document.getElementById("bellStepNote");
    const ampGrid = document.getElementById("bellAmpGrid");
    const chartMode = document.getElementById("bellChartMode");
    const chartFootnote = document.getElementById("bellChartFootnote");

    if (!applyHBtn || !applyCnotBtn || !runShotsBtn) return;

    // 4-element real amplitude statevector for |00>, |01>, |10>, |11>
    // Qubit order: q0 (left bit), q1 (right bit)
    let state = [1, 0, 0, 0];
    let hasH = false;
    let hasCNOT = false;
    const basisLabels = ["00", "01", "10", "11"];

    function recomputeStateFromCircuit() {
      // Always evaluate circuit left-to-right from |00⟩ so diagram & statevector stay 100% synced
      state = [1, 0, 0, 0];
      if (hasH) {
        const invSqrt2 = 1 / Math.SQRT2;
        const [a00, a01, a10, a11] = state;
        state = [
          (a00 + a10) * invSqrt2,
          (a01 + a11) * invSqrt2,
          (a00 - a10) * invSqrt2,
          (a01 - a11) * invSqrt2
        ];
      }
      if (hasCNOT) {
        // Control q0, Target q1: swaps |10⟩ (index 2) and |11⟩ (index 3)
        const [a00, a01, a10, a11] = state;
        state = [a00, a01, a11, a10];
      }
    }

    function formatDirac() {
      const terms = [];
      state.forEach((amp, idx) => {
        if (Math.abs(amp) > 1e-4) {
          const sign = amp < 0 ? "−" : (terms.length > 0 ? "+" : "");
          const mag = Math.abs(amp).toFixed(3);
          const niceMag = Math.abs(Math.abs(amp) - Math.SQRT1_2) < 1e-3 ? "1/√2" : mag;
          terms.push(`${sign ? sign + " " : ""}${niceMag}|${basisLabels[idx]}⟩`);
        }
      });
      return `|ψ⟩ = ${terms.join(" ")}`;
    }

    function detectStatus() {
      const p00 = state[0] ** 2;
      const p01 = state[1] ** 2;
      const p10 = state[2] ** 2;
      const p11 = state[3] ** 2;

      if (p00 > 0.99 && hasCNOT && !hasH) {
        return {
          badge: "CNOT Təsirsizdir (q₀ = |0⟩)",
          note: "Nəzarət kubiti q₀ = |0⟩ olduğu üçün CNOT hədəf kubiti (q₁) dəyişmədi. Dolaşıqlıq yaratmaq üçün əvvəl H (Hadamard) qapısını aktivləşdirin!"
        };
      }
      if (p00 > 0.99) {
        return {
          badge: "Başlanğıc Vəziyyət",
          note: "Hər iki kubit klassik |00⟩ vəziyyətindədir. Superpozisiya yaratmaq üçün əvvəlcə H qapısını tətbiq edin."
        };
      }
      if (p00 > 0.49 && p10 > 0.49) {
        return {
          badge: "Superpozisiya (Ayrılabilir)",
          note: "Hadamard qapısı q₀ kubitini superpozisiyaya gətirdi: (|00⟩ + |10⟩)/√2. İndi kubitləri dolaşdırmaq üçün CNOT qapısını klikləyin!"
        };
      }
      if (p00 > 0.49 && p11 > 0.49) {
        return {
          badge: "⚛ Bell Dolaşıq Vəziyyəti |Φ⁺⟩",
          note: "Təbriklər! Maksimal dolaşıq Bell vəziyyəti yarandı: q₀ və q₁ ölçmədə həmişə sinxron (00 və ya 11) çıxacaq. İndi «1024 dəfə ölç» düyməsini sıxın!"
        };
      }
      return {
        badge: "Kvant Superpozisiyası",
        note: "Cari 2-kubit kvant vəziyyəti hazırdır. Ehtimal paylanmasını görmək üçün ölçmə apara bilərsiniz."
      };
    }

    function updateCircuitUI() {
      slotH.className = `gate-chip ${hasH ? "applied" : "empty"}`;
      slotCtrl.className = `ctrl-dot ${hasCNOT ? "applied" : "empty"}`;
      slotTarget.className = `target-plus ${hasCNOT ? "applied" : "empty"}`;
      cnotConn.classList.toggle("applied", hasCNOT);

      diracEl.textContent = formatDirac();
      const st = detectStatus();
      statusBadge.textContent = st.badge;
      stepNote.textContent = st.note;

      ampGrid.innerHTML = basisLabels
        .map((ket, idx) => {
          const amp = state[idx];
          const prob = (amp * amp * 100).toFixed(1);
          const nz = Math.abs(amp) > 1e-4;
          return `
            <div class="amp-cell ${nz ? "nonzero" : ""}">
              <span class="amp-cell-ket">|${ket}⟩</span>
              <span class="amp-cell-val">${amp.toFixed(3)}</span>
              <span class="amp-cell-ket">${prob}%</span>
            </div>`;
        })
        .join("");
    }

    function updateHistogram(counts, totalShots, noisy) {
      chartMode.textContent = noisy ? "NISQ Səs-küylü Cihaz (~5% xəta)" : "İdeal Simulyator (0% xəta)";
      chartMode.classList.toggle("noisy", noisy);

      basisLabels.forEach((ket) => {
        const count = counts[ket] || 0;
        const pct = totalShots > 0 ? (count / totalShots) * 100 : 0;
        const barEl = document.getElementById(`bar${ket}`);
        const pctEl = document.getElementById(`pct${ket}`);
        const cntEl = document.getElementById(`cnt${ket}`);

        if (barEl) {
          barEl.style.height = `${Math.max(pct, count > 0 ? 2 : 0)}%`;
          const isIdealTarget = state[basisLabels.indexOf(ket)] ** 2 > 0.01;
          barEl.className = `hist-bar ${isIdealTarget ? "bar-ideal" : "bar-noise"}`;
        }
        if (pctEl) pctEl.textContent = `${pct.toFixed(1)}%`;
        if (cntEl) cntEl.textContent = `${count}`;
      });

      if (totalShots === 0) {
        chartFootnote.textContent = "«1024 dəfə ölç» düyməsini klikləyərək təsadüfi kvant ölçmə statistikasını müşahidə edin.";
      } else if (noisy) {
        chartFootnote.textContent =
          "Real NISQ aparatında depolarizasiya və oxuma xətaları səbəbindən idealda 0% olmalı |01⟩ və |10⟩ vəziyyətlərində də kiçik faizli xəta sızıntısı yaranır.";
      } else {
        chartFootnote.textContent =
          "İdeal ölçmədə nəticələr Born qaydasına uyğun paylanır (Bell vəziyyəti üçün ~50% |00⟩, ~50% |11⟩; |01⟩ və |10⟩ tamamilə 0%).";
      }
    }

    function runShots() {
      const shots = 1024;
      const noisy = noiseToggle.checked;

      // Base probabilities from |amp|^2
      let probs = state.map((a) => a * a);

      if (noisy) {
        // Realistic NISQ readout + 2-qubit depolarizing error (~4.5% total noise)
        const depol = 0.036;
        const readoutFlip = 0.014;
        // Depolarizing channel mixes with uniform distribution
        probs = probs.map((p) => p * (1 - depol) + 0.25 * depol);
        // Single-qubit readout bit-flip confusion matrix
        const nextProbs = [0, 0, 0, 0];
        for (let i = 0; i < 4; i++) {
          for (let j = 0; j < 4; j++) {
            const diffBits = ((i ^ j) & 1) + (((i ^ j) >> 1) & 1);
            const trans = Math.pow(readoutFlip, diffBits) * Math.pow(1 - readoutFlip, 2 - diffBits);
            nextProbs[j] += probs[i] * trans;
          }
        }
        probs = nextProbs;
      }

      const counts = { "00": 0, "01": 0, "10": 0, "11": 0 };
      for (let s = 0; s < shots; s++) {
        const r = Math.random();
        let cum = 0;
        let chosen = "11";
        for (let i = 0; i < 4; i++) {
          cum += probs[i];
          if (r <= cum) {
            chosen = basisLabels[i];
            break;
          }
        }
        counts[chosen]++;
      }

      updateHistogram(counts, shots, noisy);
    }

    applyHBtn.addEventListener("click", () => {
      hasH = !hasH;
      recomputeStateFromCircuit();
      updateCircuitUI();
    });

    applyCnotBtn.addEventListener("click", () => {
      hasCNOT = !hasCNOT;
      recomputeStateFromCircuit();
      updateCircuitUI();
    });

    runShotsBtn.addEventListener("click", runShots);

    noiseToggle.addEventListener("change", () => {
      // Automatically re-run if already measured so professor sees noise difference live
      const currentTotal = basisLabels.reduce((acc, k) => acc + Number(document.getElementById(`cnt${k}`).textContent), 0);
      if (currentTotal > 0) runShots();
      else updateHistogram({ "00": 0, "01": 0, "10": 0, "11": 0 }, 0, noiseToggle.checked);
    });

    resetBtn.addEventListener("click", () => {
      state = [1, 0, 0, 0];
      hasH = false;
      hasCNOT = false;
      updateCircuitUI();
      updateHistogram({ "00": 0, "01": 0, "10": 0, "11": 0 }, 0, noiseToggle.checked);
    });

    updateCircuitUI();
  }

  /* --------------------------------------------------------------------------
     5. QROVER VS KLASSİK AXTARIŞ ANİMASİYALI SÜRƏT SİMULYATORU
  -------------------------------------------------------------------------- */
  function initGroverSimulator() {
    const logSlider = document.getElementById("groverLogSlider");
    const presets = document.getElementById("groverPresets");
    const logScaleToggle = document.getElementById("groverLogScale");
    const raceBtn = document.getElementById("runGroverRaceBtn");

    const nValEl = document.getElementById("groverNVal");
    const clAvgEl = document.getElementById("groverClassicalAvg");
    const qOpsEl = document.getElementById("groverQuantumOps");
    const speedupEl = document.getElementById("groverSpeedup");

    const raceClCounter = document.getElementById("raceClassicalCounter");
    const raceQCounter = document.getElementById("raceQuantumCounter");
    const raceClBar = document.getElementById("raceClassicalBar");
    const raceQBar = document.getElementById("raceQuantumBar");

    if (!logSlider || !raceBtn) return;

    let currentN = 10000;
    let raceAnimId = null;

    function computeMetrics(N) {
      const classicalAvg = Math.max(1, Math.round(N / 2));
      const groverOps = Math.max(1, Math.round((Math.PI / 4) * Math.sqrt(N)));
      const speedup = classicalAvg / groverOps;
      return { classicalAvg, groverOps, speedup };
    }

    function getTargetWidths(classicalAvg, groverOps) {
      if (logScaleToggle.checked) {
        const maxLog = Math.log10(Math.max(10, classicalAvg));
        const qLog = Math.log10(Math.max(1, groverOps));
        return {
          clPct: 100,
          qPct: Math.max(4, (qLog / maxLog) * 100)
        };
      }
      return {
        clPct: 100,
        qPct: Math.max(1.2, (groverOps / classicalAvg) * 100)
      };
    }

    function updateStatic() {
      if (raceAnimId) {
        cancelAnimationFrame(raceAnimId);
        raceAnimId = null;
      }

      const { classicalAvg, groverOps, speedup } = computeMetrics(currentN);
      nValEl.textContent = currentN.toLocaleString("en-US");
      clAvgEl.textContent = classicalAvg.toLocaleString("en-US");
      qOpsEl.textContent = groverOps.toLocaleString("en-US");
      speedupEl.textContent = `${speedup >= 100 ? Math.round(speedup).toLocaleString("en-US") : speedup.toFixed(1)}× az sorğu`;

      raceClCounter.textContent = `${classicalAvg.toLocaleString("en-US")} orta / ${currentN.toLocaleString("en-US")} maks. sorğu`;
      raceQCounter.textContent = `${groverOps.toLocaleString("en-US")} oracle sorğusu`;

      const { clPct, qPct } = getTargetWidths(classicalAvg, groverOps);
      raceClBar.style.width = `${clPct}%`;
      raceQBar.style.width = `${qPct}%`;

      presets.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.n) === currentN);
      });
    }

    function runRaceAnimation() {
      if (raceAnimId) cancelAnimationFrame(raceAnimId);

      const { classicalAvg, groverOps } = computeMetrics(currentN);
      const { clPct, qPct } = getTargetWidths(classicalAvg, groverOps);

      // Reset bars briefly
      raceClBar.style.transition = "none";
      raceQBar.style.transition = "none";
      raceClBar.style.width = "0%";
      raceQBar.style.width = "0%";

      const durationMs = 1500;
      const startTime = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);

        // Grover completes proportionally faster in time
        const groverTimeRatio = Math.min(1, t / Math.max(0.18, qPct / 100));
        const groverEased = 1 - Math.pow(1 - groverTimeRatio, 3);

        const curClQueries = Math.round(classicalAvg * eased);
        const curQQueries = Math.round(groverOps * groverEased);

        raceClBar.style.width = `${(clPct * eased).toFixed(2)}%`;
        raceQBar.style.width = `${Math.max(1.2, qPct * groverEased).toFixed(2)}%`;

        raceClCounter.textContent = `${curClQueries.toLocaleString("en-US")} / ${classicalAvg.toLocaleString("en-US")} sorğu${t >= 1 ? " ✓" : "..."}`;
        raceQCounter.textContent = `${curQQueries.toLocaleString("en-US")} / ${groverOps.toLocaleString("en-US")} sorğu${groverTimeRatio >= 1 ? " ✓ TAPILDI!" : "..."}`;

        if (t < 1) {
          raceAnimId = requestAnimationFrame(tick);
        } else {
          raceAnimId = null;
          raceClBar.style.transition = "";
          raceQBar.style.transition = "";
        }
      }

      raceAnimId = requestAnimationFrame(tick);
    }

    logSlider.addEventListener("input", () => {
      const exp = Number(logSlider.value);
      const raw = Math.pow(10, exp);
      // Clean rounding
      if (raw < 100) currentN = Math.round(raw);
      else if (raw < 10000) currentN = Math.round(raw / 50) * 50;
      else currentN = Math.round(raw / 1000) * 1000;
      updateStatic();
    });

    presets.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentN = Number(btn.dataset.n);
        logSlider.value = String(Math.log10(currentN));
        updateStatic();
        runRaceAnimation();
      });
    });

    logScaleToggle.addEventListener("change", updateStatic);
    raceBtn.addEventListener("click", runRaceAnimation);

    updateStatic();
  }

  return {
    initAll() {
      initLogicGatesSimulator();
      initBlochSphere();
      initAmplitudeCalculator();
      initBellSimulator();
      initGroverSimulator();
    }
  };
})();
