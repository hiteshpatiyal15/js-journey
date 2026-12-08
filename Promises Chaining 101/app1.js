const promise = new Promise((resolve, reject) => {
    console.log("Authentication token is generated");
    resolve({username:"Hitesh", token:4321})
})

// promise.then((data) => {
//     console.log(data.username);
//     console.log(data.token);
// })
console.log("-".repeat(30));

// promise chain

promise
.then((data) => {
    console.log(data.username);
    console.log(data.token);
    return "Fetching the user data"
})
    .then((message) => {
    console.log(message);
})