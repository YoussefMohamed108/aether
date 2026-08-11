(function () {
  "use strict";

  const config = window.AETHER_SITE_CONFIG || {};

  document.querySelectorAll("[data-download-link]").forEach((link) => {
    const url = config.downloadUrl || "./AetherSetup.exe";
    link.href = url;
    if (/^https?:\/\//i.test(url)) {
      link.removeAttribute("download");
      link.setAttribute("rel", "noopener noreferrer");
    } else {
      link.setAttribute("download", "AetherSetup.exe");
    }
  });

  document.querySelectorAll("[data-version]").forEach((item) => {
    item.textContent = config.version || "1.1.1";
  });

  document.querySelectorAll("[data-file-size]").forEach((item) => {
    item.textContent = config.installerSize || "150 MB";
  });

  document.querySelectorAll("[data-installer-hash]").forEach((item) => {
    item.textContent = config.installerSha256 || "Hash unavailable";
  });

  document.querySelectorAll("[data-support-email]").forEach((link) => {
    const email = config.supportEmail || "youssef.mohamed108@msa.edu.eg";
    link.href = `mailto:${email}`;
    if (link.textContent.includes("@")) link.textContent = email;
  });

  document.querySelectorAll("[data-github-link]").forEach((link) => {
    link.href = config.githubUrl || "https://github.com/YoussefMohamed108";
  });

  const header = document.querySelector("[data-header]");
  const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const copyButton = document.querySelector("[data-copy-hash]");
  copyButton?.addEventListener("click", async () => {
    const hash = config.installerSha256 || "";
    if (!hash) return;
    try {
      await navigator.clipboard.writeText(hash);
      copyButton.textContent = "Copied";
    } catch (_error) {
      const range = document.createRange();
      const hashNode = document.querySelector("[data-installer-hash]");
      if (hashNode) {
        range.selectNodeContents(hashNode);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      copyButton.textContent = "Hash selected";
    }
    window.setTimeout(() => { copyButton.textContent = "Copy hash"; }, 1800);
  });
})();
