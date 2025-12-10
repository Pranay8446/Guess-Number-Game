let min = 1
let max = 10
let mid = Math.floor((min + max) / 2)

let guess = document.getElementById("guess")

const updateGuess = () => {

    if (min > max) {
        alert("Incorrect input!")
        return;
    }

    mid = Math.floor((min + max) / 2)
    guess.innerText = mid
}

const guessNumber = () => {
    document.getElementById("start").style.display = "none"
    document.getElementById("correct").style.display = "block"
    updateGuess();
}

const less = ()  => {
    max = mid - 1
    updateGuess()
}

const greater = () => {
    min = mid + 1
    updateGuess()
}

const correctGuess = () => {
    alert("Yay! I guessed your number: " + mid)
}
