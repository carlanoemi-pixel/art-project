const artworkDiv = document.getElementById("artwork");
const loadBtn = document.getElementById("load-art-btn");

async function fetchRandomArtwork() {
    artworkDiv.innerHTML = "<p>Loading...</p>";

    try {
        const res = await fetch("https://api.artic.edu/api/v1/artworks?page=1&limit=100");
        const data = await res.json();
        const artworks = data.data;

        const randomIndex = Math.floor(Math.random() * artworks.length);
        const art = artworks[randomIndex];

        const imageId = art.image_id;
        const imageUrl = `htttps;//www.artic.edu/iiif/2/${imageId}/full/843,/0/default.jpg`;
       
        artworkDiv.innerHTML = `
        <h2>${art.title}</h2>
        <img src="${imageUrl}" alt="${art.title}" />
        <p><strong>Artist:</strong> ${art.artist_title || "Unknown"}</p>
        <p><strong>Date:</strong> ${art.date_display || "Unknown"}</p>
        `;
    } catch (err) {
        artworkDiv.innerHTML = "<p>Failed to load artwork. Try again.</p>";
    }
}

loadBtn.addEventListener("click", fetchRandomArtwork);

// Load one artwork on page load
fetchRandomArtwork();