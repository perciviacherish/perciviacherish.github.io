function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Animasi title hero naik turun
document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".hero-title");
    title.style.transition = "0.8s";
    setInterval(() => {
        title.style.transform = "translateY(-10px)";
        setTimeout(() => {
            title.style.transform = "translateY(0px)";
        }, 400);
    }, 2000);
});
