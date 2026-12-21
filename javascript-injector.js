// KIRAPLUS: delete a line to drop that add-on
const files = [
  "Theme/KIRAPLUS.min.css",
  "Theme/add-ons/kiraplus-logo.min.css",
  "Theme/add-ons/media-covers.min.css",
];

let previous = document.getElementById("reactRoot");
for (const file of files) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://cdn.jsdelivr.net/gh/Kira-Games/Kira-Plus@main/" + file;
  previous.insertAdjacentElement("afterend", link);
  previous = link;
}
