function login(callback) {
    setTimeout(function () {
        callback();
        console.log("User logged in");
    }, 2000);
}

function getUserDetails(callback) {
    setTimeout(function () {
        callback();
        console.log("User details fetched");
    }, 2000);
}

function displayUserDetails(callback) {
   setTimeout(function () {
       console.log("Displaying user details");
       callback();
   }, 2000);
}   

login(function () {
    getUserDetails(function () {
        displayUserDetails(function () {});
    });
});