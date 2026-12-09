//posts page, dear god
// despite being mock data its gonna really piss me off to implement this stuff, so i gotta write it all down
//FUCK THE IMAGE UPLOADER, RUN IT PURE TEXT ONLY, SHOULDA SPECIFIED IT IN THE BRIEF PAL HAHAHAHAHAH
// list list list
// ok wait, once the function is called it collects the following data:
// 1. the selected post type (tip, guide, reccomendation)
// 2. post title
// 3. post content
// yuuup thats it, not even gonna bother with images nor cost breakdown because it doesent specify it in the brief
// like i always say, if it aint written i wont write it,

// just so that you know [F06] is the requirement that specifies "Submit a tip, guide or recommendation: Validate a user-facing submission form and show a preview or on-page result."
// im not seeing no "submit images or cost breakdown" in there
// thats my reasoning

// just copied this from index.js lul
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

let likeButton = document.querySelectorAll("#likes")
let likeCounter = document.querySelectorAll("#like-counter")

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

//time for the post creator!
//function will be called on the html form so dont worry bout no event listener here either
// this little guy below me ensures that the comment index's stay consistent with the post index's so that it can be referenced properly.
// Really shoddy, but WORKS
var currentCommentIndexCounter = 5



function createPost() {
    //2 secs need to assign ID's to the input forms
    //post-type, post-title, post-content
    var postType = document.getElementById("post-type").value;
    var postTitle = document.getElementById("post-title").value;
    var postContent = document.getElementById("post-content").value;
    //OUTPUT ALL THESE VARIABLES TO THE CONSOLE
    console.log("Post Type: " + postType);
    console.log("Post Title: " + postTitle);
    console.log("Post Content: " + postContent);
    // postType is from a select input, so i dont exactly know if the value will be a direct string. hoping for the best!
    //now we need to check postTitle and postContent for empty strings, if they are empty then we need to return an error message to the user
    if (postTitle === "" || postContent === "") {
        //allort
        alert("Please fill in all fields before submitting your post.");
        return;
    }
    // now for the annoying part, a full ass post element needs to be constructed then appended, first lets get the container we actually want to append to.
    var postContainer = document.getElementsByClassName("container-of-posts")[0];
    // now for post construction
    // wait, can you even nest divs inside of a innerHTML variable? ive got no other choice but lets see it
    var newPost = document.createElement("div");
    newPost.id = "post-container";
    newPost.className = "container-fluid";
    //AAAARGGHH, ITS DONE, PLEASE WORK
    //HOOOLLLYLYYY SHIT IT WORKS
    newPost.innerHTML = '<div class="container-fluid"><h5 class="mb-0"><img src="PFP.jpg" alt="Profile Picture" style="height: 30px; width: auto; "> You</h5><h2>'+ postTitle +' -- '+ postType +'</h2><p>'+ postContent +'</p></div><div class="row" style="padding: 10px"><div class="col"><button type="button" class="btn" id="likes" disabled>Like <p id="like-counter">0</p></button> </div><div class="col"><button type="button" class="btn" id="likes" disabled>Bookmark <p id="like-counter">0</p></button> </div></div><button type="button" class="btn-solid theme-danger" data-bs-toggle="dialog" data-bs-target="#report">REPORT</button><h2>Comments</h2><div><div class="mb-3"><label for="comment-'+ currentCommentIndexCounter +'" class="form-label">Comment</label><input type="Comment" class="form-control" id="comment-'+ currentCommentIndexCounter +'"></div><button type="Post" class="btn-solid theme-primary" onclick="addComment('+ currentCommentIndexCounter +')">Post</button></div><div id="comment-container-'+ currentCommentIndexCounter +'" class="container-fluid"></div><br>';
    //DONT TOUCH IT FOR THE LOVE OF GOD
    postContainer.appendChild(newPost);
    // increment currentCommentIndexCounter so that the next post will have a unique comment index
    currentCommentIndexCounter++;

}


