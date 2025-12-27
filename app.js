const display = document.getElementById("display");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
display.scrollLeft = display.scrollWidth;

buttons.forEach(button => {
    const value = button.getAttribute("data-value");
    if(value !== null) {
        button.addEventListener("click", () => {
            currentInput += value;
            display.value = currentInput;
        });
    }
});

clearBtn.addEventListener("click",() => {
    currentInput = "";
    display.value = "";
    display.scrollLeft = display.scrollWidth;
});

equalsBtn.addEventListener("click",() => {
    try {
        const result = calculateExpression(currentInput);
        display.value = result;
        currentInput = result.toString();
    } 
    catch {
        display.value = "error";
        currentInput = "";
    }
    
});

function calculateExpression(expr){
    const tokens = tokenize(expr);
    
    if (tokens.length === 0) return 0;

    let stack = [];
    for (let i = 0; i < tokens.length; i++){
        const token = tokens[i];
        if (token === "*" || token === "/"){
            const prev = stack.pop();
            const next = parseFloat(tokens[++i]);
            let result = token === "*" ? prev * next : prev / next;
            stack.push(result);
        } else{
            if(token === "+" || token === "-") stack.push(token);
            else stack.push(parseFloat(token));
        }
    }

    // stack = [12, "+" , "13" , "-" , "4"]
    let result = stack[0];  //12
    for (let i = 1; i < stack.length; i++){
        const token = stack[i];
        if (token === "+") result += stack[++i];
        else if (token === "-") result -= stack[++i];
    }

    return result;
}


function tokenize(expr){
    const regex = /(\d+\.?\d*|\+|\-|\*|\/)/g;
    return expr.match(regex) || [];
}

