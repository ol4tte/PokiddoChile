/**
 * BoomerangVideoBg
 * -----------------
 * Reproduce un video de fondo hacia adelante y luego "en reversa" (efecto
 * boomerang), en loop continuo, sin depender de un archivo pre-renderizado
 * en reversa. Si no hay video disponible (o falla la carga), se apoya en
 * un fallback CSS animado para que el hero nunca se vea roto.
 *
 * Uso:
 *   mountBoomerangVideoBg(document.querySelector('#heroBg'), {
 *     sources: [
 *       { src: 'assets/video/hero.webm', type: 'video/webm' },
 *       { src: 'assets/video/hero.mp4', type: 'video/mp4' },
 *     ],
 *     poster: 'assets/video/hero-poster.jpg',
 *   });
 *
 * Nota: no se modificó la lógica del componente respecto a la referencia
 * original (reproducción + reversa vía requestAnimationFrame). Solo se
 * agregó el fallback visual para cuando aún no existan archivos de video.
 */
export function mountBoomerangVideoBg(container, { sources = [], poster = "" } = {}) {
  if (!container) return;

  const fallback = document.createElement("div");
  fallback.className = "hero__bg-fallback";
  container.appendChild(fallback);

  if (!sources.length) {
    // Sin archivos de video todavía: se deja el fallback animado a cargo.
    return;
  }

  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.setAttribute("aria-hidden", "true");
  if (poster) video.poster = poster;

  sources.forEach(({ src, type }) => {
    const source = document.createElement("source");
    source.src = src;
    source.type = type;
    video.appendChild(source);
  });

  let direction = 1; // 1 = adelante, -1 = reversa
  let rafId = null;

  function step() {
    if (direction === 1) {
      video.currentTime += 1 / 30;
      if (video.currentTime >= video.duration - 0.05) direction = -1;
    } else {
      video.currentTime -= 1 / 30;
      if (video.currentTime <= 0.05) direction = 1;
    }
    rafId = requestAnimationFrame(step);
  }

  video.addEventListener("loadeddata", () => {
    fallback.style.opacity = "0";
    video.pause(); // controlamos el avance manualmente para el efecto boomerang
    rafId = requestAnimationFrame(step);
  });

  video.addEventListener("error", () => {
    // Si el video falla, el fallback ya está visible: no se hace nada más.
    if (rafId) cancelAnimationFrame(rafId);
  });

  container.appendChild(video);
}
