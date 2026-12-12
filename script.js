    const shape = document.getElementById("shape");
    const radius = document.getElementById("radius");
    const val = document.getElementById("val");
    const css = document.getElementById("css");
    let unit = "px";
    let corner = "all";
    const PRESETS = [
      { n: "Square", v: 0 }, { n: "Soft", v: 16 }, { n: "Card", v: 32 }, { n: "Pill", v: 999 }, { n: "Circle", v: 50, u: "%" }, { n: "Leaf", v: 50, leaf: true },
    ];

    function build() {
      const v = +radius.value;
      val.textContent = v;
      const unitNow = unit === "%" && v > 100 ? "%" : unit;
      const r = unitNow === "%" ? `${v}%` : `${v}px`;
      let value;
      if (corner === "all") value = r;
      else if (corner === "tl-br") value = `${r} 0 ${r} 0`;
      else if (corner === "tr-bl") value = `0 ${r} 0 ${r}`;
      else {
        const map = { tl: `${r} 0 0 0`, tr: `0 ${r} 0 0`, br: `0 0 ${r} 0`, bl: `0 0 0 ${r}` };
        value = map[corner];
      }
      shape.style.borderRadius = value;
      css.textContent = `border-radius: ${value};`;
    }

    radius.addEventListener("input", build);

    document.getElementById("unit").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      unit = b.dataset.u;
      document.querySelectorAll("#unit button").forEach(x => x.classList.toggle("on", x === b));
      build();
    });

    document.getElementById("corners").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      corner = b.dataset.c;
      document.querySelectorAll("#corners button").forEach(x => x.classList.toggle("on", x === b));
      build();
    });

    const presetWrap = document.getElementById("presets");
    presetWrap.innerHTML = PRESETS.map((p, i) => `<button data-i="${i}">${p.n}</button>`).join("");
    presetWrap.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const p = PRESETS[+b.dataset.i];
      if (p.leaf) { shape.style.borderRadius = "50% 0"; css.textContent = "border-radius: 50% 0;"; return; }
      unit = p.u || "px";
      document.querySelectorAll("#unit button").forEach(x => x.classList.toggle("on", x.dataset.u === unit));
      radius.value = p.v;
      build();
    });

    document.getElementById("random").addEventListener("click", () => {
      const parts = Array.from({ length: 4 }, () => Math.floor(Math.random() * 60));
      shape.style.borderRadius = parts.map(x => x + "%").join(" ");
      css.textContent = `border-radius: ${parts.map(x => x + "%").join(" ")};`;
    });

    document.getElementById("copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(css.textContent); } catch {}
      const b = document.getElementById("copy");
      b.textContent = "Copied ✓"; setTimeout(() => b.textContent = "Copy", 1200);
    });

    build();
  
