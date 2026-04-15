const places = [
  "beach",
  "temple",
  "country",
  "bali beach",
  "maldives beach",
  "japan temple",
  "india temple",
  "france country",
  "italy country"
];

// SHOW SUGGESTIONS
function showSuggestions() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let suggestionsBox = document.getElementById("suggestions");
  suggestionsBox.innerHTML = "";

  if (input === "") return;

  places.forEach(place => {
    if (place.includes(input)) {
      let div = document.createElement("div");
      div.innerText = place;
      div.onclick = () => {
        document.getElementById("searchInput").value = place;
        suggestionsBox.innerHTML = "";
      };
      suggestionsBox.appendChild(div);
    }
  });
}

// SEARCH FUNCTION
function search() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let results = document.getElementById("results");

  if (input.includes("beach")) {
    results.innerHTML = `
      <h2>Top Beaches</h2>
      <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e">
      <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy">
    `;
  }

  else if (input.includes("temple")) {
    results.innerHTML = `
      <h2>Famous Temples</h2>
      <img src="https://images.unsplash.com/photo-1548013146-72479768bada">
      <img src="https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea">
    `;
  }

  else if (input.includes("country")) {
    results.innerHTML = `
      <h2>Popular Countries</h2>
      <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34">
      <img src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b">
    `;
  }

  else {
    results.innerHTML = "<p>No results found</p>";
  }
}