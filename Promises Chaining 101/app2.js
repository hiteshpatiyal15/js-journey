const promise = new Promise((resolve, reject) => {
    resolve(10);
})

promise.then((no) => {
    console.log(no * 10);
})