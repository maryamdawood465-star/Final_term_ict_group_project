
const form = document.getElementById("admissionForm");




form.addEventListener("submit", function(event) {

    
    event.preventDefault();



    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const program = document.getElementById("program").value;

    const description =
        document.getElementById("description").value.trim();

    const message = document.getElementById("message");




    if (
        !name ||
        !email ||
        !mobile ||
        !program ||
        !description
    ) {

        message.style.color = "red";

        message.textContent =
            "Please fill in all fields.";

        return;
    }




    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        message.style.color = "red";

        message.textContent =
            "Please enter a valid email address.";

        return;
    }




    const mobilePattern = /^03[0-9]{9}$/;

    if (!mobilePattern.test(mobile)) {

        message.style.color = "red";

        message.textContent =
            "Enter a valid Pakistani mobile number (03XXXXXXXXX).";

        return;
    }


    

    message.style.color = "green";

    message.textContent =
        "Your admission inquiry has been submitted successfully!";


  dation
    form.reset();

});