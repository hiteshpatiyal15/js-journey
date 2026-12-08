function login() {
    const promise = new Promise((resolve, reject) =>{
        setTimeout(()=> {
            resolve("User is able to login into the application")
        },3000)
})
return promise;
}

function userdetails() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({username: "Hitesh", empId:1221})
        }, 1500)
    })
    return promise;
}

function logout() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("User is logout successfully!")
        }, 1000)
    })
    return promise;
}

login().then((message) => {
    console.log(message);
    return userdetails();
})
    .then((data) => {
        console.log(data.username);
        console.log(data.empId);
        return logout();
    })
    .then((message) => {
    console.log(message);
})