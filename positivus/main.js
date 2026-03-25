const nav = document.querySelector("nav");
const mobilenav = document.querySelector("nav.mobile-nav");
const menuIcon = document.querySelector(".menu-icon");
const closeIcon = document.querySelector(".mobile-nav-content .close-icon");
const mobileMenuContent=document.querySelector(".mobile-nav-content");


menuIcon.addEventListener("click",()=>{
    mobileMenuContent.classList.add("active");
    console.log("hello");
})
closeIcon.addEventListener("click",()=>{
    mobileMenuContent.classList.remove("active");
})