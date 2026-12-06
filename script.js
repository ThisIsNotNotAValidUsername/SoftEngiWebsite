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


let user
async function Login() {
    const name = document.getElementById("user").value.trim();
    if (!name) {
        alert("Please enter a valid username.");
        return;
    }
    user = await createPlayer(name)
    FlappyBirdGlobals.highScore = user.high_score
    
    // Now that user is logged in, delete the loginDiv and start the game
    const loginDiv = document.getElementById("loginDiv");
    if (loginDiv) {
        loginDiv.remove();
    }
    startGame();
}

async function createPlayer(name) {
    const response = await fetch(
        "https://recipe-backend-wyp3.onrender.com/api/players/",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name }),
        }
    );

    const player = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(player.error ?? `Request failed (${response.status})`);
    }

    console.log(player);
    return player;
}

async function updatePlayerHighScore(player, score) {
    if (!player || !Number.isInteger(player.id)) {
        throw new Error("A valid player is required.");
    }

    const response = await fetch(
        `https://recipe-backend-wyp3.onrender.com/api/players/${player.id}/`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ high_score: score }),
        }
    );

    const updatedPlayer = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            updatedPlayer.error ?? `Request failed (${response.status})`
        );
    }

    return updatedPlayer;
}