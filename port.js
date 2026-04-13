var typed = new Typed(".multiple-text",{
    strings:["Full Stack Java Developer","Web Developer","Software Developer"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
})


document.addEventListener("DOMContentLoaded", function () {

    const homeBtn = document.getElementById("homeBtn");
    const aboutBtn = document.getElementById("aboutBtn");
    const skillsBtn = document.getElementById("skillsBtn");
    const contactBtn = document.getElementById("contactBtn");

    const homeSection = document.querySelector(".home");
    const aboutSection = document.querySelector(".about");
    const skillsSection = document.querySelector(".skills");
    const contactSection = document.querySelector(".contact");

    homeBtn.addEventListener("click", function (e) {
        e.preventDefault();

        aboutSection.classList.remove("show");
        skillsSection.classList.remove("show");
        contactSection.classList.remove("show");
        homeSection.classList.remove("hide");
    });

    aboutBtn.addEventListener("click", function (e) {
        e.preventDefault();

        homeSection.classList.add("hide");
        skillsSection.classList.remove("show");
        contactSection.classList.remove("show");
        aboutSection.classList.toggle("show");
    });

    skillsBtn.addEventListener("click", function (e) {
        e.preventDefault();

        homeSection.classList.add("hide");
        aboutSection.classList.remove("show");
        contactSection.classList.remove("show");
        skillsSection.classList.toggle("show");
    });

    contactBtn.addEventListener("click", function (e) {
        e.preventDefault();

        homeSection.classList.add("hide");
        aboutSection.classList.remove("show");
        skillsSection.classList.remove("show");
        contactSection.classList.toggle("show");
    });

});