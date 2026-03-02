document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    const savedUser = JSON.parse(localStorage.getItem("eventoraUser"));

    if(savedUser && email === savedUser.email && password === savedUser.password){

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userRole", savedUser.role);

        if(savedUser.role === "organizer"){
            window.location.href = "dashboard.html";
        } else {
            window.location.href = "index.html";
        }

    } else {
        alert("Invalid email or password");
    }
});