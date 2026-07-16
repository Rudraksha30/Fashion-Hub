document.addEventListener("DOMContentLoaded", () => {

    const loginBtn = document.getElementById("loginBtn");

    loginBtn.addEventListener("click", (e) => {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (username === "user1234" && password === "1234") {
            window.location.href = "index.html";
        } else {
            document.getElementById("loginError").style.display = "block";
        }

    });

});