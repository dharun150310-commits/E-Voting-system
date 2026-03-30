function register() {
    let email = document.getElementById("email").value;

    if (!email) {
        alert("Enter email!");
        return;
    }

    let otp = Math.floor(100000 + Math.random() * 900000).toString();

    localStorage.setItem(email, JSON.stringify({
        otp: otp,
        voted: false
    }));

    alert("Your OTP: " + otp);
}

function verifyOTP() {
    let email = document.getElementById("email").value;
    let enteredOtp = document.getElementById("otp").value;

    let user = JSON.parse(localStorage.getItem(email));

    if (user && user.otp === enteredOtp) {
        localStorage.setItem("verifiedUser", email);
        alert("Verified Successfully!");
        window.location.href = "vote.html";
    } else {
        alert("Invalid OTP!");
    }
}

function vote(candidate) {
    let email = localStorage.getItem("verifiedUser");

    if (!email) {
        alert("Verify OTP first!");
        return;
    }

    let user = JSON.parse(localStorage.getItem(email));

    if (user.voted) {
        alert("Already voted!");
        return;
    }

    user.voted = true;
    localStorage.setItem(email, JSON.stringify(user));

    let votes = JSON.parse(localStorage.getItem("votes")) || {};

    votes[candidate] = (votes[candidate] || 0) + 1;

    localStorage.setItem("votes", JSON.stringify(votes));

    alert("Vote submitted!");
}

function showResults() {
    let votes = JSON.parse(localStorage.getItem("votes")) || {};

    let output = "";

    for (let candidate in votes) {
        output += candidate + ": " + votes[candidate] + " votes<br>";
    }

    if (output === "") {
        output = "No votes yet!";
    }

    document.getElementById("results").innerHTML = output;
}  