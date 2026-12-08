const promise = new Promise((resolve, reject) => {
    if (false) {
        resolve("Operation successful") // resolve("Opeerstion successful") // if the operation is successful
    }else {
        reject("Operation failed") // reject("Opeerstion failed") // if the operation is failed
    }
    
})

promise.then((message) => {
  console.log(message)  
}).catch((error) => {
    console.log(error)
}).finally(() => {
    console.log("Application Closed");
    
})