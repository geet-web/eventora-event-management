document.addEventListener("DOMContentLoaded", function () {

    const events = [
        { title: "Tech Innovation Summit 2026", category: "Tech", price: "$199" },
        { title: "Spring Garden Wedding Expo", category: "Wedding", price: "Free" },
        { title: "Startup Pitch Night", category: "Corporate", price: "$49" },
        { title: "Music & Arts College Fest", category: "College", price: "$25" },
        { title: "Rooftop Summer Party", category: "Private", price: "$75" },
        { title: "AI & Machine Learning Conf", category: "Tech", price: "$299" }
    ];

    const grid = document.getElementById("exploreGrid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("exploreSearch");

    function renderEvents(filteredEvents) {
        grid.innerHTML = "";

        filteredEvents.forEach(event => {
            grid.innerHTML += `
                <div class="event-card">
                    <div class="event-content">
                        <h3>${event.title}</h3>
                        <p>Category: ${event.category}</p>
                        <p>Price: ${event.price}</p>
                        <button class="details-btn">View Details</button>
                    </div>
                </div>
            `;
        });
    }

    renderEvents(events);

    // CATEGORY FILTER
    filterButtons.forEach(btn => {
        btn.addEventListener("click", function () {

            document.querySelector(".active").classList.remove("active");
            this.classList.add("active");

            const category = this.dataset.category;

            if (category === "All") {
                renderEvents(events);
            } else {
                const filtered = events.filter(e => e.category === category);
                renderEvents(filtered);
            }
        });
    });

    // SEARCH FILTER
    searchInput.addEventListener("keyup", function () {
        const value = this.value.toLowerCase();

        const filtered = events.filter(e =>
            e.title.toLowerCase().includes(value)
        );

        renderEvents(filtered);
    });

});