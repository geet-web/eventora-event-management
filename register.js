document.querySelectorAll(".toggle").forEach(btn => {
    btn.addEventListener("click", function () {
        const input = this.previousElementSibling;
        input.type = input.type === "password" ? "text" : "password";
    });
});

document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.querySelector("input[type='text']").value;
    const email = document.querySelector("input[type='email']").value;
    const phone = document.querySelector("input[type='tel']").value;
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;
    const role = document.querySelector("input[name='role']:checked").value;

    if(password !== confirm){
        alert("Passwords do not match");
        return;
    }

    const user = { name, email, phone, password, role };

    localStorage.setItem("eventoraUser", JSON.stringify(user));

    alert("Account created successfully!");
    window.location.href = "login.html";
});