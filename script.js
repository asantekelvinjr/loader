window.addEventListener("DOMContentLoaded", () => {
  const svgPaths = document.querySelectorAll("#svg path");
  const loader = document.querySelector(".loading-page");
  const content = document.querySelector(".content");

  // Prepare SVG paths
  svgPaths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.setProperty("--path-length", length);
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
  });

  // Create GSAP timeline
  const tl = gsap.timeline();

  // SVG fade-in
  tl.to("#svg", { opacity: 1, duration: 0.5 });

  // Logo text fade-in
  tl.fromTo(
    ".logo-name",
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 3, delay: 2, ease: "power2.out" }
  );

  // Fade-out loader and fade-in main content
  tl.to(loader, {
    opacity: 0,
    duration: 1.5,
    delay: 5.5,
    onComplete: () => {
      loader.style.display = "none";
      gsap.to(content, { opacity: 1, duration: 2, ease: "power2.out" });
    },
  });
});
