const axios = require('axios');
const cheerio = require('cheerio');

async function testHindu() {
    console.log("--- Testing The Hindu ---");
    try {
        const { data } = await axios.get('https://www.thehindu.com', { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const $ = cheerio.load(data);
        let count = 0;
        $('a').each((i, el) => {
            const title = $(el).text().trim();
            const href = $(el).attr('href');
            if (title.length > 20 && href && href.includes('/news/')) {
                console.log(`Hindu item: ${title} -> ${href}`);
                count++;
                if (count >= 3) return false;
            }
        });
        console.log(`Found ${count} Hindu items with /news/`);
    } catch (e) {
        console.error("Error The Hindu", e);
    }
}

async function testPolimer() {
    console.log("--- Testing Polimer ---");
    try {
        const { data } = await axios.get('https://polimernews.com', { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const $ = cheerio.load(data);
        let count = 0;
        $('a.gh-card-title-link').each((i, el) => {
            const title = $(el).text().trim();
            const href = $(el).attr('href');
            console.log(`Polimer item: ${title} -> ${href}`);
            count++;
            if (count >= 3) return false;
        });
        if (count === 0) {
            console.log("Fallback search for Polimer:");
            $('a').each((i, el) => {
                const title = $(el).text().trim();
                const href = $(el).attr('href');
                if (title.length > 20 && href && href.includes('/view/')) {
                    console.log(`Polimer fallback item: ${title} -> ${href}`);
                    count++;
                    if (count >= 3) return false;
                }
            });
        }
        console.log(`Found ${count} Polimer items.`);
    } catch (e) {
        console.error("Error Polimer", e);
    }
}

async function run() {
    await testHindu();
    await testPolimer();
}

run();
