let currentLanguage = "en";

function changeLanguage() {
    currentLanguage = currentLanguage === "en" ? "fa" : "en";

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
        currentLanguage === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-fa]").forEach(element => {
        element.textContent = element.getAttribute("data-" + currentLanguage);
    });
}