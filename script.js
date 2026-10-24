// AI Generated
fetch("https://recipe-backend-wyp3.onrender.com/api/recipes/hello/")
    .then(response => response.json())
    .then(data => {
        document.getElementById("message").textContent = data.message;
    })
    .catch(error => {
        document.getElementById("message").textContent =
            "Could not connect to the backend.";
        console.error(error);
    });