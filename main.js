// function greet() {
//     console.log(`hello`)
// }

// HOW SET TIME OUT OPERATES

setTimeout(greet, 2000)
// logs 'hello' to the console after 2 seconds

function greet(name) {
    console.log(`hello ${name}`)
}
setTimeout(greet, 2000, 'Ronnie')
// Logs 'Hello Ronnie' to the console

function greet() {
    console.log(`Hello`)
}

const timeoutId = setTimeout(greet, 2000, 'Ronnie')
clearTimeout(timeoutId)
// Nothing is logged to the console

//HOW SET INTERVAL OPERATES

// setInterval(function, duration, param1, param2)

function greet () {
    console.log(`Hello`)
}

// setInterval(greet, 2000)
// // logs `Hello` every 2 seconds

const intervalId = setInterval(greet, 2000, 'Ronnie')
clearInterval(intervalId)

// RECURSIVE SET TIMEOUT VS SET INTERVAL


setTimeout(function run() {
    console.log('Hello')
    setTimeout(run, 100)
}, 100)


setInterval(function run() {
    console.log('Hello')
}, 100)

// CALLBACKS OVERVIEW

function greet(name) {
    console.log(`Hello ${name}`)
}

function greetRonnie(greetFn) {
    const name = 'Ronnie'
    greetFn(name)
}

greetRonnie(greet)

// //  High order functions

function higherOrderFunction(callback) {
    const name = 'Ronnie'
    callback(name)
}

higherOrderFunction(greet)

// Practical examples of Synchronous call backs

let numbers = [1,2,3,4,7,5,6]
numbers.sort((a, b) => a - b)
numbers.map(n => n*2)
numbers.filter(n => n % 2 === 0)

// Practical examples of Asynchronous call backs

function greet(name) {
    console.log(`Hello ${name}`)
}

setTimeout(greet, 2000, 'Ronnie')

// Example 2 Event listners
function callback() {
    document.getElementById("demo").innerHTML = "Hello World"
}

document.getElementById("btn").addEventListener("click", callback)

// Example 3 data fetching

$.get("url", function(data) {
    $(".result").html(data);
    alert("Load was performed.");
})

// Example of a problem overly nested callback pattern

fetchCurrentUser(`api/user`, function(result) {
    fetchFollowersByUserId(`api/followers/${result.userId}`, function(result) {
        fetchFollwerInterests(`api/interests/${result.followerId}`, function(result) {
            fetchInterstTags(`api/tags/${result.interestId}`, function(result) {
                fetchTagDescription(`api/description/${result.tagId}`, function(result) {
                    // Finally display the data
                })
            })
        })
    })
})

// How to create a Promise

const promise = new Promise()

// How to fufill or reject promise
const promise = new Promise((resolve, reject) => {
    reject()
})

// Using a setTimeout with Promise
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        // food truck found.
        // Change status from 'pending' to 'fulfilled'
        resolve()
    }, 5000)
})

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        // food truck not found.
        // Change status from 'pending' to 'rejected'
        reject()
    }, 5000)
})

// How to execute callback functions

const onFulfillment = () => {
    // resolve was called
    console.log('Set up the table to eat tacos')
}

const onRejection = () => {
    // reject was called
    console.log('Start cooking pasta')
}

// Resolve scenario
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        // food truck found.
        // Change status from 'pending' to 'fulfilled'
        resolve('Bringing tacos')
    }, 5000)
})

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        // food truck not found.
        // Change status from 'pending' to 'rejected'
        reject('Not bringing tacos, Food truck not there')
    }, 5000)
})

promise.then(onFulfillment)
promise.catch(onRejection)

// what if you want to send out data when resolving or rejecting data

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        // food truck found.
        // Change status from 'pending' to 'fulfilled'
        resolve('Bringing tacos')
    }, 5000)
})

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        // food truck not found.
        // Change status from 'pending' to 'rejected'
        reject('Not bringing tacos, Food truck not there')
    }, 5000)
})

const onFulfillment = (result) => {
    // resolve was called
    console.log(result)
    console.log('Set up the table to eat tacos')
}

const onRejection = (error) => {
    // reject was called
    console.log(error)
    console.log('Start cooking pasta')
}

promise.then(onFulfillment)
promise.catch(onRejection)

// Promises part II using then() functions
// originial

// const promise = new Promise((resolve, reject) => {
//     resolve() or reject()
// })

// promise.then(onFulfillment)
// promise.catch(onRejection)

// // using soley then()
// const promise = new Promise((resolve, reject) => {
//     resolve() or reject()
// })

// promise.then(onFulfillment, onRejection)

// // chaining promises
// const promise = new Promise((resolve, reject) => {
//     resolve() or reject()
// })

promise.then(onFulfillment).catch(onRejection)

// Resolution of callback hell using chaining promises

const promise = fetchCurrentUser(`api/user`)
promise
    .then(result => fetchFollowersByUserId(`api/followers/${result.userId}`))
    .then(result => fetchFollowerInterests(`api/interests/${result.followerId}`))
    .then(result => fetchInterestTags(`api/tags/${result.interestId}`))
    .then(result => fetchTagDescription(`api/followers/${result.tagId}`))
    .then(result => console.log('Display the data', result))

// Promise Static methods 
// Promise.all
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise((resolve, reject) => {
    setTimeout(resolve, 100, 'foo');
});

Promise.all([promise1, promise2, promise3]).then((values) => {
    console.log(values);
});
//expected output: Array [3, 42, "foo"]

