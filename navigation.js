const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

// This helps make sure the menu elements are available.
if (button && list) {

    // JavaScript adds this class so the CSS can hide the links.
    list.dataset.state = "closed";

    // Sets the starting accessibility state of the button.
    button.setAttribute("aria-expanded", "false");

    // Shows the menu button after JavaScript is ready.
    button.hidden = false;

    // Adds a class to the page to enable the menu styling.
    document.documentElement.classList.add("nav-enhanced");

    // This keeps the button and menu in the same state.
    function changeMenu(isOpen) {

        // Updates the button's accessible expanded state.
        button.setAttribute("aria-expanded", String (isOpen));

        // Shows or hides the navigation links.
        if (isOpen) {
            list.dataset.state = "open";
        } else {
            list.dataset.state = "closed";
        }
    }
    // Clicking the button opens or closes the menu.
    button.addEventListener("click", function() {

        // Checks if the menu is already open.
        const isOpen = button.getAttribute("aria-expanded") === "true";

        // Changes to the opposite state.
        changeMenu(!isOpen);

    });

    // // Returns keyboard focus to the button so keyboard users can continue navigating.
    document.addEventListener("keydown", function(event) {

        // Checks if Escape was pressed and the menu is open.
        if (event.key === "Escape" &&
            button.getAttribute("aria-expanded") === "true") {

            // Closes the menu.
            changeMenu(false);

            // Moves keyboard focus back to the button.
            button.focus();

        }

    });

    // Closes the menu after a visitor clicks a navigation link, easy for mobile users.
    list.addEventListener("click", function(event) {

        if (event.target.closest("a")) {
            changeMenu(false);
        }

    });

}