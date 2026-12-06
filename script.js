// AI Generated
fetch("https://recipe-backend-wyp3.onrender.com/api/recipes/hello/")
    .then(response => response.json())
    .then(data => {
        console.log(data.message);
    })
    .catch(error => {
        console.log("Could not connect to the backend.");
        console.error(error);
    });