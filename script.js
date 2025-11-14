const hours = document.getElementById("hour");
const mintues = document.getElementById("mint");
const second = document.getElementById("sec");
const ampm = document.getElementById("ampm");

setInterval(() => {

    let time = new Date();
    let h = time.getHours();
    hours.innerHTML = (time.getHours() < 10 ? "0" : "") + time.getHours();
    mintues.innerHTML = (time.getMinutes() < 10 ? "0" : "") + time.getMinutes();
    second.innerHTML = (time.getSeconds() < 10 ? "0" : "") + time.getSeconds();
    ampm.innerHTML = h >= 12 ? "PM" : "AM";

     h = h % 12;
    h = h ? h : 12;  

    hours.innerHTML = (h < 10 ? "0" : "") + h;

}, 1000);