let secretNumber = 7;

let guess = Number(prompt("Guess the number (1-10)"));

// Writing conditions here

if(guess == 7){
    console.log("Correct Guess!");
}
else if(guess>7){
    console.log("Too High!");
}
else if(guess<7){
    console.log("Too Low!")
}
