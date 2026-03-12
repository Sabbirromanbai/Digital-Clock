const clock = document.getElementById('clock');
const body = document.getElementById('body');

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const weekDays = ["Sunday", "Monday","Tuesday", "Wednesday","Thursday","Friday","Saturday"];
function pad (n){
    return n < 10 ? "0" + n : n;
}

function updateTime (){
    const now = new Date();

    let hours = now.getHours();
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
        // Date
    const date = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const days = weekDays[now.getDay()];
    clock.textContent = `${days}, ${date}, ${month}, ${year} | ${pad(hours)} : ${minutes}:${seconds}, ${ampm}`;

    if (now.getHours() >= 6 && now.getHours() < 18) {
        body.classList.add("day");
        body.classList.remove("night");
    }else{
        body.classList.add("night");
        body.classList.add("day");
    }
}
setInterval(updateTime,1000);
updateTime();