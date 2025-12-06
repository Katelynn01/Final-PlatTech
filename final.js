// Data
const name = "Katelyn Sanggalang";
const section = "BSIT 4101";
const favoriteQuote = "The future depends on what you do today.";

// Display function
function displayInfo() {
    const info = `
        Name: ${name}
        Section: ${section}
        Favorite Quote: "${favoriteQuote}"
    `;

    console.log(info); 
    document.getElementById("output").innerText = info; 
}


displayInfo();
