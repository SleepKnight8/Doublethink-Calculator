let base = 100;

let HandType;
let sum;
let score;


function Evaluate() {
    HandType = Number(document.getElementById("handType").value);
    if (HandType !== 0){
    sum = 0;
    for (let i = 0; i < 5; i++) {
        let x = document.getElementById(`${i}`).value;
       if (!Number.isFinite(Number(x))){
           alert("User error detected!\nYou can only assign number");
            break
        }
        else if (!Number.isInteger(Number(x))){
            alert("User error detected!\nYou can only assign integers");
            break

        }
        else if (!(Number(x) >= 2 && Number(x) <= 14)){
            alert("User error detected!\nYou can't assign a value more than 14 or less than 2");
            break
       }
        else {
            sum += Number(x)
        }
    }
    score = (HandType*base)+sum
    document.getElementById("resultScore").innerHTML = score;
    }
    else{
        alert("User error detected!\nYou must select a hand type")
    }
}
