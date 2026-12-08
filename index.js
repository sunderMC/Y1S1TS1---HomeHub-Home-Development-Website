// get all instances of the id "likes" in an array,
// same with id "like-counter"
// setup click detection for each button, and the way the html is setup should allow for the button and counter to be indexed with the same value
// also have it change states and increment when pressed then decrement when pressed again


let likeButton = document.querySelectorAll("#likes")
let likeCounter = document.querySelectorAll("#like-counter")

console.log(likeButton, likeCounter)
function likeSytem (index){
    //checks if the button has been liked, if so, removed the class and decrements the counter
    if (likeButton[index].classList.contains("liked")) {
        likeButton[index].classList.remove("liked")
        likeCounter[index].innerHTML = parseInt(likeCounter[index].innerHTML) - 1
        return
    }
    //if it isnt, increment then add the class
    likeCounter[index].innerHTML = parseInt(likeCounter[index].innerHTML) + 1
    likeButton[index].classList.add("liked")
}

for (let i = 0; i < likeButton.length; i++) {
    likeButton[i].addEventListener("click", function() {
        likeSytem(i);
    });
}

// this is all MOCK data, backend stuff is next years work
//next up, mock comment adding, the form submit buttons will be linked to a function on this end and will read form data to post a fake comment onto the page
// now i dont know if i can do this the way i want (string concatenation then appeding it to the page (yeah as if it would be that easy))
// anyway, it takes the index of the post so it knows where to shove it, and it also take the form data (NOT through the function parameters)

function addComment(index) {
    // i was planning to make this better for potential future backend implementation, but who even gives a damn anymore
    // index id names baby, thats the piss easy reference method
    var commentInput = document.getElementById("comment-" + index);
    //this should get the comment as a string, now we just need to append it to the page
    var commentText = commentInput.value;
    // now get the comment container for the post, format is "comment-container-" + index
    var commentContainer = document.getElementById("comment-container-" + index);
    // create a new comment element
    var newComment = document.createElement("div");
    // div class object, just assign values to each of the potentially needed variables to construct the comment, then append it to the comment container associated with the post.
    newComment.className = "container-fluid";
    newComment.innerHTML = "<h5 class='mb-0'><img src='PFP.jpg' alt='Profile Picture' style='height: 30px; width: auto; '> You</h5><p>" + commentText + "</p>";
    newComment.id = "comment";
    // append the newly constructed comment to the comment container
    commentContainer.appendChild(newComment);

}