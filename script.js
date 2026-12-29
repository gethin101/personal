const slides = document.querySelectorAll(".hardware-slide");
const prevButton = document.querySelector(".carousel-prev");
const nextButton = document.querySelector(".carousel-next");
const indicators = document.querySelectorAll(".carousel-indicators button");

let currentSlide = 0;
let isAnimating = false;

function showSlide(index) {

    if (isAnimating || index === currentSlide) return;

    isAnimating = true;

    const previousSlide = slides[currentSlide];

    const nextIndex = (index + slides.length) % slides.length;
    const nextSlide = slides[nextIndex];

    const direction = index > currentSlide ? 1 : -1;

    nextSlide.style.transition = "none";
    nextSlide.style.transform = `translateX(${direction * 100}%)`;
    nextSlide.style.opacity = "0";

    nextSlide.offsetHeight;

    nextSlide.style.transition = "";
    nextSlide.classList.add("active");

    previousSlide.classList.remove("active");
    previousSlide.style.transform = `translateX(${-direction * 100}%)`;

    nextSlide.style.transform = "translateX(0)";
    nextSlide.style.opacity = "1";

    indicators.forEach((indicator, i) => {
        indicator.classList.toggle("active", i === nextIndex);
        indicator.setAttribute("aria-pressed", String(i === nextIndex));
    });

    setTimeout(() => {

        previousSlide.style.transform = "";
        nextSlide.style.transform = "";
        nextSlide.style.opacity = "";

        currentSlide = nextIndex;
        isAnimating = false;

    }, 500);
}

slides[0].classList.add("active");

prevButton.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
        showSlide(index);
    });
});