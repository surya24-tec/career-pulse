import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;

public class TestScrape {
    public static void main(String[] args) throws Exception {
        testHinduRSS();
        testPolimer();
    }

    static void testHinduRSS() throws Exception {
        System.out.println("--- Testing The Hindu RSS ---");
        String url = "https://www.thehindu.com/feeder/default.rss";
        Document doc = Jsoup.connect(url).userAgent("Mozilla/5.0").get();
        Elements items = doc.select("item");
        System.out.println("Found " + items.size() + " items in RSS.");
        for (int i = 0; i < Math.min(items.size(), 3); i++) {
            Element item = items.get(i);
            System.out.println("Title: " + item.select("title").text());
            System.out.println("Link: " + item.select("link").text());
        }
    }

    static void testPolimer() throws Exception {
        System.out.println("--- Testing Polimer News ---");
        String url = "https://polimernews.com";
        Document doc = Jsoup.connect(url).userAgent("Mozilla/5.0").get();
        Elements articles = doc.select("a.gh-card-title-link");
        System.out.println("Found " + articles.size() + " items using a.gh-card-title-link");
        if (articles.isEmpty()) {
            System.out.println("Polimer empty. Testing fallback general a tags titles:");
            Elements general = doc.select("a");
            int count = 0;
            for (Element a : general) {
                if (a.text().length() > 20 && a.absUrl("href").contains("/view/")) {
                    System.out.println("Found match: " + a.text() + " -> " + a.absUrl("href"));
                    count++;
                }
            }
            System.out.println("General matches found: " + count);
        }
    }
}
