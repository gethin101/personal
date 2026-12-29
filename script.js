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

const softwareTrack = document.querySelector(".software-track");
const softwareCards = document.querySelectorAll(".software-card");

const softwarePrev = document.querySelector(".software-prev");
const softwareNext = document.querySelector(".software-next");

let softwareIndex = 0;

function getVisibleCards() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
}

function updateSoftwareSlider() {
    const visibleCards = getVisibleCards();
    const maxIndex = softwareCards.length - visibleCards;

    softwareIndex = Math.max(0, Math.min(softwareIndex, maxIndex));

    const cardWidth = softwareCards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(softwareTrack).gap) || 0;

    softwareTrack.style.transform =
        `translateX(-${softwareIndex * (cardWidth + gap)}px)`;

    softwarePrev.disabled = softwareIndex === 0;
    softwareNext.disabled = softwareIndex === maxIndex;
}

softwarePrev.addEventListener("click", () => {
    softwareIndex = Math.max(0, softwareIndex - getVisibleCards());
    updateSoftwareSlider();
});

softwareNext.addEventListener("click", () => {
    softwareIndex = Math.min(
        softwareCards.length - getVisibleCards(),
        softwareIndex + getVisibleCards()
    );
    updateSoftwareSlider();
});

window.addEventListener("resize", updateSoftwareSlider);

updateSoftwareSlider();
