```javascript
// Navbar background change on scroll

window.addEventListener("scroll", function(){


const navbar = document.querySelector(".navbar");


if(window.scrollY > 50){

navbar.style.background =
"rgba(0,0,0,0.9)";

}

else{

navbar.style.background =
"linear-gradient(to bottom,rgba(0,0,0,0.9),transparent)";

}


});







// Movie Popup


const movies = document.querySelectorAll(".movie-card");

const popup = document.getElementById("popup");

const close = document.getElementById("close");



movies.forEach(movie=>{


movie.addEventListener("click",()=>{


popup.style.display="flex";


});


});





close.addEventListener("click",()=>{


popup.style.display="none";


});






// Close popup when clicking outside


window.addEventListener("click",function(event){


if(event.target === popup){


popup.style.display="none";


}


});








// Search Function


const searchInput = document.getElementById("search");


const movieCards = document.querySelectorAll(".movie-card");



searchInput.addEventListener("keyup",function(){



let value =
searchInput.value.toLowerCase();



movieCards.forEach(card=>{



let image =
card.innerHTML.toLowerCase();




if(image.includes(value)){


card.style.display="block";


}

else{


card.style.display="none";


}



});



});









// Play Button


const playButton =
document.querySelector(".play");



playButton.addEventListener("click",()=>{


alert("▶ Starting movie playback...");


});








// More Info Button


const infoButton =
document.querySelector(".info");



infoButton.addEventListener("click",()=>{


popup.style.display="flex";


});
```
function loginUser(){


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



if(email && password){


localStorage.setItem(
"user",
email
);



alert("Login Successful!");


window.location.href="index.html";


}

else{


alert("Please enter email and password");


}


}