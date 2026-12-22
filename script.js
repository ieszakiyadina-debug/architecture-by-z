const projects = [
  {
    no: 1,
    nama: "EH House",
    luas: 390,
    tahun: 2014,
    lokasi: "Bandung",
    jenis: "Hunian"
  },
  {
    no: 2,
    nama: "Vida Bekasi Marketing Office",
    luas: 1563,
    tahun: 2014,
    lokasi: "Bantargebang",
    jenis: "Institusional"
  },
  {
    no: 3,
    nama: "IH Residence",
    luas: 1950,
    tahun: 2015,
    lokasi: "Bandung",
    jenis: "Hunian"
  },
  {
    no: 4,
    nama: "AW Residence",
    luas: 812,
    tahun: 2017,
    lokasi: "Jakarta",
    jenis: "Hunian"
  },
  {
    no: 5,
    nama: "Binus School Bekasi",
    luas: 1500,
    tahun: 2018,
    lokasi: "Bantargebang",
    jenis: "Pendidikan"
  }
];

function formatNumber(num) {
  return num.toLocaleString("id-ID");
}

function renderStats() {
  const grid = document.getElementById("statsGrid");
  if (!grid) return;

  const totalProjects = projects.length;
  const totalArea = projects.reduce((acc, p) => acc + p.luas, 0);
  const avgArea = totalArea / totalProjects;
  const maxProject = projects.reduce((max, p) => (p.luas > max.luas ? p : max), projects[0]);
  const minProject = projects.reduce((min, p) => (p.luas < min.luas ? p : min), projects[0]);
  const diffArea = maxProject.luas - minProject.luas;

  const stats = [
    {
      label: "Jumlah Proyek",
      value: `${totalProjects} proyek`,
      sub: "Rentang tahun 2014–2018"
    },
    {
      label: "Total Luas Bangunan",
      value: `${formatNumber(totalArea)} m²`,
      sub: "Akumulasi 5 proyek"
    },
    {
      label: "Rata-rata Luas",
      value: `${formatNumber(avgArea)} m²`,
      sub: `${formatNumber(totalArea)} : ${totalProjects} proyek`
    },
    {
      label: "Luas Terbesar",
      value: `${formatNumber(maxProject.luas)} m²`,
      sub: maxProject.nama
    },
    {
      label: "Luas Terkecil",
      value: `${formatNumber(minProject.luas)} m²`,
      sub: minProject.nama
    },
    {
      label: "Selisih Terbesar–Terkecil",
      value: `${formatNumber(diffArea)} m²`,
      sub: `${formatNumber(maxProject.luas)} - ${formatNumber(minProject.luas)}`
    }
  ];

  grid.innerHTML = stats
    .map(
      (s) => `
      <article class="stat-card">
        <div class="stat-label">${s.label}</div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-sub">${s.sub}</div>
      </article>
    `
    )
    .join("");
}

function renderBreakdowns() {
  const years = [2014, 2015, 2016, 2017, 2018];
  const yearList = document.getElementById("yearList");
  if (yearList) {
    yearList.innerHTML = years
      .map((yr) => {
        const count = projects.filter((p) => p.tahun === yr).length;
        return `<li><span>${yr}</span><strong>${count} proyek</strong></li>`;
      })
      .join("");
  }

  const locations = ["Bandung", "Bantargebang", "Jakarta"];
  const locList = document.getElementById("locationList");
  if (locList) {
    locList.innerHTML = locations
      .map((loc) => {
        const count = projects.filter((p) => p.lokasi === loc).length;
        return `<li><span>${loc}</span><strong>${count} proyek</strong></li>`;
      })
      .concat(`<li><span>Total</span><strong>${projects.length} proyek</strong></li>`)
      .join("");
  }

  const types = ["Hunian", "Institusional", "Pendidikan"];
  const typeList = document.getElementById("typeList");
  if (typeList) {
    typeList.innerHTML = types
      .map((tp) => {
        const count = projects.filter((p) => p.jenis === tp).length;
        const pct = ((count / projects.length) * 100).toFixed(0);
        return `<li><span>${tp}</span><strong>${count} proyek (${pct}%)</strong></li>`;
      })
      .concat(`<li><span>Total</span><strong>${projects.length} proyek (100%)</strong></li>`)
      .join("");
  }
}

