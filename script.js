function yes() {
    document.getElementById("message").innerHTML =
        "Welcome to BEHIND CLOSED DOORS!";

    document.getElementById("no-response").style.display = "none";

    setTimeout(function() {
        window.location.href = "home.html";
    }, 2000);
}

function no() {
    document.getElementById("message").innerHTML = "";

    document.getElementById("no-response").style.display = "block";
}

function goToHome() {
    window.location.href = "index.html";
}
