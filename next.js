let welcome = document.querySelector(".welcome-message")
welcome.textContent = `Hello ${localStorage.getItem("current")}`

let logout = document.querySelector(".logout")
logout.addEventListener("click", () => {
    window.location.href = "index.html"
    localStorage.removeItem("current")
})