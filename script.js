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
    "Amar Sufiyan — AI Systems, Full-Stack & Application Security Architect",
    "Site: https://little-sufi.pages.dev | Live Studio: https://little-sufi.pages.dev/studio/",
    "GitHub: https://github.com/Little-Sufi | LinkedIn: https://www.linkedin.com/in/amarsufiyankc",
    "Flagship Build: OMNIFORGE Studio — 12-agent swarm engine, 20+ AI adapters with dynamic model sync, 4-tier command risk sandbox, 215+ Pytest tests, Mobile Remote Control, & ~25 MB Tauri 2 + Rust desktop app."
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
      swarmNodesEl.innerHTML = "";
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
      riskResult.innerHTML = `<span class="${res.cls}">${res.badge}</span><p style="margin:0.55rem 0 0;color:#cbd5e1;">${res.detail}</p>`;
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

  // Engineering Case Study Modal (projects.html)
  const CASE_STUDIES = [
    {
      meta: "FLAGSHIP ECOSYSTEM · PYTHON / TYPESCRIPT / RUST",
      title: "OMNIFORGE Studio — Autonomous AI IDE & Swarm Platform",
      body: `
        <p><strong>Created by Amar Sufiyan:</strong> Designed from first principles to remove cloud vendor lock-in, Electron bloat, and unverified LLM shell hallucinations.</p>
        <ul>
          <li><strong>Architecture:</strong> Decoupled FastAPI/WebSocket backend, 12-agent swarm bus, 20+ universal model adapters (cloud &amp; local Ollama/vLLM), and 8-tier persistent memory.</li>
          <li><strong>Native Desktop:</strong> Built with Tauri 2 + Rust + WebView2 + PyInstaller sidecar (~25 MB compressed), keeping RAM footprint low compared to ~200 MB Electron installers.</li>
          <li><strong>Live Web Instance:</strong> Standalone browser IDE running right on this site at <a href="studio/index.html" class="accent">/studio/</a>.</li>
        </ul>
      `
    },
    {
      meta: "AI ENGINE · MULTI-PROVIDER ROUTING & OOM RECOVERY",
      title: "@omniforge/ai-engine — Resilient Model Routing & Context Management",
      body: `
        <p><strong>Engineering Focus:</strong> Seamless failover and hardware-adaptive context tuning across 20+ free/BYO-key providers and local GPUs.</p>
        <ul>
          <li><strong>Adaptive Context Windows:</strong> Tunes <code>num_ctx</code> dynamically per local model architecture and automatically recovers from CUDA out-of-memory errors.</li>
          <li><strong>Anti-Hallucination &amp; Multi-Format Parser:</strong> Parses XML/JSON/Qwen tool-call schemas cleanly and intercepts simulated terminal logs before reaching users.</li>
          <li><strong>Verified Coverage:</strong> Backed by 25 automated Pytest tests across adapters, key vaults, and routing strategies.</li>
        </ul>
      `
    },
    {
      meta: "SECURITY ARCHITECTURE · DEFENSE-IN-DEPTH",
      title: "Execution Sandbox — Path Jailing, Risk Tiers & Secret Hygiene",
      body: `
        <p><strong>Engineering Focus:</strong> Enabling autonomous agent tool execution and authorized security lab workflows safely.</p>
        <ul>
          <li><strong>FilesystemGuard:</strong> Canonical root validation preventing symlink escapes, null-byte poisoning, and directory traversal.</li>
          <li><strong>CommandRiskClassifier (Tiers 0–3):</strong> Separates read-only commands, safe builds, monitored tooling, and destructive actions blocked without approval.</li>
          <li><strong>SecretSanitizer:</strong> Redacts API tokens, JWTs, and database URIs automatically prior to memory or disk storage.</li>
        </ul>
      `
    },
    {
      meta: "CONNECTORS & MCP · EXTENSIBILITY",
      title: "@omniforge/connectors & @omniforge/plugins — MCP Protocol Subsystem",
      body: `
        <p><strong>Engineering Focus:</strong> Standardizing agent integrations cleanly across external tools and sandboxed extensions.</p>
        <ul>
          <li>Supports <code>stdio</code>, <code>SSE</code>, and <code>WebSocket</code> Model Context Protocol (MCP) transports.</li>
          <li>24 production connector blueprints across Cloud, DevOps, Databases, and developer productivity.</li>
          <li>Isolated plugin capability grants separating Filesystem, Network, and Terminal permissions (tested via Pytest).</li>
        </ul>
      `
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
    modalBody.innerHTML = item.body;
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
          msgInput.value = `Hi Amar — reaching out regarding a ${role} opportunity. Checked out little-sufi.dev and OMNIFORGE Studio and would love to connect.`;
        }
      });
    });
  }

  // Contact form handler: validates & copies formatted inquiry for LinkedIn/direct send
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

      const formattedMsg = `Technical Inquiry for Amar Sufiyan (little-sufi.dev)\nFrom: ${name} <${email}>\n\n${message}`;
      try {
        await navigator.clipboard.writeText(formattedMsg);
        formStatus.innerHTML = 'Message copied to clipboard. Send directly to Amar on <a href="https://www.linkedin.com/in/amarsufiyankc" target="_blank" rel="noopener" class="accent">LinkedIn (amarsufiyankc) ↗</a>.';
        formStatus.className = "form-status ok";
      } catch {
        formStatus.innerHTML = 'Connect directly with Amar on <a href="https://www.linkedin.com/in/amarsufiyankc" target="_blank" rel="noopener" class="accent">linkedin.com/in/amarsufiyankc ↗</a>.';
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
    { label: "Home · Amar Sufiyan Showcase", hint: "index.html", run: () => { window.location.href = "index.html"; } },
    { label: "OMNIFORGE Architecture & Swarm", hint: "omniforge.html", run: () => { window.location.href = "omniforge.html"; } },
    { label: "Launch Live OMNIFORGE Web Studio", hint: "studio/", run: () => { window.location.href = "studio/index.html"; } },
    { label: "Build Steps & Risk Guard Sandbox", hint: "steps.html", run: () => { window.location.href = "steps.html"; } },
    { label: "Engineering Work & Case Studies", hint: "projects.html", run: () => { window.location.href = "projects.html"; } },
    { label: "About Amar Sufiyan (Creator Bio)", hint: "about.html", run: () => { window.location.href = "about.html"; } },
    { label: "Connect · Direct Inquiries", hint: "contact.html", run: () => { window.location.href = "contact.html"; } },
    { label: "Open LinkedIn · amarsufiyankc ↗", hint: "external", run: () => { window.open("https://www.linkedin.com/in/amarsufiyankc", "_blank", "noopener"); } },
    { label: "Copy Engineering Summary", hint: "clipboard", run: () => copyBriefBtns[0]?.click() }
  ];

  const renderCommands = (query = "") => {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const matches = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.includes(q));
    cmdList.innerHTML = "";
    matches.forEach((cmd) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = `<span>${cmd.label}</span><span class="mono muted">${cmd.hint}</span>`;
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
