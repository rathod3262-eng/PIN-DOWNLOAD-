async function downloadMedia() {
    const url = document.getElementById('pinterestUrl').value;
    if (!url) {
        alert("Please paste a Pinterest URL.");
        return;
    }

    const response = await fetch(`https://api.apify.com/v2/acts/easyapi~pinterest-video-downloader/runs?token=YOUR_API_TOKEN`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
    });

    const data = await response.json();
    document.getElementById('result').innerHTML = `<a href="${data.output?.url}" target="_blank">Download Link</a>`;
}
