const frames = document.querySelectorAll(".frame img");

frames.forEach((img) => {
  const ready = () => img.classList.add("is-ready");
  const missing = () => {
    img.classList.add("is-missing");
    img.alt = "";
  };

  img.addEventListener("load", ready);
  img.addEventListener("error", missing);

  if (img.complete) {
    if (img.naturalWidth > 0) ready();
    else missing();
  }
});

const nav = document.querySelector(".index__inner");
const links = [...document.querySelectorAll(".index a")];
const sections = [...document.querySelectorAll("main section")];
let currentId = "";

const mark = (id) => {
  if (!id || id === currentId) return;
  currentId = id;
  links.forEach((link) => {
    const on = link.getAttribute("href") === `#${id}`;
    if (!on) {
      link.removeAttribute("aria-current");
      return;
    }
    link.setAttribute("aria-current", "true");
    const linkBox = link.getBoundingClientRect();
    const navBox = nav.getBoundingClientRect();
    if (linkBox.left < navBox.left || linkBox.right > navBox.right - 8) {
      link.scrollIntoView({ inline: "center", block: "nearest" });
    }
  });
};

if (sections.length && "IntersectionObserver" in window) {
  const seen = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        seen.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      const current = [...seen.entries()].sort((a, b) => b[1] - a[1])[0];
      if (current && current[1] > 0) mark(current[0]);
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.75] }
  );

  sections.forEach((section) => observer.observe(section));
}
