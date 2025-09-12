const artworkDiv = document.getElementById("artwork");
const loadBtn = document.getElementById("load-art-btn");

async function fetchRandomArtwork() {
    artworkDiv.innerHTML = "<p>Loading...</p>";
    try {
        const res = await fetch("https://api.artic.edu/api/v1/artworks?page=1&limit=100");
        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
        }

        const data = await res.json();
        const artworks = data.data;

        const randomIndex = Math.floor(Math.random() * artworks.length);
        const art = artworks[randomIndex];
        const imageId = art.image_id;

        let imageHtml = "";
        if (imageId) {
            const imageUrl = `https://www.artic.edu/iiif/2/${imageId}/full/843,/0/default.jpg`;
            imageHtml = `<img src="${imageUrl}" alt="${art.title}" />`;
        } else {
          imageHtml = `<p><em>No image available for this artwork.</em></p>`;
        }
       
        artworkDiv.innerHTML = `
        <h2>${art.title || "Untitled"}</h2>
        <p><strong>Artist:</strong> ${art.artist_title || "Unknown"}</p>
        <p><strong>Date:</strong> ${art.date_display || "Unknown"}</p>
        ${imageHtml}
        `;
    } catch (error) {
    console.error("Error fetching artwork:", error); 
    artworkDiv.innerHTML = "<p>Failed to load artwork. Try again.</p>";
    }
}

loadBtn.addEventListener("click", fetchRandomArtwork);

// Load once on page start
fetchRandomArtwork();