/* ============================= */
/* EVENTORA LANDING PAGE SCRIPT */
/* ============================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =============================
       HERO BUTTONS
    ============================= */

    const createBtn = document.getElementById("createEventBtn");
    const exploreBtn = document.getElementById("exploreBtn");

    if (createBtn) {
        createBtn.addEventListener("click", function () {
            alert("Redirecting to Create Event page...");
            // change this later to real page
            window.location.href = "#";
        });
    }

    if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        window.location.href = "explore.html";
    });
}

    /* =============================
       SEARCH FUNCTION
    ============================= */

    const searchBtn = document.getElementById("searchBtn");
    const searchInput = document.getElementById("searchInput");

    if (searchBtn) {
        searchBtn.addEventListener("click", function () {

            const value = searchInput.value.trim();

            if (value === "") {
                alert("Please enter something to search.");
                return;
            }

            alert("Searching for: " + value);

            // Future: filter events dynamically
        });
    }

    /* =============================
       CATEGORY CARD CLICK
    ============================= */

    const categoryCards = document.querySelectorAll(".category-card");

    categoryCards.forEach(card => {
        card.addEventListener("click", function () {

            const category = this.getAttribute("data-category");

            alert("Opening " + category + " events...");

            // Future: filter event section
        });
    });

    /* =============================
       VIEW DETAILS BUTTON
    ============================= */

    const detailButtons = document.querySelectorAll(".details-btn");

    detailButtons.forEach(button => {
        button.addEventListener("click", function () {

            const eventTitle =
                this.closest(".event-content")
                    .querySelector("h3").innerText;

            alert("Opening details for: " + eventTitle);

            // Future: open event detail page
        });
    });

    /* =============================
       OPTIONAL: FADE-IN ANIMATION
    ============================= */

    const animatedElements = document.querySelectorAll(
        ".category-card, .event-card"
    );

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.2 });

    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease";
        observer.observe(el);
    });

});