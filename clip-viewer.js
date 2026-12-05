const viewer = document.querySelector(".clip-viewer");
const title = viewer.querySelector("h2");
const image = viewer.querySelector(".clip-image");

if (typeof viewer.showModal === "function") {
  for (const link of document.querySelectorAll("a.preview")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const poster = link.querySelector("img");
      title.textContent = link.closest("article").querySelector("h3").textContent;
      image.width = Number(poster.getAttribute("width"));
      image.height = Number(poster.getAttribute("height"));
      image.alt = link.getAttribute("aria-label");
      image.src = link.href;
      viewer.showModal();
    });
  }

  viewer.addEventListener("close", () => image.removeAttribute("src"));
}
