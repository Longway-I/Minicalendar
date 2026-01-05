const date = document.querySelector("date");
const day = document.querySelector("day");
const month = document.querySelector("month");
const year = document.querySelector("year");

let today = new Date();

const weekDays = ["Sunday", "Monday", "Thuesday", "Wednesday", "Thrusday", "Friday", "Saturday"];
const allmonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

date.innerHTML = (today.getDate() < 10 ? "0" : "") + today.getDate();
day.innerHTML = weekDays[today.getDay()];
month.innerHTML = allmonths[today.getMonth()];
year.innerHTML = today.getFullYear();



