//say hello to my little script
// alright heres the deal, this is for mock sign ins and logins, the login page has 1 set example user and only checks for that
// the sign up page has a system that puts the users input through basic validation as well as comparing it to the example user
// if it passes, re-direct to the profile page, if it fails add an error message to the page and do not redirect
// form control sucks but i wish i could use it, it seems like it could make it a whole lot easier but it just DOESENT WORK
// it keeps refreshing the page on submit and i dont know why, and i dont want it to do that
// anyway

//dont need to worry about setting up an event listener, ive got it hooked up to the submit buttons "onclick" attribute
//bro i love utilising class attributes, assigning variable values is sooo much easier cause i can just name them
//why doesent python have this????
let exampleUser = {
    username: "exampleUser",
    password: "examplePassword"
}


function login() {
    // fetch thems input vals
    let usernameInput = document.getElementById("username").value;
    let passwordInput = document.getElementById("password").value;
    //eggcellent
    //yo how do i do ifelse in js again i forgot
    if (usernameInput === exampleUser.username && passwordInput === exampleUser.password) {
        //this is if it matches, so redirect the user to the profile page
        window.location.href = "profile.html";
    }
    else {
        //this is if it doesnt match, so add an error message to the page
        let errorMessage = document.getElementById("error-message");
        errorMessage.innerHTML = "Invalid username or password. Please try again.";
    }
}

function signUp() {
    // fetch the three input vals
    let usernameInput = document.getElementById("username").value;
    let passwordInput = document.getElementById("password").value;
    let confirmPasswordInput = document.getElementById("confirm-password").value;
    // basic validation, check if the username is the same as the example user, if so, add an error message to the page
    if (usernameInput === exampleUser.username) {
        let errorMessage = document.getElementById("error-message");
        errorMessage.innerHTML = "Username already taken. Please choose a different username.";
        return;
    }
    // then, check if the password and confirm password match, if not, add an error message to the page
    if (passwordInput !== confirmPasswordInput) {
        let errorMessage = document.getElementById("error-message");
        errorMessage.innerHTML = "Passwords do not match. Please try again.";
        return;
    }
    // uuughh, yeah, then just redirect to the profile page
    window.location.href = "profile.html";
    // easy as apple pie
    // profile page always has mock data, so no need to worry about passing the data on
}
