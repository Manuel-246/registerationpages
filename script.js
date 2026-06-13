
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill all fields");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        localStorage.setItem("registeredUser", JSON.stringify({
            name,
            email,
            password
        }));

        alert("Account Created Successfully!");
        window.location.href = "login.html";
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const user = JSON.parse(localStorage.getItem("registeredUser"));

        if (!user) {
            alert("No account found. Please Sign Up first.");
            window.location.href = "signup.html";
            return;
        }

        if (email === user.email && password === user.password) {
            alert("Login Successful!");
        } else {
            alert("Invalid Email or Password");
        }
    });
}
