
const menu = {
  "Workers": ["Tasks", "workers" , "Teams", "Reports", "Communications"],
  "Service": ["Service Catalogue", "Current Service Jobs", "Reports"],
  "Production": ["Production Chain Catalogue", "Current Production Jobs", "Machine Board", "Workers/Teams Board", "Reports"],
  "Inventory": ["Items Catalogue", "Stocks", "Suppliers", "Buy", "Sell", "Reports"],
  "Machines and Tools": ["Machines", "Tools"],
  "Maintenance": ["Planned", "Breakdowns", "History"],
  "Distribution": ["Dispatch", "Deliveries"]
};
const $ = id => document.getElementById(id);

function fill(el, names, onPick) {
  el.replaceChildren(...names.map(name => {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => {
      el.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      onPick(name);
    };
    return b;
  }));
}
function showTabs(section) {
  fill($("tabs"), menu[section], tab => $("title").textContent = section + ": " + tab);
  $("tabs").firstChild.click();
}
fill($("menu"), Object.keys(menu), showTabs);

function showHome() {
  document.querySelectorAll("#menu button").forEach(b => b.classList.remove("on"));
  fill($("tabs"), ["Home"], () => $("title").textContent = "Home overview");
  $("tabs").firstChild.click();
}
document.querySelector(".brand").onclick = showHome;
showHome();

