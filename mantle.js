/**
 * Interactive 2D equatorial streamline slice explorer for Earth's Mantle Convection.
 */

const SLICE_DATA = [
  {
    step: "Step 01",
    title: "Slice 1 · Small swirls form",
    caption:
      "Tightly wound black velocity streamlines trace early convection cells between emerging red-orange core upwellings and cool blue outer downwellings."
  },
  {
    step: "Step 25",
    title: "Slice 2 · Early thermal migration",
    caption:
      "Core-mantle boundary anomalies expand outward as streamlines reorganize into wider shear zones across the lower mantle."
  },
  {
    step: "Step 50",
    title: "Slice 3 · Plumes feed larger swirls",
    caption:
      "Focused rising thermal plumes inject energy into neighboring mid-mantle vortices, enlarging closed convective cells."
  },
  {
    step: "Step 75",
    title: "Slice 4 · Opposing cell interaction",
    caption:
      "Adjacent clockwise and counter-clockwise streamline cells compress along shared shear boundaries."
  },
  {
    step: "Step 100",
    title: "Slice 5 · Cold slabs displace swirls",
    caption:
      "Broad blue-cyan downwellings descend inward from the outer lithosphere, displacing earlier mid-mantle rotational swirls."
  },
  {
    step: "Step 125",
    title: "Slice 6 · Mid-simulation equilibrium",
    caption:
      "Rising hot upwellings and sinking cold slabs balance across the equatorial plane while maintaining sharp streamline shear bands."
  },
  {
    step: "Step 150",
    title: "Slice 7 · Cell merging",
    caption:
      "Smaller vortex pockets merge laterally into elongated convective pathways spanning core to crust."
  },
  {
    step: "Step 175",
    title: "Slice 8 · Broad lateral mixing increases",
    caption:
      "Dark streamline bundles show pronounced horizontal mixing across the mid-mantle as plumes and slabs sweep laterally."
  },
  {
    step: "Step 200",
    title: "Slice 9 · Late-stage plume pulses",
    caption:
      "Fresh thermal anomalies detach along the inner boundary while established convection loops persist."
  },
  {
    step: "Step 225",
    title: "Slice 10 · 500 Myr convective state",
    caption:
      "Strong core-to-crust thermal gradients continue driving active plume upwellings and migrating convective vortices."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const imgEl = document.getElementById("activeSliceImg");
  const badgeEl = document.getElementById("sliceStepBadge");
  const titleEl = document.getElementById("sliceTitle");
  const captionEl = document.getElementById("sliceCaption");
  const rangeEl = document.getElementById("sliceRange");
  const playBtn = document.getElementById("playSlicesBtn");
  const thumbBtns = document.querySelectorAll(".slice-thumb");

  if (!imgEl || !rangeEl || !thumbBtns.length) return;

  let currentIndex = 0;
  let playTimer = null;

  const setSlice = (idx) => {
    const safeIndex = Math.max(0, Math.min(SLICE_DATA.length - 1, Number(idx)));
    currentIndex = safeIndex;
    const item = SLICE_DATA[safeIndex];
    const numStr = String(safeIndex + 1).padStart(2, "0");

    imgEl.src = `./assets/mantle/slices/slice-${numStr}.jpeg`;
    imgEl.alt = `Equatorial cross-section slice ${safeIndex + 1} showing black velocity streamlines over diverging temperature anomalies`;
    badgeEl.textContent = `Slice ${safeIndex + 1} of 10 · ${item.step}`;
    titleEl.textContent = item.title;
    captionEl.textContent = item.caption;
    rangeEl.value = String(safeIndex);

    thumbBtns.forEach((btn, i) => {
      const label = btn.querySelector("span");
      if (i === safeIndex) {
        btn.classList.remove("bg-canvas", "hover:bg-linen");
        btn.classList.add("bg-accent-soft");
        if (label) {
          label.classList.remove("text-neutral-600");
          label.classList.add("text-accent", "font-medium");
        }
      } else {
        btn.classList.remove("bg-accent-soft");
        btn.classList.add("bg-canvas", "hover:bg-linen");
        if (label) {
          label.classList.remove("text-accent", "font-medium");
          label.classList.add("text-neutral-600");
        }
      }
    });
  };

  rangeEl.addEventListener("input", (event) => {
    setSlice(event.target.value);
  });

  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setSlice(btn.dataset.index);
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (playTimer) {
        window.clearInterval(playTimer);
        playTimer = null;
        playBtn.textContent = "Play sequence";
        playBtn.classList.remove("bg-accent", "text-white");
        playBtn.classList.add("bg-linen", "text-ink");
      } else {
        playBtn.textContent = "Pause sequence";
        playBtn.classList.remove("bg-linen", "text-ink");
        playBtn.classList.add("bg-accent", "text-white");
        playTimer = window.setInterval(() => {
          setSlice((currentIndex + 1) % SLICE_DATA.length);
        }, 1400);
      }
    });
  }
});
