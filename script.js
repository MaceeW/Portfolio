/**
 * Macee Weisenburger — Warm Editorial Data Visualization Portfolio
 * Category filtering, inline interactive frame toggles, and clipboard copy.
 */

document.addEventListener("DOMContentLoaded", () => {
  initProjectFilters();
  initInlineInteractiveFrames();
  initCopyEmail();
});

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const rows = document.querySelectorAll(".project-row");
  if (!buttons.length || !rows.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.remove("bg-accent", "text-white");
        b.classList.add("text-neutral-600", "hover:bg-linen");
      });

      btn.classList.add("bg-accent", "text-white");
      btn.classList.remove("text-neutral-600", "hover:bg-linen");

      rows.forEach((row) => {
        const matches = filter === "all" || row.dataset.category === filter;
        row.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

function initInlineInteractiveFrames() {
  const buttons = document.querySelectorAll(".toggle-live-btn");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = btn.closest(".project-row");
      if (!row) return;

      const visual = row.querySelector(".media-visual");
      const iframeWrap = row.querySelector(".media-iframe-wrap");
      if (!visual || !iframeWrap) return;

      const isShowingLive = !iframeWrap.classList.contains("hidden");

      if (isShowingLive) {
        iframeWrap.classList.add("hidden");
        iframeWrap.innerHTML = "";
        visual.classList.remove("hidden");
        btn.textContent = "Load interactive frame";
        btn.classList.remove("bg-accent", "text-white");
        btn.classList.add("bg-linen", "text-ink", "hover:bg-neutral-200");
      } else {
        const url = btn.dataset.url;
        const title = btn.dataset.title || "Interactive visualization";
        const iframe = document.createElement("iframe");
        iframe.src = url;
        iframe.title = `${title} live interactive preview`;
        iframe.className = "media-iframe";
        iframe.loading = "lazy";

        iframeWrap.innerHTML = "";
        iframeWrap.appendChild(iframe);
        visual.classList.add("hidden");
        iframeWrap.classList.remove("hidden");

        btn.textContent = "Show preview";
        btn.classList.remove("bg-linen", "text-ink", "hover:bg-neutral-200");
        btn.classList.add("bg-accent", "text-white");
      }
    });
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (!copyBtn) return;

  const email = "maceew2001@gmail.com";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied (maceew2001@gmail.com)";
    } catch {
      copyBtn.textContent = "Email: maceew2001@gmail.com";
    }

    window.setTimeout(() => {
      copyBtn.textContent = "Copy email";
    }, 2400);
  });
}
