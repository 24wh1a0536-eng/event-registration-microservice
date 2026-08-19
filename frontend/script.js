document.getElementById("registrationForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const eventName = document.getElementById("event").value;

        const response = await fetch("http://localhost:3000/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                phone: phone,
                event: eventName
            })
        });

        const data = await response.json();

        document.getElementById("message").innerText = data.message;

        if (response.ok) {
            document.getElementById("registrationForm").reset();
        }
    });