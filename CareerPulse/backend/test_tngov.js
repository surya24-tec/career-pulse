const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('d:\\aaa\\CareerPulse\\backend\\tngov.html', 'utf-8');
const $ = cheerio.load(html);

console.log("--- Links with text ---");
let count = 0;
$('a').each((i, el) => {
    const text = $(el).text().trim();
    const href = $(el).attr('href');
    if (text.length > 5 && href) {
        console.log(`Link: "${text}" -> ${href}`);
        count++;
    }
});

console.log(`Total actionable links: ${count}`);
if (count === 0) {
    console.log("No text links found. File content snippet:");
    console.log(html.substring(0, 500));
}
