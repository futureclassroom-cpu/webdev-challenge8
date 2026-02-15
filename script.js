document.addEventListener("DOMContentLoaded", function() {

    const tabs = document.querySelectorAll(".tab");
    const cards = document.querySelectorAll(".card");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {

            tabs.forEach(t => t.classList.remove("active"));
            cards.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");

            const date = tab.getAttribute("data-date");
            const targetCard = document.getElementById("card-" + date);

            if (targetCard) {
                targetCard.classList.add("active");
            }

        });
    });

});
