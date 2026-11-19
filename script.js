
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}


function startGame() {
    document.getElementById("title").innerHTML =
        "🔥 Game Started! Get Ready!";
}


function changeImage() {
    document.getElementById("mainImage").src =
        "gaming1.jpg";
}


function resetImage() {
    document.getElementById("mainImage").src =
        "gaming.jpg";
}


function showName() {
    let name = document.getElementById("playerName").value;
    document.getElementById("output").innerHTML =
        "Welcome, " + name + " 🎮";
}