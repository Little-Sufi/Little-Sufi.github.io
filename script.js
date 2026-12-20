(() => {
  // Set footer year across all pages
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Subtle radial spotlight tracking on cards
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest?.(".card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, { passive: true });

  // Hero Architecture Blueprint Switcher (index.html)
  const bpTabs = document.querySelectorAll(".bp-tab");
  const bpPanes = document.querySelectorAll(".bp-pane");
  if (bpTabs.length && bpPanes.length) {
    bpTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.bp;
        bpTabs.forEach((t) => t.classList.toggle("active", t === tab));
        bpPanes.forEach((p) => { p.hidden = p.id !== target; });
      });
    });
  }

  // Copy Engineering Summary
  const copyBriefBtns = document.querySelectorAll("[data-copy-brief]");
  const RECRUITER_BRIEF = [
    "Amar Sufiyan KC (@Little-Sufi) — Cybersecurity Specialist & Autonomous AI Systems Architect",
    "Portfolio: https://little-sufi.pages.dev | Studio: https://little-sufi.pages.dev/studio/",
    "GitHub: https://github.com/Little-Sufi | LinkedIn: https://www.linkedin.com/in/amarsufiyankc",
    "Core Systems: OMNIFORGE (12-agent IDE & ~25 MB Tauri desktop, 207 backend tests passing), SecLoop (OWASP 2025 + --posture + AI Assistant, 7/7 E2E), SOCPulse (SIEM + SQLite Watcher + AI Analyst, 6/6 tests), ESP32-R3X (RF/Wireless, 52/52 tests), VICTOR (Gemini Live + Ollama + MCP, 195/195 tests)."
  ].join("\n");

  copyBriefBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(RECRUITER_BRIEF);
        btn.textContent = "Summary Copied ✓";
        setTimeout(() => { btn.textContent = original; }, 2000);
      } catch {
        btn.textContent = "Copy unavailable";
      }
    });
  });

  // Swarm Topology Explorer (omniforge.html)
  const SWARM_MODES = {
    parallel: {
      nodes: ["Master Orchestrator", "Concurrent Queue", "Frontend + Backend + Test Agents", "FileLock Manager"],
      desc: "Parallel Swarm splits independent modules across agents running concurrently with strict concurrent file-lock synchronization — built for multi-module generation and parallel test sweeps."
    },
    hierarchical: {
      nodes: ["Master Orchestrator", "Software Architect", "Dev + Security Reviewer", "QA Verification"],
      desc: "Hierarchical Swarm mirrors a senior engineering org: the orchestrator assigns module contracts to specialized leads who delegate and loop back through review gates."
    },
    competitive: {
      nodes: ["Shared Task Spec", "Candidate Agent A vs Agent B", "Benchmark & Risk Scorer", "Optimal Patch Selected"],
      desc: "Competitive Swarm pits rival agent solutions against each other while a deterministic scoring pass selects the cleanest, lowest-risk implementation."
    },
    hybrid: {
      nodes: ["Hierarchical Plan", "Critical-Path Competitive Branch", "Parallel Implementation", "Sanitized Commit"],
      desc: "Hybrid Swarm decomposes macro milestones hierarchically while invoking competitive selection purely on high-stakes security or algorithmic bottlenecks."
    }
  };

  const swarmBtns = document.querySelectorAll(".swarm-btn");
  const swarmNodesEl = document.getElementById("swarmNodes");
  const swarmDescEl = document.getElementById("swarmDesc");
  if (swarmBtns.length && swarmNodesEl && swarmDescEl) {
    const renderSwarm = (mode) => {
      const data = SWARM_MODES[mode];
      if (!data) return;
      swarmNodesEl.replaceChildren();
      data.nodes.forEach((label, idx) => {
        const span = document.createElement("span");
        span.className = "swarm-node";
        span.textContent = label;
        swarmNodesEl.appendChild(span);
        if (idx < data.nodes.length - 1) {
          const arr = document.createElement("span");
          arr.className = "swarm-arrow";
          arr.textContent = "→";
          swarmNodesEl.appendChild(arr);
        }
      });
      swarmDescEl.textContent = data.desc;
    };

    swarmBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        swarmBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderSwarm(btn.dataset.swarm);
      });
    });
    renderSwarm("parallel");
  }

  // Interactive Steps Switcher (steps.html)
  const stepTabs = document.querySelectorAll(".step-tab");
  const stepPanels = document.querySelectorAll(".step-panel");
  if (stepTabs.length && stepPanels.length) {
    stepTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.dataset.step;
        stepTabs.forEach((t) => t.classList.toggle("active", t === tab));
        stepPanels.forEach((p) => { p.hidden = p.id !== targetId; });
      });
    });
  }

  // CommandRiskClassifier Interactive Demo (steps.html)
  const riskInput = document.getElementById("riskInput");
  const riskCheckBtn = document.getElementById("riskCheckBtn");
  const riskResult = document.getElementById("riskResult");
  const riskChips = document.querySelectorAll(".risk-chip");

  const classifyCommand = (cmdRaw) => {
    const cmd = cmdRaw.trim();
    if (!cmd) return { badge: "Enter a command", cls: "tag", detail: "Type any OS command or pick a preset above." };

    if (/(\.\.\/|\.\.\\|%2e%2e|\x00)/i.test(cmd)) {
      return {
        badge: "BLOCKED · FilesystemGuard",
        cls: "tag tag-danger",
        detail: "Path traversal / escape sequence detected. Canonical root validation rejects relative parent escapes before execution."
      };
    }
    if (/(rm\s+-rf|sudo\b|mkfs|dd\s+if=|curl[^|]*\|\s*(sh|bash)|shutdown|chmod\s+777)/i.test(cmd)) {
      return {
        badge: "TIER 3 · Dangerous / Blocked",
        cls: "tag tag-danger",
        detail: "Destructive or privileged operation blocked by CommandRiskClassifier unless explicit human approval is granted."
      };
    }
    if (/(pip\s+install|npm\s+install|docker\s+run|apt\s+install|nmap\b|gobuster\b)/i.test(cmd)) {
      return {
        badge: "TIER 2 · System / Active Tooling",
        cls: "tag tag-warn",
        detail: "Monitored execution tier: requires connected Local Terminal Bridge & audit trail logging."
      };
    }
    if (/(npm\s+run\s+build|pytest\b|cargo\s+check|git\s+commit|vite\s+build|tsc\b)/i.test(cmd)) {
      return {
        badge: "TIER 1 · Safe Mutation",
        cls: "tag tag-accent",
        detail: "Standard build or verification mutation allowed inside sandbox root with structured audit logging."
      };
    }
    if (/^(git\s+status|ls\b|cat\b|grep\b|rg\b|pwd\b|whoami\b|python3\s+--version)/i.test(cmd)) {
      return {
        badge: "TIER 0 · Read-Only (Auto-Approved)",
        cls: "tag tag-green",
        detail: "Non-destructive inspection command auto-approved inside jailed workspace boundaries."
      };
    }
    return {
      badge: "TIER 1–2 · Policy Evaluated",
      cls: "tag tag-accent",
      detail: "Evaluated against FilesystemGuard workspace boundaries and sanitized by SecretSanitizer before logging output."
    };
  };

  if (riskInput && riskCheckBtn && riskResult) {
    const evaluate = () => {
      const res = classifyCommand(riskInput.value);
      const badgeEl = document.createElement("span");
      badgeEl.className = res.cls;
      badgeEl.textContent = res.badge;
      const pEl = document.createElement("p");
      pEl.className = "risk-detail";
      pEl.textContent = res.detail;
      riskResult.replaceChildren(badgeEl, pEl);
    };
    riskCheckBtn.addEventListener("click", evaluate);
    riskInput.addEventListener("keydown", (e) => { if (e.key === "Enter") evaluate(); });
    riskChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        riskInput.value = chip.dataset.cmd || chip.textContent;
        evaluate();
      });
    });
    evaluate();
  }

  // Project category filtering (projects.html)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        projectCards.forEach((card) => {
          card.hidden = !(filter === "all" || card.dataset.category === filter);
        });
      });
    });
  }

  // Structured Engineering Case Studies (zero raw HTML interpolation -> DOM XSS free)
  const CASE_STUDIES = [
    {
      meta: "FLAGSHIP ECOSYSTEM · PYTHON / TYPESCRIPT / RUST",
      title: "OMNIFORGE Studio — Autonomous AI IDE & Swarm Platform",
      lead: "Designed from first principles by Amar Sufiyan KC to eliminate cloud vendor lock-in, Electron bloat, and unverified LLM shell claims.",
      points: [
        "Decoupled FastAPI/WebSocket backend, 12-agent swarm bus, 20+ universal model adapters, dynamic key-based model filtering, and 8-tier persistent memory.",
        "Native ~25 MB desktop build via Tauri 2 + Rust + WebView2 + PyInstaller sidecar with Mobile Remote Control over LAN or quick tunnels.",
        "Full browser studio (/studio/) featuring Monaco-style editing, talk-to-write voice input, file attachments, instant rollback, and Local Terminal Bridge."
      ],
      links: [
        { label: "Launch Live Studio →", href: "studio/index.html" },
        { label: "GitHub Repo ↗", href: "https://github.com/Little-Sufi/OMNIFORGE", ext: true }
      ]
    },
    {
      meta: "AI ENGINE · MULTI-PROVIDER ROUTING & OOM RECOVERY",
      title: "@omniforge/ai-engine — Resilient Model Routing & Context Management",
      lead: "Seamless failover, dynamic active-model sync, and hardware-adaptive context tuning across 20+ cloud/local runtimes.",
      points: [
        "Dynamically queries attached API keys and local Ollama/vLLM endpoints to list only active models (preventing discontinued 404/410 model errors).",
        "Adaptive num_ctx sizing and automatic recovery from CUDA out-of-memory errors on consumer GPUs.",
        "Multi-format tool-call parser (XML, Qwen <arg_key>, JSON, <function>) backed by 53 passing Pytest unit tests."
      ],
      links: [
        { label: "Inspect Monorepo Matrix →", href: "omniforge.html" }
      ]
    },
    {
      meta: "SECURITY ARCHITECTURE · DEFENSE-IN-DEPTH",
      title: "Execution Sandbox — Path Jailing, Risk Tiers & Secret Hygiene",
      lead: "Treats all LLM output as untrusted input through deterministic OS and filesystem enforcement.",
      points: [
        "FilesystemGuard: canonical root path resolution rejecting ../ traversals, symlink escapes, and null-byte poisoning.",
        "CommandRiskClassifier (Tiers 0–3): separates auto-approved read-only inspection from builds, monitored tooling, and dangerous commands.",
        "SecretSanitizer: strips API keys, JWTs, PATs, and database URIs prior to logging or memory storage."
      ],
      links: [
        { label: "Test Interactive Risk Sandbox →", href: "steps.html#risk-lab" }
      ]
    },
    {
      meta: "CONNECTORS & MCP · EXTENSIBILITY",
      title: "@omniforge/connectors & @omniforge/plugins — MCP Protocol Subsystem",
      lead: "Standardized tool integration across Model Context Protocol transports and capability-gated plugins.",
      points: [
        "Supports stdio, Server-Sent Events (SSE), and WebSocket MCP client and server transports.",
        "24 connector blueprints covering Cloud, DevOps, Databases, and developer tooling.",
        "Isolated plugin permission boundaries separating Filesystem, Network, and Terminal scopes."
      ],
      links: [
        { label: "Explore Swarm & MCP Topologies →", href: "omniforge.html" }
      ]
    },
    {
      meta: "DEFENSIVE SECURITY · SIEM & HOST TELEMETRY",
      title: "SOCPulse — Host Telemetry, Continuous FolderMonitor & Splunk CIM Engine",
      lead: "100%-local SOC detection engineering pipeline built to eliminate duplicate re-alerts and false positives.",
      points: [
        "Collects live Linux journalctl, /var/log/auth.log, ss sockets, ps processes plus multi-file Windows Event JSONL (Event IDs 1102/4624/4625/4688/4720), UFW drops, and web access logs.",
        "SQLite-backed FolderMonitor tracks byte offsets per file so repeated scan cycles never duplicate historical alerts; correlates brute-force bursts to successful logons (T1110 → T1078).",
        "HTML-escapes all report fields (reporter.py & web UI) to block log-borne XSS, exports Splunk CIM JSON, and integrates an AI SOC Analyst & Command Assistant (6/6 Pytest tests passing)."
      ],
      links: [
        { label: "Open SOCPulse Workbench ↗", href: "https://little-sufi.github.io/SOCPulse/", ext: true },
        { label: "GitHub Repo ↗", href: "https://github.com/Little-Sufi/SOCPulse", ext: true }
      ]
    },
    {
      meta: "OFFENSIVE APPSEC · OWASP TOP 10:2025 & CVSS v3.1",
      title: "SecLoop — Verification Pipeline & Unrestricted Passive Posture Auditor",
      lead: "Replaces noisy vulnerability guesswork with differential baseline verification and safe unrestricted posture auditing.",
      points: [
        "Unrestricted passive HTTP posture auditor (--posture & Web Workbench) inspects HSTS, CSP, Clickjacking (X-Frame-Options / frame-ancestors), nosniff, Referrer-Policy, CORS, cookies & secret exposure across any public domain.",
        "Eliminates soft-404 HTML false positives and broad DB keyword misdetections in A01–A10 scans; includes OMNIFORGE Local Bridge fallback when browser CORS blocks direct fetches.",
        "Computes exact FIRST.org CVSS v3.1 base scores/vectors and integrates a multi-provider AI Security & CLI Command Assistant (7/7 E2E tests passing)."
      ],
      links: [
        { label: "Open SecLoop Workbench ↗", href: "https://little-sufi.github.io/SecLoop/", ext: true },
        { label: "GitHub Repo ↗", href: "https://github.com/Little-Sufi/SecLoop", ext: true }
      ]
    },
    {
      meta: "HARDWARE & WIRELESS SECURITY · EMBEDDED C/C++",
      title: "ESP32-R3X — Multi-Band Wireless, RF & Automotive Security Platform",
      lead: "Touchscreen ESP32-S3 platform unifying authorized RF assessment with real-time defensive wireless monitoring.",
      points: [
        "Multi-radio coverage: 802.11 Wi-Fi (PMKID & Deauth detection), CC1101 Sub-GHz (300–928 MHz replay & jamming alerts), NRF24L01+ ESB/MouseJack, BLE 5.0 (skimmer & AirTag tracker alerts), PN532 RFID/NFC, and 500k CAN Bus.",
        "Zero-setup deployment via a browser USB Web Flasher and Bluetooth/SoftAP Companion PWA.",
        "Validated across 52 automated hardware and subsystem checks covering Wi-Fi, NRF, BLE, Sub-GHz, IR, RFID, and GPS."
      ],
      links: [
        { label: "Open ESP32-R3X Site ↗", href: "https://little-sufi.github.io/ESP32-R3X/", ext: true },
        { label: "GitHub Repo ↗", href: "https://github.com/Little-Sufi/ESP32-R3X", ext: true }
      ]
    },
    {
      meta: "AUTONOMOUS OPERATOR · VOICE/VISION AI & STDIO MCP",
      title: "VICTOR — Multi-Tier AI Companion & Permission-Gated Operator",
      lead: "Virtual Intelligence Created to Outsmart Reality — low-latency failover across cloud multimodal audio/vision and local LLMs.",
      points: [
        "Zero-collision provider failover from Gemini Live bidirectional audio/vision to OpenAI and dynamic local Ollama model discovery.",
        "Standalone stdio MCP servers (security_posture and pc_manager) with permission-gated OS execution, DSP voice pipeline, PySide6 desktop GUI, and Android bridge.",
        "Verified across 195 passing automated Pytest tests with zero syntax errors."
      ],
      links: [
        { label: "Open VICTOR Portal ↗", href: "https://little-sufi.github.io/victor/", ext: true },
        { label: "GitHub Repo ↗", href: "https://github.com/Little-Sufi/victor", ext: true }
      ]
    },
    {
      meta: "SECURITY RESEARCH · CURRICULUM & LAB MANUALS",
      title: "Security Engineering Vaults (CEH-v13 · CPENT-iLabs · Kali Handbook)",
      lead: "Structured offensive & defensive reference portals backed by syntax-verified scripts and zero broken documentation links.",
      points: [
        "CEH-v13: Interactive 21-module ethical hacking study tracker paired with 79 syntax-verified Python security lab scripts.",
        "CPENT-iLabs: Hands-on operational manuals for double-pivoting, Active Directory Kerberos exploitation, binary analysis, and IoT assessments.",
        "Kali Linux Tools Handbook: 12-domain field reference covering Reconnaissance, Web/DB Testing, Wireless, Post-Exploitation, and DFIR."
      ],
      links: [
        { label: "CEH-v13 Portal ↗", href: "https://little-sufi.github.io/CEH-v13/", ext: true },
        { label: "CPENT-iLabs ↗", href: "https://little-sufi.github.io/CPENT-iLabs/", ext: true },
        { label: "Kali Handbook ↗", href: "https://little-sufi.github.io/Kali-Linux-Tools-Handbook/", ext: true }
      ]
    }
  ];

  const caseModal = document.getElementById("caseModal");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const openCase = (idx) => {
    const item = CASE_STUDIES[Number(idx)];
    if (!item || !caseModal) return;
    modalMeta.textContent = item.meta;
    modalTitle.textContent = item.title;
    const pLead = document.createElement("p");
    pLead.textContent = item.lead;
    const ul = document.createElement("ul");
    item.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });
    const linkRow = document.createElement("div");
    linkRow.className = "row-gap";
    item.links.forEach((lk, i) => {
      const a = document.createElement("a");
      a.href = lk.href;
      a.textContent = lk.label;
      a.className = i === 0 ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm";
      if (lk.ext) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      linkRow.appendChild(a);
    });
    modalBody.replaceChildren(pLead, ul, linkRow);
    caseModal.hidden = false;
  };
  const closeCase = () => { if (caseModal) caseModal.hidden = true; };

  document.querySelectorAll("[data-case]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openCase(el.dataset.case);
    });
  });
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeCase);
  if (caseModal) {
    caseModal.addEventListener("click", (e) => { if (e.target === caseModal) closeCase(); });
  }

  // Recruiter role quick-select pills (contact.html)
  const rolePills = document.querySelectorAll(".role-pill");
  const roleHiddenInput = document.getElementById("roleInput");
  const msgInput = document.getElementById("messageInput");
  if (rolePills.length) {
    rolePills.forEach((pill) => {
      pill.addEventListener("click", () => {
        rolePills.forEach((p) => p.classList.toggle("active", p === pill));
        const role = pill.dataset.role || pill.textContent.trim();
        if (roleHiddenInput) roleHiddenInput.value = role;
        if (msgInput && !msgInput.value.trim()) {
          msgInput.value = `Hi Amar — reaching out regarding a ${role} opportunity. Checked out little-sufi.dev and would love to connect.`;
        }
      });
    });
  }

  // Contact form handler: safe DOM rendering without innerHTML interpolation
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("nameInput")?.value.trim() || "";
      const email = document.getElementById("emailInput")?.value.trim() || "";
      const message = document.getElementById("messageInput")?.value.trim() || "";

      if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = "Please enter your name, a valid work email, and a short note.";
        formStatus.className = "form-status err";
        return;
      }

      const formattedMsg = `Technical Inquiry for Amar Sufiyan KC (little-sufi.dev)\nFrom: ${name} <${email}>\n\n${message}`;
      const liLink = document.createElement("a");
      liLink.href = "https://www.linkedin.com/in/amarsufiyankc";
      liLink.target = "_blank";
      liLink.rel = "noopener";
      liLink.className = "accent";
      liLink.textContent = "LinkedIn (amarsufiyankc) ↗";
      try {
        await navigator.clipboard.writeText(formattedMsg);
        formStatus.replaceChildren("Message copied to clipboard. Send directly to Amar on ", liLink, ".");
        formStatus.className = "form-status ok";
      } catch {
        formStatus.replaceChildren("Connect directly with Amar on ", liLink, ".");
        formStatus.className = "form-status ok";
      }
    });
  }

  // Quick-jump multi-page Command Palette (Ctrl/Cmd + K)
  const cmdModal = document.getElementById("cmdModal");
  const cmdTrigger = document.getElementById("cmdTrigger");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");

  const COMMANDS = [
    { label: "Home · Amar Sufiyan KC Portfolio Hub", hint: "index.html", run: () => { window.location.href = "index.html"; } },
    { label: "All 9 Systems & Architecture Deep-Dives", hint: "projects.html", run: () => { window.location.href = "projects.html"; } },
    { label: "OMNIFORGE Architecture & Swarm", hint: "omniforge.html", run: () => { window.location.href = "omniforge.html"; } },
    { label: "Launch Live OMNIFORGE Web Studio", hint: "studio/", run: () => { window.location.href = "studio/index.html"; } },
    { label: "Build Steps & Risk Guard Sandbox", hint: "steps.html", run: () => { window.location.href = "steps.html"; } },
    { label: "SecLoop OWASP & CVSS Workbench ↗", hint: "external", run: () => { window.open("https://little-sufi.github.io/SecLoop/", "_blank", "noopener"); } },
    { label: "SOCPulse SIEM Triage Workbench ↗", hint: "external", run: () => { window.open("https://little-sufi.github.io/SOCPulse/", "_blank", "noopener"); } },
    { label: "ESP32-R3X Hardware & Web Flasher ↗", hint: "external", run: () => { window.open("https://little-sufi.github.io/ESP32-R3X/", "_blank", "noopener"); } },
    { label: "VICTOR AI Operator Portal ↗", hint: "external", run: () => { window.open("https://little-sufi.github.io/victor/", "_blank", "noopener"); } },
    { label: "About Amar Sufiyan KC", hint: "about.html", run: () => { window.location.href = "about.html"; } },
    { label: "Connect · Direct Inquiries", hint: "contact.html", run: () => { window.location.href = "contact.html"; } },
    { label: "GitHub Profile · @Little-Sufi ↗", hint: "external", run: () => { window.open("https://github.com/Little-Sufi", "_blank", "noopener"); } },
    { label: "LinkedIn Profile · amarsufiyankc ↗", hint: "external", run: () => { window.open("https://www.linkedin.com/in/amarsufiyankc", "_blank", "noopener"); } },
    { label: "Copy Engineering Summary", hint: "clipboard", run: () => copyBriefBtns[0]?.click() }
  ];

  const renderCommands = (query = "") => {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const matches = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.includes(q));
    cmdList.replaceChildren();
    matches.forEach((cmd) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      const sLabel = document.createElement("span");
      sLabel.textContent = cmd.label;
      const sHint = document.createElement("span");
      sHint.className = "mono muted";
      sHint.textContent = cmd.hint;
      btn.append(sLabel, sHint);
      btn.addEventListener("click", () => {
        cmd.run();
        closeCmd();
      });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  };

  const openCmd = () => {
    if (!cmdModal || !cmdInput) return;
    cmdModal.hidden = false;
    cmdInput.value = "";
    renderCommands("");
    cmdInput.focus();
  };
  const closeCmd = () => { if (cmdModal) cmdModal.hidden = true; };

  if (cmdTrigger) cmdTrigger.addEventListener("click", openCmd);
  if (cmdInput) cmdInput.addEventListener("input", () => renderCommands(cmdInput.value));
  if (cmdModal) {
    cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdModal?.hidden ? openCmd() : closeCmd();
    } else if (e.key === "Escape") {
      closeCase();
      closeCmd();
    }
  });
})();
