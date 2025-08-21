let count = 0;
let h1 = document.querySelector("h1");
let timer = null;
let started = false;

let startBtn = document.querySelector("#start");
startBtn.addEventListener("click", function() {
    if(timer){  //yadi time chal rha hai toh
        clearInterval(timer); //values reset kar do
    }
//aur count 0 kardo
    count = 0;
    h1.textContent = `Timer ${count}`;  //text bhi timer 0 kardo
    started = true;
        timer = setInterval(() => {
            count ++;
            h1.textContent = `Timer ${count}`;
        }, 1000);
        pauseBtn.textContent = "Pause";
});

let pauseBtn = document.querySelector("#pause"); 
pauseBtn.addEventListener("click", () => {
    if(!started) return; // yadi started false hoga to kuchh nahi karega
    
    if(timer){//yadi timer chal raha hai to
        clearInterval(timer);//ccount ko rok dega
        timer = null; //timer ko rok dega
        pauseBtn.textContent = "Resume"; //pause btn remuse btn ban jayega
    }else{//nahi to, agar timer nahi chal rha(pause karne ke baad) toh resume button
        timer = setInterval(() => { //press karne se timer ko phir se start kar do
            count ++;
            h1.textContent = `Timer ${count}`;
        }, 1000);
        pauseBtn.textContent = "Pause";//btn update karke pause kar do
    }
    
});

let resetBtn = document.querySelector("#reset");
resetBtn.addEventListener("click", function(){
    if(!started) return;  

    clearInterval(timer);
        timer = null;
        count = 0;
        started = false;
        h1.textContent = `Timer ${count}`;
    pauseBtn.textContent = "Pause";
});
