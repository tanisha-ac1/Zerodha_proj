const stocks = [
    { symbol: "INFY", price: 1470, change: 1.2 },
    { symbol: "TCS", price: 3205, change: -0.8 },
    { symbol: "RELIANCE", price: 2600, change: 0.4 },
    { symbol: "HDFC", price: 2370, change: -0.2 },
    { symbol: "ICICI", price: 905, change: 2.1 }
];

let watchlist = [];
let currentAlertStock = null;

const stockList = document.getElementById("stockList");
const watchList = document.getElementById("watchList");
const searchInput = document.getElementById("search");
const modal = document.getElementById("alertModal");
const closeModal = document.querySelector(".close");
const alertStockName = document.getElementById("alertStock");
const alertValueInput = document.getElementById("alertValue");
const setAlertBtn = document.getElementById("setAlert");

// Display stocks
function displayStocks(data) {
    stockList.innerHTML = "";
    data.forEach(stock => {
        const card = document.createElement("div");
        card.className = "stock-card";
        const upDown = stock.change >= 0 ? "up" : "down";
        const arrow = stock.change >= 0 ? "↑" : "↓";

        card.innerHTML = `
            <h3>${stock.symbol}</h3>
            <p class="stock-price">${stock.price} ₹</p>
            <p class="${upDown}">${arrow} ${Math.abs(stock.change)}%</p>
            <button class="add-watchlist">⭐ Watchlist</button>
            <button class="set-alert">⏰ Alert</button>
        `;

        // Watchlist button
        card.querySelector(".add-watchlist").addEventListener("click", () => {
            if (!watchlist.includes(stock)) {
                watchlist.push(stock);
                displayWatchlist();
            }
        });

        // Alert button
        card.querySelector(".set-alert").addEventListener("click", () => {
            currentAlertStock = stock;
            alertStockName.textContent = `Stock: ${stock.symbol}`;
            modal.style.display = "block";
        });

        stockList.appendChild(card);
    });
}

// Display watchlist
function displayWatchlist() {
    watchList.innerHTML = "";
    watchlist.forEach(stock => {
        const card = document.createElement("div");
        card.className = "stock-card";
        const upDown = stock.change >= 0 ? "up" : "down";
        const arrow = stock.change >= 0 ? "↑" : "↓";

        card.innerHTML = `
            <h3>${stock.symbol}</h3>
            <p class="stock-price">${stock.price} ₹</p>
            <p class="${upDown}">${arrow} ${Math.abs(stock.change)}%</p>
            <button class="remove-watchlist">Remove</button>
        `;

        card.querySelector(".remove-watchlist").addEventListener("click", () => {
            watchlist = watchlist.filter(s => s !== stock);
            displayWatchlist();
        });

        watchList.appendChild(card);
    });
}

// Search functionality
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toUpperCase();
    const filtered = stocks.filter(stock => stock.symbol.includes(query));
    displayStocks(filtered);
});

// Modal
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

setAlertBtn.addEventListener("click", () => {
    const alertPrice = Number(alertValueInput.value);
    if (alertPrice && currentAlertStock) {
        alert(`${currentAlertStock.symbol} alert set at ₹${alertPrice}`);
        modal.style.display = "none";
        alertValueInput.value = "";
        currentAlertStock = null;
    }
});

// Initial display
displayStocks(stocks);
displayWatchlist();
