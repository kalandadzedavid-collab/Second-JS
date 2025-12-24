// შედარების ოპერატორები

// > მეტობა
// < ნაკლებობა
// == შედარება
// !== არ არის ტოლი
// >= მეტია ან ტოლი
// <= ნაკლებია ან ტოლი

// ლოგიკური ოპერატორები

// || ან ოპერატორი (or)
// && და ოპერატორი (and)

// პირობითი ოპერატორი

if (5 > 3) {
  console.log(true);
} else if (10 < 20) {
  console.log("10 < 20");
}

if (5 < 3 || 5 < 10) {
  console.log(true);
} else if (10 > 20) {
  console.log("10 < 20");
} else if (20 == 12) {
  console.log("20 == 12");
} else {
  console.log("*****");
}

let age = 32;

if (age < 20) {
  console.log("ბარში არ გიშვებთ");
} else if (age >= 20 && age <= 23) {
  console.log("მობრძანდი ბარში, მაგრამ სასმელს ვერ შეიძენ");
} else if (age > 23 && age <= 28) {
  console.log("მობრძანდი და სასმელიც დალიე, მაგრამ ჩილიმს ვერ მოწევ");
} else {
  console.log("მობრძანდი და რაც გინდა ის გიქნია ძმაო");
}

let spentMoney = 1000;

if (spentMoney < 100) {
  console.log((spentMoney / 100) * 40 + " ლარი ქეშბექი");
} else if (spentMoney >= 100 && spentMoney < 200) {
  console.log((spentMoney / 100) * 30 + " ლარი ქეშბექი");
} else if (spentMoney >= 200 && spentMoney <= 500) {
  console.log((spentMoney / 100) * 20 + " ლარი ქეშბექი");
} else {
  console.log((spentMoney / 100) * 10 + " ლარი ქეშბექი");
}

let time = 24;

if (time >= 0 && time <= 12) {
  console.log("დილამშვიდობის");
} else if (time > 12 && time <= 16) {
  console.log("შუადღემშვიდობის");
} else if (time > 16 && time <= 19) {
  console.log("საღამომშვიდობის");
} else {
  console.log("ღამემშვიდობის");
}

let n = 6;
let m = 6;
let a = 4;

let stonesLength = Math.ceil(n / a);
let stonesWidth = Math.ceil(m / a);

let result = stonesLength * stonesWidth;

console.log(result);

// დამრგვალება

// Math.round () ამრგვალებს უახლოეს მთელ რიცხვამდე
console.log(Math.round(5 / 3));

// Math.floor() ამრგვალებს ნაკლებობით
console.log(Math.floor(5 / 3));

// Math.ceil () არმგვალებს მეტობით
console.log(Math.ceil(10 / 3));

let age1 = 52;
let today = 2025;

console.log(today - age1);


let number = -2;

if(number < 0) {
    console.log("უარყოფითია")
}else if(number > 0){
    console.log("დადებითია")
}else{
    console.log("ნული")
}

let number1 = 28;

if(number1 % 2 == 0){
console.log("ლუწი")
}else{
    console.log("კენტი")
}

let score = 90;

if(score < 51){
    console.log("F")
}else if(score >= 51 && score <= 70){
    console.log("E")
}else if(score >= 71 && score <= 80){
    console.log("C")
}else if(score >= 81 && score <= 90){
    console.log("B")
}else if(score >= 91 && score <= 100){
    console.log("A")
}

let watermelon = 10;

if(watermelon % 2 == 0){
console.log("კი")
}else{
    console.log("არა")
}


let input = prompt("ჩაწერე შენი ასაკი");

if(input < 18){
    alert("წადი სახლში")
}else{
    alert("შესვლა ფასიანია")
}

let heading = document.querySelector("h1")

console.log(heading);