//Promise.allSettled()
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise((resolve, reject) => {
    setTimeout(resolve, 100, 'foo');
});

Promise.allSettled([promise1, promise2, promise3]).then((values) => {
    console.log(values);
});
//expected output: Array [3, 42, "foo"]

// Promise.race()
const promise1 = new Promise((resolve, reject) => {
    setTimeout(resolve, 500, 'one')
});

const promise2 = new Promise((resolve, reject) => {
    setTimeout(resolve, 100, 'two')
});

Promise.race([promise1, promise2]).then((value) => {
    console.log(value);
    //Both resolve, but promise2 is faster
});
// expected output: "two"

// Async breakdown
// normal function and result
function greet() {return "Hello"}
greet()
// browser console result
'Hello'

// Async keyword
async function greet() {return "Hello"}
greet()
// browser console result
// Promise {<fulfilled>: "Hello"}

// adding resolve
// Async keyword
async function greet() {
return Promise.resolve("Hello")
}
greet()
// browser console result
// Promise {<fulfilled>: "Hello"}

// consuming the string value
greet()
    .then((value) => console.log(value))

// browser console
'Hello'

// Async await example
async function greet(params) {
    let promise = new Promise((resolve, reject) => {
        setTimeout( () => resolve("Hello", 1000))
    });

    let result = await promise; // wait until the promise resolves (*)

    console.log(result); // "Hello"
}

greet()

// chaining promises vs async await
// Chain promise
const promise = fetchCurrentUser(`api/user`)
promise
    .then(result => fetchFollowersByUserId(`api/followers/${result.userId}`))
    .then(result => fetchFollowerInterests(`api/interests/${result.followerId}`))
    .then(result => fetchInterestTags(`api/tags/${result.interestId}`))
    .then(result => fetchTagDescription(`api/followers/${result.tagId}`))
    .then(result => console.log('Display the data', result))

// Async- await
async function fetchData() {
    const user = await fetchCurrentUser(`api/user`)
    const followers = await fetchFollowersByUserId(`api/followers/${result.userId}`)
    const interests = await fetchFollwerInterests(`api/interests/${result.followerId}`)
    const tags = await fetchInterestTags(`api/tags/${result.interestId}`)
    const description = await fetchTagDescription(`api/description/${result.tagId}`)
    console.log('Display the data', result)
}

// Async await with try catch blocks
// Async- await
async function fetchData() {
    try {
        const user = await fetchCurrentUser(`api/user`)
        const followers = await fetchFollowersByUserId(`api/followers/${result.userId}`)
        const interests = await fetchFollwerInterests(`api/interests/${result.followerId}`)
        const tags = await fetchInterestTags(`api/tags/${result.interestId}`)
        const description = await fetchTagDescription(`api/description/${result.tagId}`)
        console.log('Display the data', result)
    } catch(e) {
        console.log('Error', e)
    }
}

// Sequential vs. concurrent vs. parallel
// two siimple functions

function resolveHello() {
    return new Promise(resolve => {
        setTimeout(function () {
            resolve('Hello')
        }, 2000)
    })
}

function resolveWorld() {
    return new Promise(resolve => {
        setTimeout(function () {
            resolve('World')
        }, 1000)
    })
}

// sequenctial start
async function sequenctialStart() {
    const hello = await resolveHello()
    console.log(hello) // Logs after 2 seconds

    const World = await resolveWorld()
    console.log(World) // logs after 2 + 1 = 3 seconds
}
sequenctialStart()

// concurrent start

async function concurrentStart() {
    const hello = resolveHello
    const world = resolveWorld

    console.log(await hello) //logs after 2 seconds
    console.log(await world) //logs after 2 seconds
}
concurrentStart()

// parallel

function parallel() {
    Promise.all([
        (async () => console.log(await resolveHello()))(), // Logs after 2 seconds
        (async () => console.log(await resolveWorld()))(), // Logs after 2 seconds
    ])
}
parallel()

// using async await and finally with parallel
// parallel

async function parallel() {
   await Promise.all([
        (async () => console.log(await resolveHello()))(), // Logs after 2 seconds
        (async () => console.log(await resolveWorld()))(), // Logs after 2 seconds
    ])
    console.log('Finally') // logged after World Hello
}
parallel()

// How JS execute simple Synchronous code
console.log('First')

console.log('Second')

console.log('Third')

// Async setTimeout code
console.log('First')

setTimeout(() => {
    console.log('Second')
}, 2000)

console.log('Third')

// what happens when aysnc is 0 milliseconds?
console.log('First')

setTimeout(() => {
    console.log('Second')
}, 0)

console.log('Third')
// second log will still be placed third because it is only the minimum delay not guanteed and since Call Stack is not empty due to third log it has to wait in CB till empty

// Async promise code execution breakdown
console.log('First')

const promise = fetch('www/udemy.com/Ronnie')
promise.then(value => {
    console.log('Promise value is ', value)
})

console.log('Second')

// why do we have two ques?
// to help prevent chaos where the mircotask que takes priority first as the callback queue follows afterwards


// Async setTimeout + promise code
setTimeout(() => {
    console.log('First')
}, 0)

const promise = fetch('www/udemy.com/Ronnie')
promise.then(value => {
    console.log('Promise value is ', value)
})
let i = 0;
while(i < 1000000000) {
    i++
    // blocks for 3 seconds
}

console.log('Second')
