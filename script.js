document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let studentName = document.getElementById("name").value;

    document.getElementById("success").textContent =
        "Registration Successful! Welcome, " + studentName + " 🎀";

    this.reset();
});