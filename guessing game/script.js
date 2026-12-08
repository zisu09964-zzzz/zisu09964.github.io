function checkAnswer() {
    const answer = Number(document.getElementById("answer").value);
    const result = document.getElementById("result");

    if (answer === 63) {
        alert("You are right!");
    } else {
        alert("Think again!");
    }
}
