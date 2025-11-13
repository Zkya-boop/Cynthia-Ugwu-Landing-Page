function firstPageAni() {
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: "-100",
        duration: 1.2,
        opacity: 0,
        ease: "expo.out",
    });

    tl.to(".boundingelem", {
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.4,
        delay: "-1",
        opacity: 1,
    });

    tl.to("#herofooter", {
        y: "-5",
        duration: 1.2,
        delay: "-1",
        ease: "expo.out",
        opacity: 1,
    });
}


const scroll = new LocomotiveScroll({
    el: document.querySelector("[data-scroll-container]"),
    smooth: true,
    lerp: 0.1,
});

// ✅ Mouse follower (always running)
function circleMouseFollower() {
    const miniCircle = document.querySelector("#miniCircle");
    let mouseX = 0,
        mouseY = 0;
    let circleX = 0,
        circleY = 0;
    let xscale = 1,
        yscale = 1;
    const speed = 0.1;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        // smooth follow
        circleX += (mouseX - circleX) * speed;
        circleY += (mouseY - circleY) * speed;

        miniCircle.style.transform = `translate3d(${circleX}px, ${circleY}px, 0) scale(${xscale}, ${yscale})`;
        requestAnimationFrame(animate);
    }

    animate();

    // ✅ handle scaling (Chapta effect)
    let xprev = 0,
        yprev = 0,
        timeout;

    window.addEventListener("mousemove", function (e) {
        clearTimeout(timeout);

        const dx = e.clientX - xprev;
        const dy = e.clientY - yprev;

        xscale = gsap.utils.clamp(0.8, 1.3, 1 + Math.abs(dx) / 100);
        yscale = gsap.utils.clamp(0.8, 1.3, 1 + Math.abs(dy) / 100);

        xprev = e.clientX;
        yprev = e.clientY;

        // after small delay, reset to normal scale
        timeout = setTimeout(() => {
            xscale = 0.8;
            yscale = 0.8;
        }, 100);
    });
}


document.querySelectorAll(".elem").forEach(function (elem) {
  let rotate = 0;
  let diffrot = 0;

  elem.addEventListener("mousemove", function (details) {
    const rect = elem.getBoundingClientRect();
    const img = elem.querySelector("img");

    const diffY = details.clientY - rect.top;
    const diffX = details.clientX - rect.left;

    diffrot = details.clientX - rotate;
    rotate = details.clientX;

    gsap.to(img, {
      opacity: 1,
      ease: "power3.out",
      top: diffY,
      left: diffX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.3),
      duration: 0.4,
    });
  });

  elem.addEventListener("mouseleave", function () {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      duration: 0.4,
      ease: "power3.out",
    });
  });
});



circleMouseFollower();
firstPageAni();
