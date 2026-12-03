function goToAbout() {
    window.location.href = "about.html";
}

function goToHome() {
    window.location.href = "index.html";
}

const button = document.getElementById("colorBtn");

button.onclick = function() {
    document.body.style.backgroundColor = "#87c1e9"; 
};
