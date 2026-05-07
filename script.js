const tabLinks = document.querySelectorAll(".tab-links");
const tabContents = document.querySelectorAll(".tab-contents");

tabLinks.forEach((tab, index) => {
    tab.addEventListener("click", () => {
        // Remove active from all links and contents
        tabLinks.forEach(t => t.classList.remove("active-link"));
        tabContents.forEach(c => c.classList.remove("active-tab"));

        // Activate the clicked tab and its matching content
        tab.classList.add("active-link");
        tabContents[index].classList.add("active-tab");
    });
});

const navb = document.querySelector("ul");
const open = document.querySelector(".open");
const close = document.querySelector(".close");

open.addEventListener("click", () => {
    navb.classList.add("active");
    open.style.display = "none";
})
close.addEventListener("click", () => {
    navb.classList.remove("active");
    open.style.display = "block";
})