const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");
buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        let value = button.innerText;

        if(value == "c") {
             display.value = "";
        }
        else if (value == "DEL") {
            display.value = display.value.slice(0,-1);
        }
        else if (value == "=") {
            try {
                display.value = eval(display.value);
            } catch (error) {
                display.value = "Error";
            }
        }
        else {
            let lastChar = display.value.slice(-1);

            if (
                ["+", "-", "*", "/"].includes(lastChar) &&
                ["+", "-", "*", "/"].includes(value)
            ){
                return;
            }
            display.value += value;
        }
    });
});

document.addEventListener("keydown", function(event) {
    
    let key = event.key;

    if (key >= "0" && key <= "9") {
        display.value += key;
    }
    else if (["+", "-", "*", "/", "."].includes(key)) {
        display.value += key;
    }
    else if (key === "Backspace") {
        display.value = display.value.slice(0,-1);
    }
    else if (key === "Escape") {
        display.value = "";
    }
    else if (key === "Enter") {
        try {
            display.value = eval(display.value);
        } catch (error) {
            display.value = "Error";
        }
    }
});

document.addEventListener("keydown", function(event) {
    let key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        ["+", "-", "*", "/", "."].includes(key)
    ) {
        display.value += key;
    }
    else if (key === "Enter") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }
    else if (key === "Backspace") {
        display.value = display.value.slice(0,-1);
    }
    else if (key === "Escape") {
        display.value = "";
    }
});