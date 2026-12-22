console.log("1");
setTimeout(()=>{
    console.log("5")
},0)
Promise.resolve().then(()=>{
    console.log("3");
    setTimeout(()=>{
        console.log("6")
    },3000)
})
queueMicrotask(()=>{
        console.log("4")
    })
    console.log("2")









    // event loop :- callstack 
    //                 queue 

    //                 queueMicrotask (higher priority )
    //                 :- console.log
    
    //                 Promise.then
    //                 Promise.resolve

    //                 queueMicrotask (low )
    //                 setTimeout
    //                 setInterval