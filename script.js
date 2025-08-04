const signupForm = document.getElementById("signupformContainer");
const loginForm = document.getElementById("loginformContainer");


const usernameInput = document.getElementById("usernameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const confirmPasswordInput = document.getElementById("confirmPasswordInput");

const usernameErrorBox = document.getElementById("usernameErrorBox");
const emailErrorBox = document.getElementById("emailErrorBox");
const passwordErrorBox = document.getElementById("passwordErrorBox");
const confirmPasswordErrorBox = document.getElementById("confirmPasswordErrorBox");

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

let userStorage = JSON.parse(localStorage.getItem("storage")) || [];


function switchToLoginForm() {
    signupForm.style.display = "none";
    loginForm.style.display = "block"
}

function switchToSignupForm() {
    signupForm.style.display = "block";
    loginForm.style.display = "none"
}

function checkUsernameValidation() {
    var flag = false;
    for (let i = 0; i < userStorage.length; i++) {
        if (userStorage[i].username == usernameInput.value) {
            flag = true;
        }
    }
    if (usernameInput.value.trim() == "") {
        usernameErrorBox.style.display = "block";
        usernameErrorBox.innerText = "Please enter a username";
        usernameInput.style.border = "2px solid red"
        return;
    } else if (flag) {
        usernameErrorBox.style.display = "block";
        usernameErrorBox.innerText = "Username is already taken";
        usernameInput.style.border = "2px solid red"
        return;
    } else if (usernameInput.value.length < 4) {
        usernameErrorBox.style.display = "block";
        usernameErrorBox.innerText = "Username cannot be less than 4 letters"
        usernameInput.style.border = "2px solid red"
        return;
    } else {
        usernameErrorBox.innerText = ""
        usernameErrorBox.style.display = "none"
        usernameInput.style.border = "none"
        return true;
    }
}

function checkEmailValidation() {
    var flag = false;
    for (let i = 0; i < userStorage.length; i++) {
        if (userStorage[i].email == emailInput.value) {
            flag = true;
        }
    }
    
    if (!emailInput.value.match(emailRegex)) {
        emailErrorBox.style.display = "block";
        emailErrorBox.innerText = "Please enter a valid Email";
        emailInput.style.border = "2px solid red"
        return;
    } else if (flag) {
        emailErrorBox.style.display = "block";
        emailErrorBox.innerText = "This email is already registered";
        emailInput.style.border = "2px solid red"
        return;
    } else {
        emailErrorBox.innerText = "";
        emailErrorBox.style.display = "none";
        emailInput.style.border = "none"
        return true;
    }
}

function checkPasswordValidation() {
    let numberCountCheck = false;
    for (let i = 0; i < passwordInput.value.length; i++) {
        if (passwordInput.value[i].charCodeAt() >= 48 && passwordInput.value[i].charCodeAt() <= 57) {
            numberCountCheck = true;
        }
    }
    if (passwordInput.value.trim() == "") {
        passwordErrorBox.style.display = "block";
        passwordErrorBox.innerText = "Please enter a valid Password";
        passwordInput.style.border = "2px solid red"
        return;
    } else if (passwordInput.value.length < 8) {
        passwordErrorBox.style.display = "block";
        passwordErrorBox.innerText = "Password must be atleast 8 characters long";
        passwordInput.style.border = "2px solid red"
        return;
    } else if (!numberCountCheck) {
        passwordErrorBox.style.display = "block";
        passwordErrorBox.innerText = "Password must contain a number";
        passwordInput.style.border = "2px solid red"
        return;
    } else {
        passwordErrorBox.innerText = "";
        passwordErrorBox.style.display = "none";
        passwordInput.style.border = "none"
        return true;
    }
}

function confirmPasswordMatch() {
    if (!(confirmPasswordInput.value == passwordInput.value)) {
        confirmPasswordErrorBox.style.display = "block";
        confirmPasswordErrorBox.innerText = "The Passwords Dont Match";
        confirmPasswordInput.style.border = "2px solid red"
        return;
    } else {
        confirmPasswordErrorBox.innerText = ""
        confirmPasswordErrorBox.style.display = "none"
        confirmPasswordInput.style.border = "none"
        return true;
    }
}

function registerUser() {

    if (checkUsernameValidation() && checkEmailValidation() && checkPasswordValidation() && confirmPasswordMatch()) {

        let obj = {
            username: usernameInput.value,
            email: emailInput.value,
            password: passwordInput.value
        };

        userStorage.push(obj)
        localStorage.setItem("storage", JSON.stringify(userStorage));
        // var test = localStorage.getItem("storage")
        // test = JSON.parse(test)
        // console.log(test)
        // console.log (userStorage)



        alert("User Succesfully registered");
        usernameInput.value = ""
        emailInput.value = ""
        passwordInput.value = ""
        confirmPasswordInput.value = ""
        switchToLoginForm()
    } else {
        checkUsernameValidation()
        checkEmailValidation()
        checkPasswordValidation()
        confirmPasswordMatch()
    }
}


const l_emailInput = document.getElementById("l-emailInput");
const l_passwordInput = document.getElementById("l-passwordInput");

const l_ErrorBox = document.getElementById("l-ErrorBox")

function checkLoginInfo() {
    var flag = false
    var j = 0;
    for (let i = 0; i < userStorage.length; i++) {
        j++
        if (userStorage[i].email == l_emailInput.value && userStorage[i].password == l_passwordInput.value) {
            flag = true;
            l_passwordInput.style.border = "none";
            l_ErrorBox.style.display = "none"
            l_ErrorBox.innerText = "";
            l_passwordInput.value = ""
            l_emailInput.value = ""
            break;
        }
    }
    j = j-1;
    // console.log(userStorage)

    if (flag == true) {
        alert("user logged in")
        var welcomeUser = document.getElementById ("userWelcome");
        welcomeUser.style.display = "block";
        welcomeUser.innerText = `Hello ${userStorage[j].username}`;
        signupForm.style.display = "none";
        loginForm.style.display = "none"
        return;
    } else {
        l_passwordInput.style.border = "2px solid red";
        l_ErrorBox.style.display = "block"
        l_ErrorBox.innerText = "Incorrect email or password";
        l_passwordInput.value = ""
        return;
    }
}


// console.log ("0".charCodeAt())//48
// console.log ("10".charCodeAt(1))//57