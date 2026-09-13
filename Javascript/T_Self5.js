function add()
{
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result = a + b;

    document.getElementById("answer").value = result;
}

function subtract()
{
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result = a - b;

    document.getElementById("answer").value = result;
}

function multiply()
{
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result = a * b;

    document.getElementById("answer").value = result;
}

function divide()
{
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result = a / b;

    document.getElementById("answer").value = result;
}
function clearData()
{
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("answer").value = "";
}