// function displayUserInfo(name, age, address) {
//     console.log(`User info: ${name}, ${age}, ${address}`);
// }

function displayUserInfo(name, age, address) {
    return `User info: ${name}, ${age}, ${address}`;
}

// displayUserInfo("Hitesh", 30, "Thane");
const userinfo = displayUserInfo("Hitesh", 30, "Thane")
console.log(userinfo);

const empDetail = {
    name: "Hitesh",
    age: 30
}

function displayInfo(empDetail) {
    console.log(`Username: ${empDetail.name}`);
    console.log(`Age: ${empDetail.age}`);   
}

displayInfo(empDetail)

const fruits = ["apple", "orange", "pineapple", "watermelon"]
function displayFruit(fruits) {
    console.log(fruits[0]);
}
displayFruit(fruits)

function calcualteCarPrice(val1, val2, ...price) {
    return price;    
}

console.log(calcualteCarPrice(200,399,432,900))