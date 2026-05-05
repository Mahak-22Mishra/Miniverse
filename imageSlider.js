const image = ["pic1.jpg", "pic2.jpg","pic3.jpg","pic4.jpg", "pic5.jpg", "pic6.jpg", "pic7.jpg", "pic8.jpg"];
index = 1;

let Pic = document.getElementById("i1");
let Button1 = document.getElementById("btn1");
let Button2 = document.getElementById("btn2");

Button1.addEventListener("click",Nextimage)
Button2.addEventListener("click",Previousimage)

function Nextimage(){
 Pic.src = "images/" + image[index]
 if (index == image.length - 1)
    index = 0;
else
 index++
}


let index2 = image.length - 1;
function Previousimage(){

if (index2 == 0)
    index2 = image.length - 1;
else
index2--
Pic.src = "images/" + image[index2];
}