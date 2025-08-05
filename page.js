// Element selectors
let btn = document.querySelector("#btn1");
let subj = document.querySelector(".subject");
let txt = document.querySelector("textarea");
let box = document.querySelector(".box");
let form = document.querySelector(".form");
let response = document.querySelector(".response");
let res1 = document.querySelector(".res");
let ques_h1 = document.querySelector("#ques-h1");
let ques_p = document.querySelector("#ques-p");
let add_input = document.querySelector("#add-input");
let add_comment = document.querySelector("#add-comment");
let add_submit = document.querySelector("#add-submit");
let sub = document.querySelector("#subbtn");
let resolve = document.querySelector("#resolve");

let identify = 0;
const arr = JSON.parse(localStorage.getItem("items")) || [];
// identify = arr.length;

// Function to display a response
function call(obj2) {
    let res_div = document.createElement("div");
    res_div.setAttribute("class", "res_div");
    res1.append(res_div);

    let res_h1 = document.createElement("h1");
    let res_p = document.createElement("p");

    res_div.append(res_h1);
    res_div.append(res_p);

    res_h1.innerText = "Name: " + obj2.name;
    res_p.innerText = "Comment: " + obj2.comment;

    // Like and Dislike buttons
    let likeBtn = document.createElement("button");
    likeBtn.innerText = `Like (${obj2.likes || 0})`;
    res_div.append(likeBtn);

    let dislikeBtn = document.createElement("button");
    dislikeBtn.innerText = `Dislike (${obj2.dislikes || 0})`;
    res_div.append(dislikeBtn);

    // Event listeners for like and dislike buttons
    likeBtn.addEventListener("click", () => {
        obj2.likes = (obj2.likes || 0) + 1;
        likeBtn.innerText = `Like (${obj2.likes})`;
        localStorage.setItem("items", JSON.stringify(arr)); 
    });

    dislikeBtn.addEventListener("click", () => {
        obj2.dislikes = (obj2.dislikes || 0) + 1;
        dislikeBtn.innerText = `Dislike (${obj2.dislikes})`;
        localStorage.setItem("items", JSON.stringify(arr)); 
    });
}

// Function that show the time
function getTimeAgo(timestamp) {
    const now = Date.now();
    const diffInSeconds = Math.floor((now - timestamp) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    const minutes = Math.floor(diffInSeconds / 60);
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
}

sub.addEventListener("click", () => {
    if (subj.value === "" || txt.value === "") {
        alert("Both sections are required before submission");
    } else {
        const timestamp = Date.now(); // Record the current time

        const obj = {
            id: identify,
            subject: subj.value,
            question: txt.value,
            responses: [],
            time: timestamp, // Store the timestamp
            favorite: false // Initialize favorite status
        };
        arr.push(obj);
        localStorage.setItem("items", JSON.stringify(arr));
        identify++;

        displayQuestion(obj);

        subj.value = "";
        txt.value = "";
    }
});

// Function to display a question and its timer
function displayQuestion(obj) {
    let div1 = document.createElement("div");
    let space=document.createElement("div");
    space.classList.add("space");
    div1.classList.add('mdiv');
    div1.setAttribute("data-id", obj.id);
    // div1.append(space);
    box.append(div1);

    let h1 = document.createElement("h1");
    h1.innerHTML = obj.subject;

    let para = document.createElement("p");
    para.innerHTML = obj.question;

    let timePara = document.createElement("p");
    // timePara.classList.add("timepara");
    div1.append(h1);
    div1.append(para);
    div1.append(space);
    space.append(timePara);

    // Timer update function to show "time ago"
    const updateTime = () => {
        timePara.innerText = `Posted ${getTimeAgo(obj.time)}`;
    };
    updateTime(); // Show the initial time
    setInterval(updateTime, 4000); // Update every second
    clearInterval(updateTime);

    // Favorite button
    let favBtn = document.createElement("button");
    favBtn.innerText = obj.favorite ? "★ Favorite" : "☆ Favorite";
    favBtn.style.backgroundColor= obj.favorite ? "cornflowerblue" : "white";
    favBtn.style.color = obj.favorite ? "white" : "black";
    
    space.append(favBtn);    
    // div1.append(favBtn);

    // Event listener for marking as favorite
    favBtn.addEventListener("click", () => {
        obj.favorite = !obj.favorite;
        favBtn.innerText = obj.favorite ? "★ Favorite" : "☆ Favorite";
        favBtn.style.backgroundColor= obj.favorite ? "cornflowerblue" : "white";
        favBtn.style.color= obj.favorite ? "white" : "black";

        localStorage.setItem("items", JSON.stringify(arr));
    });

    // Event listener for question click
    div1.addEventListener("click", () => {
        form.classList.add("hide");
        response.classList.remove("hide1");
        ques_h1.innerHTML = obj.subject;
        ques_p.innerHTML = obj.question;
        res1.innerHTML = "";

        obj.responses.forEach(call);

        add_submit.onclick = () => {
            const obj2 = {
                name: add_input.value,
                comment: add_comment.value,
            };
            add_input.value = "";
            add_comment.value = "";

            obj.responses.push(obj2); // Add response to the question's response array
            localStorage.setItem("items", JSON.stringify(arr));

            call(obj2);
        };
    });
}

// Load data on page load
window.onload = function () {
    arr.forEach(displayQuestion);
    // showFavoriteQuestions(); // Display favorite questions on load

    resolve.addEventListener("click", () => {
        const activeId = arr.findIndex(item => item.subject === ques_h1.innerHTML && item.question === ques_p.innerHTML);
        if (activeId !== -1) {
            arr.splice(activeId, 1); // Remove the question from the array
            localStorage.setItem("items", JSON.stringify(arr)); 
            location.reload(); // Reload the page to reflect changes
        }
    });

    btn.addEventListener("click", () => {
        form.classList.remove("hide");
        response.classList.add("hide1");
    });
};

// Function to show favorite questions
// function showFavoriteQuestions() {
//     const favoritesBox = document.querySelector(".favorites"); // A separate container for favorite questions
//     favoritesBox.innerHTML= ""; // Clear existing favorites

//     arr.forEach(item => {
//         if (item.favorite) {
//             let favDiv = document.createElement("div");
//             favDiv.classList.add("fav_div");

//             let favH1 = document.createElement("h1");
//             favH1.innerHTML = item.subject;

//             let favPara = document.createElement("p");
//             favPara.innerHTML = item.question;

//             favDiv.append(favH1);
//             favDiv.append(favPara);
//             favoritesBox.append(favDiv);
//         }
//     });
// }
