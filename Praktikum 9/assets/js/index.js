const gruppiereNach = (array, eigenschaft) =>
  array.reduce((ergebnis, element) => {
    if (!ergebnis[element[eigenschaft]]) {
      ergebnis[element[eigenschaft]] = [];
    }
    ergebnis[element[eigenschaft]].push(element);
    return ergebnis;
  }, {});

const selectGruppierung = document.getElementById("gruppierung");
const plaeneContainer = document.getElementById("plaene-container");

function renderPlaene(eigenschaft) {
  plaeneContainer.innerHTML = "";
  const gruppiertePlaene = gruppiereNach(plaene, eigenschaft);
  for (const gruppe in gruppiertePlaene) {
    const ueberschrift = document.createElement("h3");
    ueberschrift.textContent = gruppe;
    plaeneContainer.appendChild(ueberschrift);
    const liste = document.createElement("ul");
    for (const plan of gruppiertePlaene[gruppe]) {
      const eintrag = document.createElement("li");
      const link = document.createElement("a");
      link.href = "plan.html";
      link.textContent = plan.name;
      const infoText = document.createTextNode(` (${plan.getAnzahlKurse()} Kurse, ${plan.getAnzahlStunden()} Stunden)`);
      eintrag.appendChild(link);
      eintrag.appendChild(infoText);
      liste.appendChild(eintrag);
    }
    plaeneContainer.appendChild(liste);
  }
}

selectGruppierung.addEventListener("change", (event) => {
  renderPlaene(event.target.value);
});

renderPlaene("semester");