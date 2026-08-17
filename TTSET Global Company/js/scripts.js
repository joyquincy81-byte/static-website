"use strict";
/* mobile navigation*/
const menuButton = document.querySelector(".menu-toggle"); 
const navigation = document.querySelector(".site-nav");

if( menuButton && navigation ) {
    menuButton.addEventListener("click", () => {
        const menuIsOpen = navigation.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(menuIsOpen));
    
        menuButton.setAttribute(
            "aria-label", 
            menuIsOpen ? "Close navigation menu" : "Open navigation menu");
    });
navigation.querySelectorAll("a").forEach((link)) => {
    link.addEventListener("click", () => 
        navigation.classList.remove("is-open")
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-lable" , "open navigation menu");
});
});
}

/*========================================================
2. AUTOMATIC COPYRIGHT YEAR
==========================================================*/

//Find the span in the footer that displays the year
const yearElement = document.querySelector("#current-year")

if(yearElement){
    // new Date().getfullYear() returns the current four digits the year
    yearElement.textContent = String( new Date ().getFullYear()); 
}

/*=====================================================
3. CONTACT FORM VALIDATION
this demostration validates locally; it does not send email.
=======================================================*/
const contactform = document.querySelector("# contact-form");

if(contactform) {
    // store references to the fields so they can be reused easily.
    const fields = {
        name: document.querySelector("#full-name"),
        email: document.querySelector("#email"),
        service: document.querySelector("service")
        message: document.querySelector("#message")

    };
const statusMessage = document.querySelector("#form-status");

//Display an error beside a field and applies  a red border
function showError(field, errorElementedId, message){
    const errorElement= document.querySelector(#${errorElementedId});
    field.classList.add("input-error");
    field.setAttribute("aria-invalid" , "true");
    errorElement.textContent= message
}

//removes the previous validation message from afield
function clearError( fields , errorElementId){
    const errorElement = document.querySelector(#${})
}
);
)