function renderTable(list) {
  const tbody = document.getElementById("projectTableBody");
  if (!tbody) return;

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#556270;">Tidak ada proyek yang cocok dengan filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = list
    .map(
      (p) => `
      <tr>
        <td>${p.no}</td>
        <td><strong>${p.nama}</strong></td>
        <td>${formatNumber(p.luas)} m²</td>
        <td>${p.tahun}</td>
        <td>${p.lokasi}</td>
        <td><span class="badge">${p.jenis}</span></td>
      </tr>
    `
    )
    .join("");
}

function setupFilters() {
  const searchInput = document.getElementById("searchInput");
  const typeFilter = document.getElementById("typeFilter");
  if (!searchInput || !typeFilter) return;

  function applyFilter() {
    const keyword = searchInput.value.trim().toLowerCase();
    const selectedType = typeFilter.value;

    const filtered = projects.filter((p) => {
      const matchType = selectedType === "Semua" || p.jenis === selectedType;
      const matchKeyword =
        p.nama.toLowerCase().includes(keyword) ||
        p.lokasi.toLowerCase().includes(keyword) ||
        String(p.tahun).includes(keyword);
      return matchType && matchKeyword;
    });

    renderTable(filtered);
  }

  searchInput.addEventListener("input", applyFilter);
  typeFilter.addEventListener("change", applyFilter);
}

function drawAreaChart() {
  const canvas = document.getElementById("areaChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  const padLeft = 68;
  const padRight = 28;
  const padTop = 32;
  const padBottom = 68;
  const chartW = w - padLeft - padRight;
  const chartH = h - padTop - padBottom;

  const maxVal = 2200;
  const stepY = 550;

  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  for (let val = 0; val <= maxVal; val += stepY) {
    const y = padTop + chartH - (val / maxVal) * chartH;

    ctx.strokeStyle = "#cbd8d2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(w - padRight, y);
    ctx.stroke();

    ctx.fillStyle = "#556270";
    ctx.fillText(formatNumber(val), padLeft - 10, y);
  }

  const slotW = chartW / projects.length;
  const barW = Math.min(76, slotW * 0.52);
  const maxArea = Math.max(...projects.map((p) => p.luas));

  projects.forEach((p, idx) => {
    const barH = (p.luas / maxVal) * chartH;
    const x = padLeft + idx * slotW + (slotW - barW) / 2;
    const y = padTop + chartH - barH;

    ctx.fillStyle = p.luas === maxArea ? "#f59e0b" : "#163a5f";
    ctx.fillRect(x, y, barW, barH);

    ctx.fillStyle = "#18202c";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`${formatNumber(p.luas)} m²`, x + barW / 2, y - 6);

    ctx.fillStyle = "#2d3a46";
    ctx.font = "12px system-ui, sans-serif";
    ctx.textBaseline = "top";
    const shortLabel = p.nama.length > 20 ? p.nama.slice(0, 18) + "…" : p.nama;
    ctx.fillText(shortLabel, x + barW / 2, padTop + chartH + 10);
    ctx.fillStyle = "#556270";
    ctx.fillText(`(${p.tahun})`, x + barW / 2, padTop + chartH + 26);
  });
}

function setupNavbar() {
  const navbar = document.getElementById("mainNavbar");
  const toggleBtn = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if (!toggleBtn || !navMenu || navLinks.length === 0) return;

  const targets = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  function setActiveLink(activeId) {
    navLinks.forEach((item) => {
      const isMatch = item.getAttribute("href") === `#${activeId}`;
      item.classList.toggle("active", isMatch);
    });
  }

  function updateOnScroll() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
    }

    const scrollPos = window.scrollY + 120;
    let currentId = targets[0].id;

    for (const item of targets) {
      if (item.el.offsetTop <= scrollPos) {
        currentId = item.id;
      }
    }

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom && targets.length > 0) {
      currentId = targets[targets.length - 1].id;
    }

    setActiveLink(currentId);
  }

  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      if (targetId) {
        setActiveLink(targetId);
      }
      navMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();
}

function setupScrollTop() {
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (!scrollBtn) return;

  function toggleVisibility() {
    if (window.scrollY > 240) {
      scrollBtn.classList.add("visible");
    } else {
      scrollBtn.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupPopup() {
  const openBtn = document.getElementById("openPopupBtn");
  const closeBtn = document.getElementById("closePopupBtn");
  const closeBtnBottom = document.getElementById("closePopupBtnBottom");
  const modal = document.getElementById("infoModal");
  if (!openBtn || !modal) return;

  function openModal() {
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (closeBtnBottom) closeBtnBottom.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initApp() {
  renderStats();
  renderBreakdowns();
  renderTable(projects);
  setupFilters();
  drawAreaChart();
  setupNavbar();
  setupScrollTop();
  setupPopup();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
