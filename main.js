function getValues() {
    const a = parseFloat(document.getElementById("first-number").value);
    const b = parseFloat(document.getElementById("second-number").value);
    return [a, b];
}

function add(){

    const[a,b]=getValues();
    displayResult(a + b);

}

function subtract() {
    const [a, b] = getValues();
    displayResult(a - b);
}

function multiply() {
    const [a, b] = getValues();
    displayResult(a * b);
}

function divide() {
    const [a, b] = getValues();
    if (b === 0) return "Error: division by zero";
    displayResult(a/b);
}


function power(){

    const[a,b]=getValues();
    let result=1;

    for (let i=0;i<b;i++){

        result*=a;

    }

    displayResult(result);


}

function displayResult(result) {
    const output = document.getElementById("output");
    output.innerHTML = String(result);
    output.style.color = result < 0 ? "red" : "black";
    

}


function clearCalc() {
    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    const output = document.getElementById("output");
    output.innerHTML = "Result";


}

window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("addition").addEventListener("click", add);
    document.getElementById("subtraction").addEventListener("click", subtract);
    document.getElementById("multiplication").addEventListener("click", multiply);
    document.getElementById("division").addEventListener("click", divide);
    document.getElementById("power").addEventListener("click", power);
    
});