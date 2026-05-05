// Access Kiya 
function getValue(){
let n1 = document.getElementById("n1").value;
let n2 = document.getElementById("n2").value;

return [Number(n1), Number(n2)];
}
let result =  document.getElementById("result");


// Ab one by  one sare operations

function Add(){
    let [num1, num2] = getValue();
    let sum = num1 + num2;
    result.innerText = sum;
}

function Sub(){
    let [num1, num2] = getValue();
    let subtraction = num1 - num2;
    result.innerText = subtraction;
}

function Multi(){
    let [num1, num2] = getValue();
    let Multiply = num1*num2;
    result.innerText = Multiply;
}

function Divide(){
    let [num1, num2] = getValue();
    let Division = num1 / num2;
    result.innerText = Division;
}

function Mod(){
    let [num1, num2] = getValue();
    let Mod  = num1 % num2;
    result.innerText = Mod;
}

function Exp(){
    let [num1, num2] = getValue();
    let Exp = num1**num2;
    result.innerText = Exp;
}





