const  nav = document.querySelector("nav");
const mobilenav = document.querySelector("nav.mobile-nav");
const menuIcon = document.querySelector(".menu-icon");
const closeIcon = document.querySelector(".mobile-nav-content .close-icon");
const mobileMenuContent=document.querySelector(".mobile-nav-content");


window.addEventListener("scroll",() => {
    if (window.pageYOffset > 60) {
        nav.classList.add("scrolled");
        mobilenav.classList.add("scrolled");
    }
    else{
        nav.classList.remove("scrolled");
        mobilenav.classList.remove("scrolled");
    }
})

menuIcon.addEventListener("click",()=>{
    mobileMenuContent.classList.add("active");
    console.log("hello");
})
closeIcon.addEventListener("click",()=>{
    mobileMenuContent.classList.remove("active");
})