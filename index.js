const hourEl = document.getElementById("hours");
const minuteEl = document.getElementById("minutes");
const secondEl = document.getElementById("seconds");
const ampmEl = document.getElementById("ampm");

function up_clock(){
    let h = new Date().getHours(); //Date is built in class in js & here we create obj (ctor)
    let m = new Date().getMinutes(); 
    let s = new Date().getSeconds();
    let ampm = "AM"

    if(h > 12){
        h = h - 12;
        ampm = "PM";
    }

    hourEl.innerText = h;
    minuteEl.innerText = m;
    secondEl.innerText = s;
    ampmEl.innerText = ampm;
    setTimeout(()=>{
      up_clock(); 
    //setTimeout(fn, delay_in_milliseconds) - it will create an infinite loop and
    // after the delay call the function again and again
    //it will give smooth flow of time changing as without it 
    // without this fn we need to refresh the website each time
    }, 1000)

}

up_clock()
