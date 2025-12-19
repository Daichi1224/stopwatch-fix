const buttons = document.querySelectorAll('.js-toggle-btn');

buttons.forEach(button => {
    button.addEventListener('click', () => {

        buttons.forEach(btn => {
            btn.classList.remove('is-active');
        });

        button.classList.add('is-active');
    });
});

const displayA = document.querySelector('.count-a'); 
const displayB = document.querySelector('.count-b'); 
const displayC = document.querySelector('.count-c'); 
const displayD = document.querySelector('.count-d'); 

const button = document.querySelectorAll('.js-toggle-btn');
const startBtn = buttons[0]; 
const stopBtn  = buttons[1]; 
const resetBtn = buttons[2]; 

let startTime = 0;   
let elapsedTime = 0; 
let timerId = null;

startBtn.addEventListener('click', () => {
    if (timerId !== null) {
        return;
    }
    
    startTime = Date.now() - elapsedTime; 
    timerId = setInterval(updateTime, 10); 

    startBtn.disabled = false;
    stopBtn.disabled = false;
});

stopBtn.addEventListener('click', () => {

    clearInterval(timerId);
    timerId = null; 
    elapsedTime = Date.now() - startTime; 

    stopBtn.disabled = true; 
});

resetBtn.addEventListener('click', () => {

    clearInterval(timerId);
    timerId = null;
    elapsedTime = 0;
    
    displayA.textContent = "0";
    displayB.textContent = "0";
    displayC.textContent = "0";
    displayD.textContent = "0";
    
    startBtn.disabled = false; 
    stopBtn.disabled = true;   
});

function updateTime() {
    elapsedTime = Date.now() - startTime; 

    const ms  = Math.floor((elapsedTime % 1000) / 10); 
    const sec = Math.floor(elapsedTime / 1000) % 60;   
    const min = Math.floor(elapsedTime / (1000 * 60)) % 60; 
    const hr  = Math.floor(elapsedTime / (1000 * 60 * 60)); 

    displayA.textContent = String(hr); 
    displayB.textContent = String(min);
    displayC.textContent = String(sec);
    displayD.textContent = String(ms);
}
