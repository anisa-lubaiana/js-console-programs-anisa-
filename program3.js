 console.log("Welcome to the Number Guessing Game!");   
 
        let randomNumber = Math.floor(Math.random() * 100) + 1;
        let attempts = 0;

        function checkGuess() {
            let userGuess = parseInt(document.getElementById("guessInput").value);
            attempts++;
            let messageElement = document.getElementById("message");

            if (userGuess === randomNumber) {
                messageElement.textContent = `Congratulations! You guessed the number in ${attempts} attempts.`;
            } else if (userGuess > randomNumber) {
                messageElement.textContent = "Too high! Try again.";
            } else {
                messageElement.textContent = "Too low! Try again.";
            }
        }
