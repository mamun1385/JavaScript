let secretNumber = 7;

let guess = Number(prompt("Guess the number (1-10)"));

// Writing conditions here

if (guess == secretNumber) {
    console.log("Correct Guess!");
}
else if (guess > secretNumber) {
    console.log("Too High!");
}
else {
    console.log("Too Low!");
}
