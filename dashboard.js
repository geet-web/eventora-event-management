const role = localStorage.getItem("userRole");

if(localStorage.getItem("isLoggedIn") !== "true" || role !== "organizer"){
    window.location.href = "login.html";
}

if(localStorage.getItem("isLoggedIn") !== "true"){
    window.location.href = "login.html";
}
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("eventForm");
    const eventList = document.getElementById("dashboardEventList");
    const totalEventsEl = document.getElementById("totalEvents");
    const totalRevenueEl = document.getElementById("totalRevenue");

    let events = JSON.parse(localStorage.getItem("dashboardEvents")) || [];

    function updateStats() {
        totalEventsEl.innerText = events.length;

        let revenue = 0;
        events.forEach(event => {
            revenue += Number(event.price);
        });

        totalRevenueEl.innerText = "$" + revenue;
    }

    function renderEvents() {
        eventList.innerHTML = "";

        events.forEach((event, index) => {
            eventList.innerHTML += `
                <div class="dashboard-event-card">
                    <h3>${event.title}</h3>
                    <p>${event.category} | ${event.location}</p>
                    <p>Price: $${event.price}</p>
                    <button onclick="deleteEvent(${index})" class="secondary-btn">Delete</button>
                </div>
            `;
        });

        updateStats();
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const newEvent = {
            title: document.getElementById("title").value,
            location: document.getElementById("location").value,
            price: document.getElementById("price").value,
            category: document.getElementById("category").value,
            description: document.getElementById("description").value
        };

        events.push(newEvent);
        localStorage.setItem("dashboardEvents", JSON.stringify(events));

        form.reset();
        renderEvents();
    });

    window.deleteEvent = function(index) {
        events.splice(index, 1);
        localStorage.setItem("dashboardEvents", JSON.stringify(events));
        renderEvents();
    };

    renderEvents();
});
// TAB SWITCHING
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        tabs.forEach(t => t.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");

    });
});
// BUDGET CALCULATOR

const totalBudgetInput = document.getElementById("totalBudget");
const breakdownContainer = document.getElementById("budgetBreakdown");
const budgetTotal = document.getElementById("budgetTotal");

const categories = [
    { name: "Venue Rental", percent: 30 },
    { name: "Catering", percent: 21 },
    { name: "AV Equipment", percent: 15 },
    { name: "Decoration", percent: 9 },
    { name: "Marketing", percent: 12 },
    { name: "Miscellaneous", percent: 13 }
];

function formatMoney(num) {
    return "$" + num.toLocaleString();
}

function renderBudget() {
    const total = parseInt(totalBudgetInput.value) || 0;

    breakdownContainer.innerHTML = "";

    categories.forEach(cat => {
        const amount = Math.round((cat.percent / 100) * total);

        const item = document.createElement("div");
        item.classList.add("budget-item");

        item.innerHTML = `
            <div class="budget-label">
                <span>${cat.name}</span>
                <span>${formatMoney(amount)} (${cat.percent}%)</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width:${cat.percent}%"></div>
            </div>
        `;

        breakdownContainer.appendChild(item);
    });

    budgetTotal.textContent = formatMoney(total);
}

if (totalBudgetInput) {
    totalBudgetInput.addEventListener("input", renderBudget);
    renderBudget();
}
const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){
    logoutBtn.addEventListener("click", function(){
        localStorage.removeItem("isLoggedIn");
        window.location.href = "login.html";
    });
}