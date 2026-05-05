let num1 = 0, num2 = 0, ans = 0 , op = "";

function displayNumber(value){
    let display = document.getElementById("display");
    display.value = display.value + value;
} 
function Calculate(){
    let display = document.getElementById("display");
    num2 = display.value;
    let  expr = num1 + op + num2;
    console.log(expr);
    let answer = eval(expr);
    display.value = answer;
}

function ClearScreen(){
    let display = document.getElementById("display");
    display.value = "";
}

function setOperator(operator){
    op = operator;
    let display = document.getElementById("display");
    num1 = display.value
    ClearScreen()
}