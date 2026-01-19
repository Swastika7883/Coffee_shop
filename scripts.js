const search = document.querySelector(".search-box");
const header = document.querySelector("header");
const navBar = document.querySelector(".navBar")
document.querySelector("#search-icon").onclick = () => {
    search.classList.toggle("active");
    navBar.classList.remove('active');
}
window.addEventListener('scroll', () => {
    header.classList.toggle('shadow', window.scrollY > 0);
});
document.querySelector("#menu-icon").onclick = () => {
    navBar.classList.toggle('active');
    search.classList.remove("active");
}
window.onscroll = () => {
    navBar.classList.remove('active');
    search.classList.remove("active");
}

// about

function learnMore() {
    alert("Thank you for your interest! More details coming soon.");
}

function searchCoffee() {
    let coffeeName = prompt("Search for your favorite coffee:");

    if (coffeeName !== null && coffeeName.trim() !== "") {
        alert("You searched for: " + coffeeName);
    } else {
        alert("No coffee name entered.");
    }
}
