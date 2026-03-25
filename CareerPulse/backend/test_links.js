const fs = require('fs');
const html = fs.readFileSync('d:\\aaa\\CareerPulse\\backend\\thehindu.html', 'utf-8');
const links = html.match(/href="https:\/\/www\.thehindu\.com\/news\/([^"]+)"/g) || [];
links.slice(0, 10).forEach(l => console.log(l));
if (links.length === 0) {
    console.log("No news links found inside index hrefs!");
    console.log("Checking another substring like /article...");
    const alt = html.match(/href="([^"]+\/[a-z-]+\/article[0-9]+\.ece)"/g) || [];
    alt.slice(0, 5).forEach(a => console.log(a));
}
