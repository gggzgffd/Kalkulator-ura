let display = document.getElementById("display");

let buttons = Array.from(document.getElementsByClassName("button"));

buttons.map( button => {
    button.addEventListener("click", (e) =>  {
        switch(e.target.innerText){
            case "C":
                display.innerText = "";
                break;
            case "=":
                try{
                    display.innerText = eval(display.innerText);
                } catch {
                    display.innerText = "Error!";
                }
                
                    break;
            default:
                display.innerText += e.target.innerText
        }
    })

});

let startBtn = document.getElementById('start');
let stopBtn = document.getElementById('stop');
let resetBtn = document.getElementById('reset');
let hour = 0o0;
let minute = 0o0;
let second = 0o0;
let count = 0o0;
let timer = false;
startBtn.addEventListener('click', function() {
    timer = true;
    stopWatch();
});
stopBtn.addEventListener('click', function(){
    timer = false;
});
resetBtn.addEventListener('click',function() {
    timer = false;
    hour = 0;
    minute = 0;
    second = 0;
    count = 0;
    document.getElementById('Hr').innerHTML = "00";
    document.getElementById('Min').innerHTML = "00";
    document.getElementById('Sek').innerHTML = "00";
    document.getElementById('count').innerHTML = "00";
});

function stopWatch(){
    if (timer) {
        count++;

        if (count == 100) {
            second++;
            count = 0;
        }

        if (second == 60) {
            minute++;
            second = 0;
        }

        if (minute == 60) {
            hour++;
            minute = 0;
            second = 0;
        }
        let hrString = hour;
        let minString = minute;
        let sekString = second;
        let countString = count;

        if (hour < 10) {
            hrString = "0" + hrString;
        }

        if (minute < 10) {
            minString = "0" + minString;
        }

        if (second < 10) {
            sekString ="0" + sekString;
        }

        if (count < 10) {
            countString = "0" + countString;
        }

        document.getElementById('Hr').innerHTML = hrString;
        document.getElementById('Min').innerHTML = minString;
        document.getElementById('Sek').innerHTML = sekString;
        document.getElementById('count').innerHTML = countString;
        setTimeout(stopWatch, 10);
    }
}
