// // console.log("salom");

// // const date = new Date(2015, 3, 15, 15, 25, 13)

// // console.log(date2);

// // const date = new Date()

// // console.log(date.toUTCString());
// // console.log("");

// // console.log(date.toDateString())
// // console.log(date.toLocaleDateString());

// // console.log(date.toTimeString());
// // console.log(date.toLocaleTimeString());

// // console.log(date.toISOString().split("T")[0]);

// const date = new Date()

// date.setFullYear("2010")
// date.setMonth(3)

// console.log(date.getFullYear());
// console.log(date.getMonth());
// console.log(date.getDate());
// console.log(date.getDay());
// console.log(date.getHours());
// console.log(date.getMinutes());
// console.log(date.getSeconds());
// console.log(date.getMilliseconds());

// console.log(date.getTime());
// console.log(Date.now());


// 1
const date = new Date()
// console.log(date.getFullYear());

// 2
// const monthNumber = date.getMonth() + 1
// console.log(monthNumber);

// 3
// const monthNumber = date.getDate()
// console.log(monthNumber);

// 4
// const hours = date.getHours()
// console.log(hours);

// 5
// const minute = date.getMinutes()
// console.log(minute);

// 6
// const second = date.getSeconds()
// console.log(second);

// 7
// const weekDay = date.getDay()
// console.log(weekDay);

// 8
// date.setFullYear(2025)
// date.setMonth(0 + 1)
// date.setDate(1)

// console.log(date.getDate());

// 9
// const timeStamp = date.getTime()
// console.log(timeStamp);

// 10
// const tomorrowDay = date.getDate() + 1
// console.log(tomorrowDay);

// 11
// const yesterdayDay = date.getDate() - 1
// console.log(yesterdayDay);

// 12
// date.setFullYear("2009")
// date.setDate(10 + 1)
// date.setMonth("11")

// const myInfo = {
//     name: "Temur",
//     surName: "Nurmurodov",
//     birthday: {
//         year: date.getFullYear(),
//         month: date.getMonth(),
//         days: date.getDate()
//     },
//     hobby: "watch p**no (of course joke😁)",
//     work: "Coding",
//     study: "Najot Ta'lim" 
// }
// console.log(myInfo);

// 13
// console.log(date.toLocaleDateString());

// 14
// function checkYear(year) {
//     if (year !==  2024) {
//         return "yil 2024-yilga to'gri kelmaydi"
//     }
//     return "yil 2024 yilga turi keladi"
// }

// console.log(checkYear(2022));

// 15
// const presentMilliSeconds = date.getMilliseconds()
// console.log(presentMilliSeconds);



const p = document.querySelector(".hour")
const day = document.querySelector(".days")
console.log(day);

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
]

setInterval(() => {
    const date2 = new Date()
    const hours = date2.getHours().toString().padStart(2, "0")
    const minute = date2.getMinutes().toString().padStart(2, "0")
    const seconds = date2.getSeconds().toString().padStart(2, "0")
    const dayMonth = date2.getMonth()
    const dayDay = date2.getDate()
    const dayYear = date2.getFullYear()

    day.textContent = `${months[dayMonth]} ${dayDay}, ${dayYear}`

    p.textContent = `${hours}:${minute}:${seconds}`
}, 1000)