let data = JSON.parse(localStorage.getItem("user")) || []

let check = document.querySelector(".checker")
let signinbtn = document.querySelector(".signin-btn")
let email = document.querySelector(".email")
let password = document.querySelector(".password")

let signin = document.querySelector(".signin")
let login = document.querySelector(".login")
let forget = document.querySelector(".forget")

let iconfore = document.querySelector(".iconfore")
let iconforn = document.querySelector(".iconforn")
let userName = document.querySelector(".userName")
let userPassword = document.querySelector(".userpassword")
let forgotName = document.querySelector(".forget-name")
let forgotPassword = document.querySelector(".forget-password")

let toLoginBtn = document.querySelector(".to-login")
let toSigninBtn = document.querySelector(".to-signin")
let forgetBtn = document.querySelector(".forget-btn")
let backToLoginBtn = document.querySelector(".back-to-login")

let eyeSignin = document.querySelector(".eye")
let eyeLogin = document.querySelector(".eye-login")
let eyeForget = document.querySelector(".eye-forget")

function switchView(view) {
    signin.classList.add("hide");
    login.classList.add("hide");
    forget.classList.add("hide");

    if (view === "signin") signin.classList.remove("hide");
    if (view === "login") login.classList.remove("hide");
    if (view === "forget") forget.classList.remove("hide");
}

toLoginBtn.addEventListener("click", () => switchView("login"));
toSigninBtn.addEventListener("click", () => switchView("signin"));
forgetBtn.addEventListener("click", () => switchView("forget"));
backToLoginBtn.addEventListener("click", () => switchView("login"));

function setupPasswordToggle(eyeIcon, inputField) {
    let open = 1
    eyeIcon.addEventListener("click", () => {
        if (open === 1) {
            eyeIcon.src = "yes.svg"
            inputField.type = "text"
            open = 2
        } else {
            eyeIcon.src = "donot.svg"
            inputField.type = "password"
            open = 1
        }
    })
}

setupPasswordToggle(eyeSignin, password)
setupPasswordToggle(eyeLogin, userPassword)
setupPasswordToggle(eyeForget, forgotPassword)

check.addEventListener("input", () => {
    let exists = data.some(item => item.name.toLowerCase() === check.value.toLowerCase());
    if (check.value.length >= 3) {
        if (exists) {
            iconforn.src = "croos.svg";
            signinbtn.disabled = true;
            signinbtn.style.background = "#ccc"
            signinbtn.style.cursor = "not-allowed"
        } else {
            iconforn.src = "tick.svg";
            signinbtn.disabled = false;
            signinbtn.style = ""
            signinbtn.style.cursor = "pointer"
        }
    } else {
        iconforn.src = "";
        signinbtn.disabled = true;
        signinbtn.style.background = "#ccc"
        signinbtn.style.cursor = "not-allowed"
    }
})

email.addEventListener("input", () => {
    let exists = data.some(item => item.email.toLowerCase() === email.value.toLowerCase());
    if (exists) {
        iconfore.src = "croos.svg";
        signinbtn.disabled = true;
        signinbtn.style.background = "#ccc"
        signinbtn.style.cursor = "not-allowed"
    } else {
        iconfore.src = "tick.svg";
        signinbtn.disabled = false;
        signinbtn.style = ""
        signinbtn.style.cursor = "pointer"
    }
})

signin.addEventListener("submit", (e) => {
    e.preventDefault()
    data.push({
        name: check.value,
        email: email.value,
        password: password.value
    })
    localStorage.setItem("user", JSON.stringify(data))
    iconfore.src = "";
    iconforn.src = "";
    signin.reset()
    eyeSignin.src = "donot.svg"
    password.type = "password"

    alert("Account Created! Please Login.");
    switchView("login");
})

login.addEventListener("submit", (e) => {
    e.preventDefault()
    let existsuser = data.some(item => item.name.toLowerCase() === userName.value.toLowerCase());
    let existspassword = data.some(item => item.password === userPassword.value);
    if (existsuser && existspassword) {
        alert("Login Successful");
        localStorage.setItem("current", userName.value)
        window.location.href = "next.html"
    } else {
        alert("Invalid Credentials");
    }
})

forget.addEventListener("submit", (e) => {
    e.preventDefault()

    let index = data.findIndex(item =>
        item.name.toLowerCase() === forgotName.value.toLowerCase()
    );

    if (index !== -1) {
        data[index].password = forgotPassword.value;
        localStorage.setItem("user", JSON.stringify(data))
        forget.reset()
        eyeForget.src = "donot.svg"
        forgotPassword.type = "password"

        alert("Password Updated Successfully");
        switchView("login");
    } else {
        alert("User not found")
    }
})