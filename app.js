(() => {
  "use strict";

  const REPO = "codewithakbar/diskmap-releases";
  const DEFAULT_RELEASE = {
    version: "1.0.1",
    sizeLabel: "34.06 MB",
    url: `https://github.com/${REPO}/releases/download/v1.0.1/DiskMap-Setup-1.0.1.exe`,
    sha256: "693cf6f612f1c8167546a8e79fbd95fd09de665b74bff829de013c904656e103",
    fileName: "DiskMap-Setup-1.0.1.exe",
  };

  let activeRelease = { ...DEFAULT_RELEASE };

  /* ========================================================================
     1. Theme Toggle (Tungi / Kunduzgi)
     ======================================================================== */
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  try {
    const saved = localStorage.getItem("diskmap-web-theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {}

  themeBtn?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("diskmap-web-theme", next);
    } catch {}
  });

  /* ========================================================================
     2. Scroll Progress & Scroll Reveal (IntersectionObserver)
     ======================================================================== */
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener(
    "scroll",
    () => {
      if (!progressBar) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    },
    { passive: true },
  );

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );
    revealEls.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx % 4, 3) * 65}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ========================================================================
     3. Interactive 8-Pointed Samarkand Girih Star (Exact Area Mathematics)
     ======================================================================== */
  function starVertices(cx, cy, a) {
    const R = a * Math.SQRT2;
    const d = R - a;
    return [
      [cx, cy - R],
      [cx + d, cy - a],
      [cx + a, cy - a],
      [cx + a, cy - d],
      [cx + R, cy],
      [cx + a, cy + d],
      [cx + a, cy + a],
      [cx + d, cy + a],
      [cx, cy + R],
      [cx - d, cy + a],
      [cx - a, cy + a],
      [cx - a, cy + d],
      [cx - R, cy],
      [cx - a, cy - d],
      [cx - a, cy - a],
      [cx - d, cy - a],
    ];
  }

  function toPath(pts) {
    return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + " Z";
  }

  function exactAreaAngleDeg(pct) {
    if (pct <= 0) return 0;
    if (pct >= 100) return 360;
    const k = 2 - Math.SQRT2;
    const sector = Math.floor(pct / 12.5);
    const w = (pct - sector * 12.5) / 12.5;
    const local =
      w <= 0.5
        ? 45 - (Math.atan(1 - w * 2 * k) * 180) / Math.PI
        : (Math.atan(1 - (1 - w) * 2 * k) * 180) / Math.PI;
    return sector * 45 + local;
  }

  function sectorClipPath(cx, cy, radius, deg) {
    if (deg <= 0) return "";
    if (deg >= 360) return "M0 0 H280 V280 H0 Z";
    const rad = ((deg - 90) * Math.PI) / 180;
    const x = cx + radius * Math.cos(rad);
    const y = cy + radius * Math.sin(rad);
    const large = deg > 180 ? 1 : 0;
    return `M${cx} ${cy} L${cx} ${cy - radius} A${radius} ${radius} 0 ${large} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`;
  }

  const CX = 140;
  const CY = 140;
  const outPts = starVertices(CX, CY, 86);
  const inPts = starVertices(CX, CY, 65);
  const ringD = `${toPath(outPts)} ${toPath(inPts)}`;
  const sanctuaryD = toPath(starVertices(CX, CY, 61));

  document.getElementById("heroStarTrack")?.setAttribute("d", ringD);
  document.getElementById("heroStarFill")?.setAttribute("d", ringD);
  document.getElementById("heroStarSanctuary")?.setAttribute("d", sanctuaryD);

  const seamsGroup = document.getElementById("heroStarSeams");
  if (seamsGroup) {
    const svgNs = "http://www.w3.org/2000/svg";
    for (const idx of [1, 3, 5, 7, 9, 11, 13, 15]) {
      const line = document.createElementNS(svgNs, "line");
      line.setAttribute("x1", inPts[idx][0].toFixed(2));
      line.setAttribute("y1", inPts[idx][1].toFixed(2));
      line.setAttribute("x2", outPts[idx][0].toFixed(2));
      line.setAttribute("y2", outPts[idx][1].toFixed(2));
      seamsGroup.appendChild(line);
    }
    // Crisp 12 o'clock apex seam
    const topLine = document.createElementNS(svgNs, "line");
    topLine.setAttribute("x1", inPts[0][0].toFixed(2));
    topLine.setAttribute("y1", inPts[0][1].toFixed(2));
    topLine.setAttribute("x2", outPts[0][0].toFixed(2));
    topLine.setAttribute("y2", outPts[0][1].toFixed(2));
    seamsGroup.appendChild(topLine);
  }

  const SCENARIOS = {
    normal: {
      pct: 62.2,
      freeGb: 179.43,
      chipClass: "safe",
      chipText: "Joy yetarli",
      fillVar: "var(--accent)",
      unitVar: "var(--safe)",
    },
    low: {
      pct: 87.4,
      freeGb: 59.86,
      chipClass: "caution",
      chipText: "Bo‘sh joy kam",
      fillVar: "var(--gold)",
      unitVar: "var(--gold)",
    },
    critical: {
      pct: 95.2,
      freeGb: 22.8,
      chipClass: "danger",
      chipText: "Deyarli to‘lgan",
      fillVar: "var(--danger)",
      unitVar: "var(--danger)",
    },
  };

  let curPct = 0;
  let curFree = 475.06;
  let animRaf = 0;

  const clipPathEl = document.getElementById("heroStarClipPath");
  const fillEl = document.getElementById("heroStarFill");
  const freeValEl = document.getElementById("starFreeVal");
  const freeUnitEl = document.getElementById("starFreeUnit");
  const pctLabelEl = document.getElementById("starPctLabel");
  const chipEl = document.getElementById("starStatusChip");
  const atlasPctText = document.getElementById("atlasPctText");
  const atlasFillRect = document.getElementById("atlasFillRect");
  const atlasSelvedge = document.getElementById("atlasSelvedge");
  const atlasBase = document.getElementById("atlasBase");

  function renderStarFrame(pct, freeGb) {
    clipPathEl?.setAttribute("d", sectorClipPath(CX, CY, 180, exactAreaAngleDeg(pct)));
    if (freeValEl) freeValEl.textContent = freeGb.toFixed(2);
    if (pctLabelEl) pctLabelEl.textContent = `${pct.toFixed(1)}% band`;
    if (atlasPctText) atlasPctText.textContent = `${pct.toFixed(1)}%`;
    const w = (pct / 100) * 400;
    atlasFillRect?.setAttribute("width", w.toFixed(1));
    atlasSelvedge?.setAttribute("x", Math.max(0, w - 2.5).toFixed(1));
  }

  function animateToScenario(key) {
    const target = SCENARIOS[key] || SCENARIOS.normal;
    if (fillEl) fillEl.style.fill = target.fillVar;
    if (atlasBase) atlasBase.style.fill = target.fillVar;
    if (freeUnitEl) freeUnitEl.style.color = target.unitVar;
    if (chipEl) {
      chipEl.className = `status-chip ${target.chipClass}`;
      chipEl.textContent = target.chipText;
    }

    cancelAnimationFrame(animRaf);
    const startPct = curPct;
    const startFree = curFree;
    const t0 = performance.now();
    const dur = 820;

    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      curPct = startPct + (target.pct - startPct) * ease;
      curFree = startFree + (target.freeGb - startFree) * ease;
      renderStarFrame(curPct, curFree);
      if (p < 1) animRaf = requestAnimationFrame(tick);
    };
    animRaf = requestAnimationFrame(tick);
  }

  // Initial graceful fill on load
  setTimeout(() => animateToScenario("normal"), 260);

  document.querySelectorAll(".scenario-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".scenario-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      animateToScenario(btn.dataset.scenario);
    });
  });

  // Subtle 3D tilt on Hero Sculpture (desktop pointer only)
  const tiltCard = document.getElementById("heroTiltCard");
  if (tiltCard && window.matchMedia("(pointer: fine)").matches) {
    tiltCard.addEventListener("mousemove", (e) => {
      const r = tiltCard.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tiltCard.style.transform = `perspective(900px) rotateY(${(nx * 6).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg)`;
    });
    tiltCard.addEventListener("mouseleave", () => {
      tiltCard.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  /* ========================================================================
     4. Real Interface Showcase Tabs
     ======================================================================== */
  const CAPTIONS = {
    drives: "Sakkiz qirrali girih yulduz va atlas bandlik chizig‘ida barcha mahalliy disklar",
    summary: "«Nega diskda joy yetmayapti?» savoliga aniq javob: eng katta papka, fayl va keshlar",
    folders: "2px ganch chokli Koshin mozaikasi — har bir papka yuzasi hajmga aniq mos",
    cleanup: "Samarqand peshtoq (ravoq) kartalarida xavfsiz kesh va vaqtinchalik fayllar tozalash",
  };

  const tabs = [...document.querySelectorAll(".showcase-tab")];
  const imgs = [...document.querySelectorAll(".stage-img")];
  const captionEl = document.getElementById("showcaseCaption");

  function activateScreen(key) {
    tabs.forEach((t) => {
      const on = t.dataset.screen === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    imgs.forEach((im) => im.classList.toggle("is-active", im.dataset.img === key));
    if (captionEl && CAPTIONS[key]) captionEl.textContent = CAPTIONS[key];
  }

  let autoCycle = setInterval(() => {
    const idx = tabs.findIndex((t) => t.classList.contains("is-active"));
    const next = tabs[(idx + 1) % tabs.length];
    if (next) activateScreen(next.dataset.screen);
  }, 5200);

  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      clearInterval(autoCycle);
      activateScreen(t.dataset.screen);
    });
  });

  /* ========================================================================
     5. Interactive Mini Koshin Treemap Playground
     ======================================================================== */
  const DEMO_TREE = {
    name: "C:\\",
    size: 295.6,
    children: [
      {
        name: "Users",
        size: 138.4,
        tone: 0,
        children: [
          { name: "AppData\\Local\\Temp", size: 68.2, tone: 0, note: "Xavfsiz tozalanadigan vaqtinchalik fayllar" },
          { name: ".gradle\\caches", size: 28.6, tone: 1, note: "Ehtiyot guruhi — build keshi" },
          { name: "Documents & Loyihalar", size: 26.4, tone: 5, note: "Himoyalangan shaxsiy fayllar" },
          { name: "npm & pip keshlari", size: 15.2, tone: 2, note: "Xavfsiz dastur keshlari" },
        ],
      },
      {
        name: "Program Files",
        size: 74.8,
        tone: 1,
        children: [
          { name: "Visual Studio", size: 36.2, tone: 1, note: "O‘rnatilgan dastur — tegilmaydi" },
          { name: "Android Studio", size: 21.5, tone: 2, note: "O‘rnatilgan dastur — tegilmaydi" },
          { name: "Boshqa ilovalar", size: 17.1, tone: 3, note: "Himoyalangan tizim dasturlari" },
        ],
      },
      { name: "Windows", size: 46.2, tone: 2, note: "Operatsion tizim — himoyalangan" },
      { name: "SteamLibrary", size: 24.0, tone: 3, note: "O‘yinlar papkasi" },
      { name: "Boshqa", size: 12.2, tone: 4, note: "Kichik tizim fayllari" },
    ],
  };

  let currentDemoNode = DEMO_TREE;
  const demoContainer = document.getElementById("demoTreemap");
  const demoBreadcrumb = document.getElementById("demoBreadcrumb");
  const demoName = document.getElementById("demoName");
  const demoMeta = document.getElementById("demoMeta");
  const demoResetBtn = document.getElementById("demoResetBtn");

  function layoutDemo(items, w, h) {
    const total = items.reduce((s, i) => s + i.size, 0);
    const out = [];
    let x = 0;
    let y = 0;
    let rw = w;
    let rh = h;
    let rem = total;

    items.forEach((item, idx) => {
      const ratio = rem > 0 ? item.size / rem : 1;
      const isLast = idx === items.length - 1;
      if (rw >= rh) {
        const tw = isLast ? rw : rw * ratio;
        out.push({ item, x, y, w: tw, h: rh });
        x += tw;
        rw -= tw;
      } else {
        const th = isLast ? rh : rh * ratio;
        out.push({ item, x, y, w: rw, h: th });
        y += th;
        rh -= th;
      }
      rem -= item.size;
    });
    return out;
  }

  function renderDemo() {
    if (!demoContainer) return;
    const w = demoContainer.clientWidth || 560;
    const h = demoContainer.clientHeight || 360;
    const items = currentDemoNode.children || [];
    const rects = layoutDemo(items, w - 2, h - 2);
    demoContainer.innerHTML = "";

    const isSub = currentDemoNode !== DEMO_TREE;
    if (demoResetBtn) demoResetBtn.hidden = !isSub;
    if (demoBreadcrumb) {
      if (isSub) {
        demoBreadcrumb.innerHTML = `<button type="button" class="demo-crumb-btn" id="crumbRoot">C:\\</button><span class="muted">›</span><span>${currentDemoNode.name}</span>`;
        document.getElementById("crumbRoot")?.addEventListener("click", () => {
          currentDemoNode = DEMO_TREE;
          renderDemo();
        });
      } else {
        demoBreadcrumb.innerHTML = `<span>C:\\</span><span class="muted tiny" style="margin-left:auto">Ichkariga kirish uchun bosing</span>`;
      }
    }

    rects.forEach(({ item, x, y, w: tw, h: th }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "demo-tile";
      btn.style.left = `${(x + 2).toFixed(1)}px`;
      btn.style.top = `${(y + 2).toFixed(1)}px`;
      btn.style.width = `${Math.max(0, tw - 2).toFixed(1)}px`;
      btn.style.height = `${Math.max(0, th - 2).toFixed(1)}px`;
      btn.style.background = `var(--tm-${item.tone ?? 0})`;
      const share = Math.round((item.size / currentDemoNode.size) * 100);

      btn.innerHTML = `
        <span class="demo-tile-name">${item.name}</span>
        <span class="demo-tile-size num">${item.size.toFixed(1)} GB · ${share}%</span>
      `;
      btn.addEventListener("mouseenter", () => {
        if (demoName) demoName.textContent = item.name;
        if (demoMeta) {
          demoMeta.textContent = `${item.size.toFixed(1)} GB (${share}%)${item.note ? " · " + item.note : item.children ? " · Ichkariga kirish uchun bosing" : ""}`;
        }
      });
      btn.addEventListener("click", () => {
        if (item.children) {
          currentDemoNode = item;
          renderDemo();
        } else if (demoName && demoMeta) {
          demoName.textContent = item.name;
          demoMeta.textContent = `${item.size.toFixed(1)} GB · ${item.note || ""}`;
        }
      });
      demoContainer.appendChild(btn);
    });
  }

  demoResetBtn?.addEventListener("click", () => {
    currentDemoNode = DEMO_TREE;
    renderDemo();
  });
  window.addEventListener("resize", renderDemo);
  renderDemo();

  /* ========================================================================
     6. Live GitHub Releases Integration & 1-Click Installer Download
     ======================================================================== */
  function formatMb(bytes) {
    if (!bytes || !Number.isFinite(bytes)) return DEFAULT_RELEASE.sizeLabel;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function applyReleaseToDom(rel) {
    activeRelease = rel;
    document.querySelectorAll("[data-download-btn]").forEach((el) => {
      el.setAttribute("href", rel.url);
      el.setAttribute("download", rel.fileName);
    });
    document.querySelectorAll("[data-version-badge]").forEach((el) => {
      el.textContent = `v${rel.version}`;
    });
    document.querySelectorAll("[data-download-meta]").forEach((el) => {
      el.textContent = `Bepul · v${rel.version} · ${rel.sizeLabel} (.exe)`;
    });
    const shaEl = document.getElementById("shaValue");
    if (shaEl && rel.sha256) shaEl.textContent = rel.sha256;
  }

  fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
    headers: { Accept: "application/vnd.github+json" },
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      const version = String(data.tag_name || "").replace(/^v/i, "") || DEFAULT_RELEASE.version;
      const exe = (data.assets || []).find((a) => String(a.name || "").toLowerCase().endsWith(".exe"));
      if (!exe) return;
      applyReleaseToDom({
        version,
        sizeLabel: formatMb(exe.size),
        url: exe.browser_download_url,
        fileName: exe.name,
        sha256: DEFAULT_RELEASE.sha256,
      });
    })
    .catch(() => {
      // Offline or rate-limited: fallback URL already points directly to v1.0.0 installer
    });

  // Post-click Animated Download & SmartScreen Guide Modal (never blocks real download!)
  const dlModal = document.getElementById("dlModal");
  const dlModalFile = document.getElementById("dlModalFile");
  const dlRetryLink = document.getElementById("dlRetryLink");
  const dlCopySha = document.getElementById("dlCopySha");
  const dlModalClose = document.getElementById("dlModalClose");
  const dlModalDone = document.getElementById("dlModalDone");
  const ssStage = document.getElementById("ssStage");
  const ssAppName = document.getElementById("ssAppName");
  const ssPills = [...document.querySelectorAll("[data-ss-step]")];

  let ssStepTimer = 0;

  function setSmartScreenStep(step) {
    if (!ssStage) return;
    ssStage.dataset.step = String(step);
    ssPills.forEach((p) => {
      p.classList.toggle("is-active", p.dataset.ssStep === String(step));
    });
  }

  function startSmartScreenLoop() {
    clearInterval(ssStepTimer);
    setSmartScreenStep(1);
    let cur = 1;
    ssStepTimer = window.setInterval(() => {
      cur = cur === 1 ? 2 : 1;
      setSmartScreenStep(cur);
    }, 2800);
  }

  function openDownloadModal() {
    if (!dlModal) return;
    if (dlModalFile) {
      dlModalFile.textContent = `${activeRelease.fileName} · ${activeRelease.sizeLabel}`;
    }
    if (ssAppName) ssAppName.textContent = activeRelease.fileName;
    if (dlRetryLink) {
      dlRetryLink.setAttribute("href", activeRelease.url);
      dlRetryLink.setAttribute("download", activeRelease.fileName);
    }
    if (dlCopySha) dlCopySha.textContent = "SHA-256 nusxalash";
    dlModal.hidden = false;
    startSmartScreenLoop();
  }

  function closeDownloadModal() {
    if (!dlModal) return;
    dlModal.hidden = true;
    clearInterval(ssStepTimer);
  }

  ssPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      clearInterval(ssStepTimer);
      setSmartScreenStep(Number(pill.dataset.ssStep) || 1);
    });
  });

  document.querySelectorAll("[data-download-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDownloadModal();
    });
  });

  dlModalClose?.addEventListener("click", closeDownloadModal);
  dlModalDone?.addEventListener("click", closeDownloadModal);
  dlModal?.addEventListener("mousedown", (e) => {
    if (e.target === dlModal) closeDownloadModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dlModal && !dlModal.hidden) closeDownloadModal();
  });

  dlCopySha?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(activeRelease.sha256);
      dlCopySha.textContent = "Nusxalandi ✓";
      setTimeout(() => {
        if (dlCopySha) dlCopySha.textContent = "SHA-256 nusxalash";
      }, 2200);
    } catch {
      dlCopySha.textContent = activeRelease.sha256.slice(0, 16) + "…";
    }
  });
})();
