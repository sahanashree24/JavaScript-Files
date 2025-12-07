var key = document.querySelectorAll(".key")

// display
var inEl = document.getElementById("in")
var outEl = document.getElementById("out")

key.forEach(item => {
    item.addEventListener("click", function (event) {
        console.log('key =', event.target.innerText)
        // storing the key text content 
        let data = event.target.innerText;
        if (data === "C") {
            inEl.innerText = "";
        } else if (data === "CE") {
            inEl.innerText = "";
            outEl.innerText = "";
        } else if (data === "BS") {
            let x = inEl.innerText;
            inEl.innerText = x.substring(0, inEl.innerText.length - 1);
        } else if (data === "exp") {
            if (isNaN(inEl.innerText)) {
                outEl.innerText = "invalid input";
            } else {
                outEl.innerText = Math.exp(inEl.innerText)
            }
        } else if (data === "cbrt") {
            if (isNaN(inEl.innerText)) {
                outEl.innerText = "invalid input";
            } else {
                outEl.innerText = Math.cbrt(inEl.innerText)
            }
        } else if (data === "sqrt") {
            if (isNaN(inEl.innerText)) {
                outEl.innerText = "invalid input";
            } else {
                outEl.innerText = Math.sqrt(inEl.innerText)
            }
        } else if (data === "=") {
            let res = eval(inEl.innerText);
            outEl.innerText = res;
        } else {
            inEl.innerText += `${data}`;
        }


    });
})