const API1_URL = "https://dummyjson.com/posts";
const API2_URL = "https://dummyjson.com/products";
const API3_URL = "https://dummyjson.com/todos";

// ==========================================
// PART 2: Promise Functions with SetTimeout
// ==========================================

// Function 1: Fetches Posts after 1000ms
function PromiseAPI1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            fetch(API1_URL)
                .then(response => response.json())
                .then(data => {
                    // Render Data to UI
                    const tbody = document.querySelector("#postsTable tbody");
                    // Limiting to 5 items for cleaner UI display
                    data.posts.slice(0, 5).forEach(post => {
                        const row = `<tr>
                                    <td>${post.id}</td>
                                    <td>${post.title}</td>
                                    <td>${post.body.substring(0, 60)}...</td>
                                </tr>`;
                        tbody.innerHTML += row;
                    });
                    document.getElementById("postsContainer").style.display = "block";

                    // Resolve the promise with true once UI is rendered
                    resolve(true);
                })
                .catch(err => {
                    console.error("Error fetching API 1:", err);
                    resolve(false); // resolve false if it fails
                });
        }, 1000); // 1000ms delay
    });
}

// Function 2: Fetches Products after 2000ms
function PromiseAPI2() {
    return new Promise((resolve) => {
        setTimeout(() => {
            fetch(API2_URL)
                .then(response => response.json())
                .then(data => {
                    // Render Data to UI
                    const tbody = document.querySelector("#productsTable tbody");
                    data.products.slice(0, 5).forEach(product => {
                        const row = `<tr>
                                    <td>${product.id}</td>
                                    <td>${product.title}</td>
                                    <td>${product.category}</td>
                                    <td>${product.price}</td>
                                </tr>`;
                        tbody.innerHTML += row;
                    });
                    document.getElementById("productsContainer").style.display = "block";

                    // Resolve the promise with true once UI is rendered
                    resolve(true);
                })
                .catch(err => {
                    console.error("Error fetching API 2:", err);
                    resolve(false);
                });
        }, 2000); // 2000ms delay
    });
}

// Function 3: Fetches Todos after 3000ms
function PromiseAPI3() {
    return new Promise((resolve) => {
        setTimeout(() => {
            fetch(API3_URL)
                .then(response => response.json())
                .then(data => {
                    // Render Data to UI
                    const tbody = document.querySelector("#todosTable tbody");
                    data.todos.slice(0, 5).forEach(todo => {
                        const row = `<tr>
                                    <td>${todo.id}</td>
                                    <td>${todo.todo}</td>
                                    <td>${todo.completed ? "✅ Yes" : "❌ No"}</td>
                                </tr>`;
                        tbody.innerHTML += row;
                    });
                    document.getElementById("todosContainer").style.display = "block";

                    // Resolve the promise with true once UI is rendered
                    resolve(true);
                })
                .catch(err => {
                    console.error("Error fetching API 3:", err);
                    resolve(false);
                });
        }, 3000); // 3000ms delay
    });
}

// =======================================================
// PART 3 & 4: Promise Chaining with Conditionals (.then)
// =======================================================
function startPromiseChain() {
    const btn = document.getElementById("fetchBtn");
    const status = document.getElementById("statusMessage");

    // Disable button during execution to prevent multiple triggers
    btn.disabled = true;
    status.innerText = "Starting sequential API fetch...";

    // Trigger PromiseAPI1
    PromiseAPI1()
        .then((result1) => {
            // Part 3: Use an if condition before returning the next promise
            if (result1 === true) {
                status.innerText = "API 1 Loaded. Waiting for API 2...";
                return PromiseAPI2();
            } else {
                throw new Error("PromiseAPI1 failed to resolve successfully.");
            }
        })
        .then((result2) => {
            // Part 3: Use an if condition before returning the next promise
            if (result2 === true) {
                status.innerText = "API 2 Loaded. Waiting for API 3...";
                return PromiseAPI3();
            } else {
                throw new Error("PromiseAPI2 failed to resolve successfully.");
            }
        })
        .then((result3) => {
            if (result3 === true) {
                status.innerText = "All APIs successfully loaded sequentially! 🎉";
            }
        })
        .catch((error) => {
            status.style.color = "red";
            status.innerText = `An error occurred in the execution chain: ${error.message}`;
        });
}