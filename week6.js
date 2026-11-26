const currencySelect = document.getElementById("currency-select");
const rateBtn = document.getElementById("rate-btn");
const rateResult = document.getElementById("rate-result");

rateBtn.addEventListener("click", getExchangeRate);

async function getExchangeRate() {
    const selectedCurrency = currencySelect.value.toLowerCase();

    rateResult.style.color = "inherit";
    rateResult.textContent = "Loading exchange rate...";

    const url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/" + selectedCurrency + ".json";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to retrieve exchange rate");
        }

        const data = await response.json();

        console.log(data);

        const tryRate = data[selectedCurrency].try;
        rateResult.style.color = "green";
        rateResult.textContent = "1 " + selectedCurrency + " = " + tryRate.toFixed(2) + " TRY (Date: " + data.date + ")";

    } catch (error) {
        rateResult.style.color = "red";
        rateResult.textContent = "Error: Unable to load exchange rate.";
        console.log(error.rateResult);
    }
}

        const orderJSON = '{"orderId": 405, "name": "Deniz", "isPaid": true, "items": ["Laptop", "Mouse", "Keyboard"]}';
        
        const order = JSON.parse(orderJSON);
        console.log(order.items[1]);

        if (order.isPaid === true) {
        console.log("order is ready for shipping");
        } else {
        console.log("waiting for payment");
        }

const postIdInput = document.getElementById("post-id");
const loadBtn = document.getElementById("load-btn");
const postTitle = document.getElementById("post-title");
const postBody = document.getElementById("post-body");

loadBtn.addEventListener("click", loadPost);
async function loadPost() {
    const postId = postIdInput.value;
    postBody.textContent = "Loading...";
    postBody.textContent = "";
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/post/" + postId);
        if (!response.ok) {
            throw new Error("Post Not Found")
        }

    const data = await response.json();
    postTitle.textContent = data.title;
    } catch(error) {
        postTitle.textContent = "Error: Post could not be loaded.";
        console.log("Error:", error.postTitle);
    }
}