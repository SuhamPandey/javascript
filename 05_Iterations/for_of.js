// for of

// ["", "", ""]
// [{}, {},{}]

const arr = [1, 2, 3, 4, 5];

for (const num of arr) {
  // console.log(num);
}

const greetings = "Hello Words!";
for (const greet of greetings) {
  // console.log(`Each character is ${greet}`);
}
const greetingss = "Hello Words!";
for (const greett of greetingss) {
  if (greett == " ") {
    break;
  }
  //console.log(`Each character is ${greett}`);
}

// Maps

const map = new Map();
map.set("IN", "INDIA");
map.set("USA", "United States of America");
map.set("FR", "France");
map.set("IN", "INDIA");

//console.log(map);

for (const [key, value] of map) {
  console.log(key, ":-", value);
}

//this does not work upto next 7 lines
// const myObject = {
//     game1: 'NFS',
//     game2: 'Spiderman'
// }
// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);
// }
