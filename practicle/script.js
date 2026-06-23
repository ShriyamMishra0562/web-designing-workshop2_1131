function check() {

    let n = document.getElementById("num").value;
    let result = document.getElementById("result");

    if (n === "") {
        result.innerHTML = "Please enter a number";
        return;
    }

    n = Number(n);

    if (n % 2 == 0) {
        result.innerHTML = n + " is an Even Number";
    }
    else {
        result.innerHTML = n + " is an Odd Number";
    }

    console.log("Entered Number: " + n);
}