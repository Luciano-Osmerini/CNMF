document.addEventListener("DOMContentLoaded", function () {
  if (typeof gsap === "undefined") {
    document.body.classList.add("gsap-unavailable");
    return;
  }

  var hasScrollTrigger = typeof ScrollTrigger !== "undefined";

  if (hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.set(".hero-content > *, .hero-meta span", { y: 46, opacity: 0 });
  gsap.set(".theatre-reveal", { scaleY: 1 });

  var intro = gsap.timeline({ defaults: { ease: "power4.out" } });

  intro
    .to(".theatre-reveal", {
      scaleY: 0,
      duration: 1.35,
      ease: "expo.inOut"
    })
    .fromTo(".hero-video, .hero-fallback", {
      scale: 1.18
    }, {
      scale: 1.04,
      duration: 2.4
    }, "-=0.9")
    .to(".hero-content .eyebrow", {
      y: 0,
      opacity: 1,
      duration: 0.8
    }, "-=1.25")
    .to(".hero-content h1", {
      y: 0,
      opacity: 1,
      duration: 1.1
    }, "-=0.55")
    .to(".hero-content p", {
      y: 0,
      opacity: 1,
      duration: 0.85
    }, "-=0.45")
    .to(".hero-actions", {
      y: 0,
      opacity: 1,
      duration: 0.75
    }, "-=0.45")
    .to(".hero-meta span", {
      y: 0,
      opacity: 1,
      duration: 0.65,
      stagger: 0.12
    }, "-=0.35");

  gsap.to(".drum-pulse", {
    scale: 1.9,
    opacity: 0,
    duration: 1.85,
    repeat: -1,
    ease: "power2.out"
  });

  gsap.to(".dust", {
    xPercent: 4,
    yPercent: -6,
    duration: 9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  if (hasScrollTrigger) {
    gsap.to(".hero-video, .hero-fallback", {
      yPercent: 14,
      scale: 1.12,
      ease: "none",
      scrollTrigger: {
        trigger: ".cnmf-hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(".hero-content", {
      yPercent: -18,
      opacity: 0.25,
      ease: "none",
      scrollTrigger: {
        trigger: ".cnmf-hero",
        start: "45% top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.utils.toArray(".reveal-block").forEach(function (block) {
      gsap.fromTo(block, {
        y: 72,
        opacity: 0,
        filter: "blur(10px)"
      }, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: block,
          start: "top 84%",
          toggleActions: "play none none reverse"
        }
      });
    });

    gsap.utils.toArray(".category-card img").forEach(function (image) {
      gsap.to(image, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: image.closest(".category-card"),
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });
  } else {
    gsap.set(".reveal-block", { opacity: 1, y: 0, filter: "blur(0px)" });
  }
});
