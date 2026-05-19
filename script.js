// const button = document.querySelector(".btn");

// console.log(button);

// button.addEventListener("click" , function()
//  {
 
//    // document.body.style.backgroundColor = "red" ;

// setInterval(function () {

//    let red = Math.random() * 256;

//    let green = Math.random() * 256;

//    let blue = Math.random() * 256;

//    let randomColor = `rgb(${red}, ${green}, ${blue})`;

//    document.body.style.backgroundColor = randomColor;

// }, 10);

   

  

// });


let d = document.querySelectorAll("div");

console.log(d);

d.forEach( function(year){
    console.log(year);

    year.style.color = "red";
  
});
