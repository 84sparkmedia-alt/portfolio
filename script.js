// Dashed placeholder showing the filename it's waiting for.
function placeholder(src, cls, w, h) {
  const box = document.createElement("div");
  box.className = cls;
  if (w) {
    box.style.width = w + "px";
    box.style.aspectRatio = w + " / " + h;
  }
  box.textContent = src;
  return box;
}

// 1) Swap any missing animation for a placeholder.
document.querySelectorAll("img.doodle").forEach((img) => {
  const swap = () =>
    img.replaceWith(
      placeholder(
        img.getAttribute("src"),
        img.className.replace("doodle", "doodle-placeholder"),
        img.getAttribute("width") || 300,
        img.getAttribute("height") || 200
      )
    );
  if (img.complete && img.naturalWidth === 0) swap();
  else img.addEventListener("error", swap);
});

// 2) Work index: the gif follows the cursor while you hover a row.
const preview = document.querySelector(".preview");
if (preview && window.matchMedia("(hover: hover)").matches) {
  let x = 0, y = 0, cx = 0, cy = 0;

  document.querySelectorAll(".row[data-preview]").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      const src = row.dataset.preview;
      preview.innerHTML = "";
      const img = new Image();
      img.alt = "";
      img.onerror = () => {
        preview.innerHTML = "";
        preview.appendChild(placeholder(src, "doodle-placeholder"));
      };
      img.src = src;
      preview.appendChild(img);
      preview.classList.add("on");
    });
    row.addEventListener("mouseleave", () => preview.classList.remove("on"));
  });

  window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });

  // eased follow so it trails a little behind the cursor
  (function loop() {
    cx += (x - cx) * 0.15;
    cy += (y - cy) * 0.15;
    preview.style.left = cx + 40 + "px";
    preview.style.top = cy + "px";
    requestAnimationFrame(loop);
  })();
}

// 3) Fade sections in as you scroll.
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
