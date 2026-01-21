//Subway Passenger Counter App.

// initialize the count as 0

// listen for clicks on the increment button

// increment the count variable when the button is clicked

// change the count-el in the HTML to reflect the new count

let countEl = document.getElementById("count-el")
let count = 0
let saveEl = document.getElementById("save-el")
console.log(saveEl)
function increment(){
    count += 1; //Count will increase each time.
    countEl.textContent = count; //It is attaching the figure, which is 0 in the .html file, to the function that we have written for count and applying that to the 0.
}

function save(){
    countStr = " " + count + " - "
    saveEl.textContent += countStr
    console.log(countEl.textContent)
    count = 0
    countEl.textContent = count
}




