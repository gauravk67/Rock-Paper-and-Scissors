       function play(userChoice) {
            // Choices available
            const choices = ["rock", "paper", "scissors"];

            // Computer randomly selects one
            const computerChoice = choices[Math.floor(Math.random() * 3)];

            let result = "";

            // Game rules
            if (userChoice === computerChoice) {
                result = "It's a tie!";
            } else if (
                (userChoice === "rock" && computerChoice === "scissors") ||
                (userChoice === "paper" && computerChoice === "rock") ||
                (userChoice === "scissors" && computerChoice === "paper")
            ) {
                result = "You win! 🎉";
            } else {
                result = "You lose! 😢";
            }

            // Show result on screen
            document.getElementById("result").innerHTML = `
                You chose: <b>${userChoice}</b><br>
                Computer chose: <b>${computerChoice}</b><br><br>
                <span>${result}</span>
            `;
        }