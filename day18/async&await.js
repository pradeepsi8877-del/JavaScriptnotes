    async function getPosts(){
        console.log("fetching data..");
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const posts = await response.json();
        console.log(posts)
    }

    async function getUsers(){
        console.log("fetching users...");
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const users = await response.json();
        console.log(users);
    }


    // by using promise we fetch the data 
    // function getUsersss(){
    //     fetch("https://jsonplaceholder.typicode.com/users")
    //     .then((response)=>response.json()).then(users =>{
    //         console.log(users);
    //     }).catch(err =>{
    //         console.log("error fetching user",err);
    //     })
    // }

    async function runAll(){
        await getPosts();
        await getUsers();
    }
    
    runAll();

    
























// // 1. Fetch Posts using Async/Await
// async function getPosts() {
//     try {
//         console.log("Fetching posts...");

//         const response = await fetch("https://jsonplaceholder.typicode.com/posts");

//         const posts = await response.json();

//         console.log("Posts Data:", posts);

//         return posts;
//     } catch (err) {
//         console.log("Error fetching posts:", err);
//     }
// }


// // 2. Fetch Users using Promise (.then)
// function getUsers() {
//     console.log("Fetching users...");

//     return fetch("https://jsonplaceholder.typicode.com/users")
//         .then((response) => {
//             if (!response.ok) {
//                 throw new Error("Failed to fetch users");
//             }

//             return response.json();
//         })
//         .then((users) => {
//             console.log("Users Data:", users);
//             return users;
//         })
//         .catch((err) => {
//             console.log("Error fetching users:", err);
//         });
// }


// // 3. Execute functions one by one
// async function runAll() {
//     console.log("Sequential execution started");

//     await getPosts();
//     await getUsers();

//     console.log("All data fetched successfully!");
// }


// // 4. Execute both APIs simultaneously
// async function runParallel() {
//     try {
//         console.log("Parallel execution started");

//         const [postsResponse, usersResponse] = await Promise.all([
//             fetch("https://jsonplaceholder.typicode.com/posts"),
//             fetch("https://jsonplaceholder.typicode.com/users")
//         ]);

//         if (!postsResponse.ok || !usersResponse.ok) {
//             throw new Error("API request failed");
//         }

//         const [posts, users] = await Promise.all([
//             postsResponse.json(),
//             usersResponse.json()
//         ]);

//         console.log("Posts:", posts);
//         console.log("Users:", users);

//         console.log("Both APIs completed successfully!");

//     } catch (err) {
//         console.log("Error:", err);
//     }
// }


// // 5. Call functions

// // Sequential execution
// runAll();

// // Parallel execution (uncomment to run)
// // runParallel();
