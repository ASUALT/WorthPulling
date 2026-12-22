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

// specific page loading
let cur_active_btn = null;
let prev_active_btn = null;
document.querySelector(".navigation_block")
    .addEventListener("click", (event) => {
        const button = event.target.closest("button[data-view]");
        if (!button || !views[button.dataset.view]) return;

        prev_active_btn = cur_active_btn;
        cur_active_btn = button;
        if(cur_active_btn == prev_active_btn) return;

        main.innerHTML = views[button.dataset.view];
        switch(button.dataset.view){
            case "characters": load_character_card();
                break;
            case "artifacts": load_artifact_card();
                break;
            case "weapons": load_weapons_card();
                break;
        }
    } )
    
// Active buttons
document.querySelectorAll("[data-view]")
    .forEach((item) => {item.addEventListener("click", () => {
        if (item.classList.contains(".is_focused")) return;
        if (item.dataset.view == "mainpage") {
            document.querySelector(".is_focused")?.classList.remove("is_focused");
            return;
        }

        document.querySelector(".is_focused")?.classList.remove("is_focused");
        item.classList.add("is_focused");
    })})

function load_character_card(){
    const items_container = document.querySelector(".items_grid");
    const elements = ["pyro", "hydro", "anemo", "electro", "dendro", "geo", "cryo"];

    const character_card = (element) =>
    `<article class="item_card character_card focus_visible" tabindex="0" data-element="${element}">
        <button class="favorite_button focus_visible" type="button"  data-view="favorite"> 
            <span class="button_icon button_icon--favorite" aria-hidden="true"></span> 
        </button>

        <span class="item_portret character_portret item_portret--character" aria-hidden="true"></span> 
        <div class="item_info">
            <span class="item_name">Name</span>
            <span class="item_lvl">90/90</span>
            <span class="character_contelation">C0</span>

            <div class="character_talents" aria-label="Talents: 9, 9, 9">
                <span>2</span>
                <span>11</span>
                <span>9</span>
            </div>
        </div>

        <div class="character_equipment">
            <div class="equipment_slot character_equipment--weapon">
                <span class="icon icon--sword" aria-hidden="true"></span>
            </div>
            <div class="equipment_slot"> <span class="icon icon--flower" aria-hidden="true"></span> </div>
            <div class="equipment_slot"> <span class="icon icon--feather" aria-hidden="true"></span> </div>
            <div class="equipment_slot"> <span class="icon icon--clock" aria-hidden="true"></span> </div>
            <div class="equipment_slot"> <span class="icon icon--goblet" aria-hidden="true"></span> </div>
            <div class="equipment_slot"> <span class="icon icon--crown" aria-hidden="true"></span> </div>
        </div>

        <button class="delete_button focus_visible" type="button"  data-view="delete"> 
            <span class="button_icon button_icon--delete" aria-hidden="true"></span> 
        </button>
    </article>`;

    items_container.innerHTML = Array.from({ length: 40 }, () => {
        const element = elements[Math.floor(Math.random() * elements.length)];
        return character_card(element);
    }).join("");
}

function load_artifact_card(){
    const items_container = document.querySelector(".items_grid");
    const artifact_types = ["flower", "feather", "clock", "goblet", "crown"];

    const artifact_card = (rarity, type, index) =>
    `<article class="item_card artifact_card focus_visible" tabindex="0" data-rarity="${rarity}">
        <button class="favorite_button focus_visible" type="button" data-view="favorite"> 
            <span class="button_icon button_icon--favorite" aria-hidden="true"></span> 
        </button>

        <span class="item_portret artifact_portret item_portret--${type}" aria-hidden="true"></span> 
        <div class="item_info">
            <span class="item_name">Name</span>
            <span class="item_lvl">20</span>
            <span class="artifact_main_stat">HP <span class="artifact_main_stat--value">4780</span></span>
        </div>

        <div class="artifact_substats_block">
            <div class="artifact_substat_names">
                <span>ATK%</span>
                <span>DEF%</span>
                <span>Crit Rate</span>
                <span>ATK</span>
            </div>
            <div class="artifact_substat_values">
                <span>4.2%</span>
                <span>4.2%</span>
                <span>9.3%</span>
                <span>18</span>
            </div>
        </div>

        <div class="vielder_picker">
            <input
                class="input_select_vielder"
                type="search"
                placeholder="Search character..."
                autocomplete="off"
                aria-expanded="false"
                aria-controls="artifact-character-options-${index}">
            <ul id="artifact-character-options-${index}" role="listbox" hidden></ul>
        </div>

        <button class="delete_button focus_visible" type="button"  data-view="delete"> 
            <span class="button_icon button_icon--delete" aria-hidden="true"></span> 
        </button>
    </article>`;

    items_container.innerHTML = Array.from({ length: 20 }, (_, index) => {
        const rarity = Math.floor(Math.random() * 5) + 1;
        const type = artifact_types[Math.floor(Math.random() * artifact_types.length)];
        return artifact_card(rarity, type, index);
    }).join("");
}

function load_weapons_card(){
    const items_container = document.querySelector(".items_grid");
    const weapon_types = ["sword", "claymore", "bow", "polearm", "catalyst"];

    const weapon_card = (rarity, type, index) =>
    `<article class="item_card weapon_card focus_visible" tabindex="0" data-rarity="${rarity}">
        <button class="favorite_button focus_visible" type="button" data-view="favorite"> 
            <span class="button_icon button_icon--favorite" aria-hidden="true"></span> 
        </button>

        <span class="item_portret weapon_portret item_portret--${type}" aria-hidden="true"></span> 
        <div class="item_info">
            <span class="item_name">Name</span>
            <span class="item_lvl">90/90</span>
            <span class="weapon_refinement">R<span class="refinement_rank">2</span></span>
        </div>

        <div class="weapon_stats_block">
            <div class="weapon_stat">
                <span class="base_ATK">Base ATK</span>
                <span class="base_ATK_value">674</span>
            </div>
            <div class="weapon_stat">
                <span class="secondaty_stat">Crit DMG</span>
                <span class="secondaty_stat_value">44.1%</span>
            </div>
            <div class="vielder_picker">
                <input
                    class="input_select_vielder"
                    type="search"
                    placeholder="Search character..."
                    autocomplete="off"
                    aria-expanded="false"
                    aria-controls="character-options-${index}">
                <ul id="character-options-${index}" role="listbox" hidden></ul>
            </div>
        </div>

        <button class="delete_button focus_visible" type="button"  data-view="delete"> 
            <span class="button_icon button_icon--delete" aria-hidden="true"></span> 
        </button>
    </article>`;

    items_container.innerHTML = Array.from({ length: 20 }, (_, index) => {
        const rarity = Math.floor(Math.random() * 5) + 1;
        const type = weapon_types[Math.floor(Math.random() * weapon_types.length)];
        return weapon_card(rarity, type, index);
    }).join("");
}