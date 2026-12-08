let user_score = 0;
let ai_score = 0;
const jsConfetti = new JSConfetti();
function play(user) {
    let num = Math.floor(Math.random() * 10);
    let ai;
    if (num >= 0 && num <= 3) {
        ai = "scissor";
    }
    else if (num >= 4 && num <= 7) {
        ai = "paper";
    }
    else {
        ai = "stone";
    }
    document.getElementById("User").innerHTML = "You have chosen : " + user;
    document.getElementById("Ai").innerHTML ="AI has chosen : " + ai;
    if (
        (user == "paper" && ai == "stone") ||user == "stone" && ai == "scissor" || user == "scissor" && ai == "paper")
     {
        user_score++;
        document.getElementById("Winner").innerHTML = "Winner : You 🏆";
       jsConfetti.addConfetti()

    }
    else if (
        (ai == "paper" && user == "stone") ||ai == "stone" && user == "scissor" ||ai == "scissor" && user == "paper")
 {
       ai_score++;
        document.getElementById("Winner").innerHTML = "Winner : AI 🤖";
    }
    else {

        document.getElementById("Winner").innerHTML = "Match Draw 🤝";
    }
    document.getElementById("u_s").innerHTML = "Your Score : " + user_score;
    document.getElementById("ai_s").innerHTML = "AI Score : " + ai_score;
    console.log("User has chosen : " + user);
    console.log("AI has chosen : " + ai);
}