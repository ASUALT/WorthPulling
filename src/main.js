import mainPage from "./pages/main.html?raw";
import charactersPage from "./pages/characters.html?raw";
import artifactsPage from "./pages/artifacts.html?raw";
import weaponsPage from "./pages/weapons.html?raw";
import analysisPage from "./pages/analysis.html?raw";
import settingsPage from "./pages/settings.html?raw";

// Page loading
const main = document.querySelector(".main_page_content");

const views = {
    mainpage: mainPage,
    characters: charactersPage,
    artifacts: artifactsPage,
    weapons: weaponsPage,
    analysis: analysisPage,
    settings: settingsPage
}

main.innerHTML = mainPage;

document.querySelector(".navigation_block")
    .addEventListener("click", (event) => {
        const button = event.target.closest("button[data-view]");
        if (!button || !views[button.dataset.view]) return;

        console.log("Loaded " + views[button.dataset.view]);
        main.innerHTML = views[button.dataset.view];
    } )
    
// Active buttons
document.querySelectorAll(".nav_button[data-view]")
    .forEach((item) => {item.addEventListener("click", () => {
        document.querySelector(".is_focused")?.classList.remove("is_focused");
        item.classList.add("is_focused");
    })})