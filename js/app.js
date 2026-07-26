import PhotoSwipeLightbox from "./vendor/photoswipe-lightbox.esm.min.js";
import { PHOTOS } from "./photos.js";

const gallery = document.getElementById("gallery");
document.getElementById("photo-count").textContent = PHOTOS.length;

const frag = document.createDocumentFragment();
for (const p of PHOTOS) {
  const a = document.createElement("a");
  a.href = `photos/large/${p.f}`;
  a.dataset.pswpWidth = p.w;
  a.dataset.pswpHeight = p.h;

  const img = document.createElement("img");
  img.src = `photos/thumbs/${p.f}`;
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";

  a.appendChild(img);
  frag.appendChild(a);
}
gallery.appendChild(frag);

const lightbox = new PhotoSwipeLightbox({
  gallery: "#gallery",
  children: "a",
  pswpModule: () => import("./vendor/photoswipe.esm.min.js"),
  // zoom behaviour: fit on open, tap/double-tap to 100% pixels, pinch further
  initialZoomLevel: "fit",
  secondaryZoomLevel: 1,
  maxZoomLevel: 2.5,
  wheelToZoom: true,
  // keep the next/previous pages loading ahead while flipping through
  preload: [1, 2],
  bgOpacity: 1,
  padding: { top: 0, bottom: 0, left: 0, right: 0 },
});

lightbox.init();

document.getElementById("open-book").addEventListener("click", () => {
  lightbox.loadAndOpen(0, { gallery: gallery });
});
