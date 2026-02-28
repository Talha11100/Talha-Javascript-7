// Function To Show Output
const showOutput = (html) => {
    document.getElementById("output").innerHTML = html
    document.getElementById("output").style.textAlign = 'center'
}

// Original Time
var originalTime = new Date()

// Buttons

// If Else Statement to show Days
function ifElseStatement() {
    let today = originalTime.getDay()
    if (today == 0) {
        alert("It's Sunday")
    } else if (today == 1) {
        alert("It's Monday")
    } else if (today == 2) {
        alert("It's Tuesday")
    } else if (today == 3) {
        alert("It's Wednesday")
    } else if (today == 4) {
        alert("It's Thursday")
    } else if (today == 5) {
        alert("It's Friday")
    } else {
        alert("It's Saturday")
    }
}

// Switch Statement to show Days
function switchStatemnet() {
    let today = originalTime.getDay()
    switch (today) {
        case 0: showOutput("It's Sunday")
            break;
        case 1: showOutput("It's Monday")
            break;
        case 2: showOutput("It's Tuesday")
            break;
        case 3: showOutput("It's Wednesday")
            break;
        case 4: showOutput("It's Thursday")
            break;
        case 5: showOutput("It's Friday")
            break;
        default: showOutput("It's Saturday")
            break;
    }
}

// Keep Askin the Name
function keepAskingName() {
    do {
        var name = prompt("Enter Your Name")
    } while (name === null || name.length < 3);
    showOutput(name)
}

// CLear Output
function clearOutput() {
    document.getElementById("output").innerHTML = ""
}