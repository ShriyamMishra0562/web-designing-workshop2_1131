function calculate() {
    // Take input values
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    // Calculate results
    let sum = num1 + num2;
    let difference = num1 - num2;
    let product = num1 * num2;

    // Display results on webpage
    document.getElementById("output").innerHTML =
        "Sum = " + sum + "<br>" +
        "Difference = " + difference + "<br>" +
        "Product = " + product;
}