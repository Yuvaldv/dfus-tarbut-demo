/* Letterpress: each metal sort flips and prints in turn as you scroll. */
(() => {
  const sorts = [...document.querySelectorAll(".sort")];
  const n = sorts.length;
  const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  window.HERO = {
    update(p) {
      sorts.forEach((s, i) => {
        // printing order runs right to left, like reading Hebrew
        const start = 0.05 + (i / n) * 0.45;
        const f = ease((p - start) / 0.14);
        s.style.setProperty("--f", f.toFixed(3));
        s.style.setProperty("--ink", Math.min(1, 0.55 + f * 0.6).toFixed(3));
      });
    },
  };
})();
