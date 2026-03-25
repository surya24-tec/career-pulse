package com.smartcareer.portal.service;

import com.smartcareer.portal.model.GovJob;
import com.smartcareer.portal.model.ItJob;
import com.smartcareer.portal.model.News;
import com.smartcareer.portal.repository.GovJobRepository;
import com.smartcareer.portal.repository.ItJobRepository;
import com.smartcareer.portal.repository.NewsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private NewsRepository newsRepository;
    @Autowired private ItJobRepository itJobRepository;
    @Autowired private GovJobRepository govJobRepository;

    @Override
    public void run(String... args) {
        if (newsRepository.count() == 0) seedNews();
        if (itJobRepository.count() == 0) seedItJobs();
        if (govJobRepository.count() == 0) seedGovJobs();
    }

    private void seedNews() {
        // ── ENGLISH NEWS ──
        Object[][] english = {
            {"AI Revolution: GPT-5 Sets New Benchmarks in Reasoning", "OpenAI has announced GPT-5, its most capable model yet, demonstrating unprecedented reasoning abilities across math, science, and coding tasks. The model shows significant improvements in accuracy and reduced hallucinations.", "Technology", "TechCrunch", "https://techcrunch.com/ai-gpt5", "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"},
            {"India's Tech Sector Projects 15% Growth in 2026", "NASSCOM reports that India's technology industry is expected to grow 15% year-on-year, driven by AI adoption, cloud migration, and digital transformation initiatives across enterprises worldwide.", "Technology", "LiveMint", "https://livemint.com/tech-growth-2026", "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"},
            {"Quantum Computing: 1000-Qubit Processor Achieved", "IBM has unveiled its latest quantum processor featuring over 1000 qubits, bringing quantum advantage closer to practical applications in drug discovery, cryptography, and climate modeling.", "Technology", "Reuters", "https://reuters.com/quantum-1000", "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800"},
            {"Stock Markets Rally as RBI Holds Interest Rates Steady", "Indian stock markets surged following the Reserve Bank of India's decision to maintain current interest rates, boosting investor confidence and driving the Sensex above 85,000 for the first time.", "Business", "LiveMint", "https://livemint.com/rbi-rates", "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800"},
            {"Startup Funding Rebounds: $5B Raised in Q1 2026", "The Indian startup ecosystem has seen a strong recovery with over $5 billion raised in Q1 2026, with AI, fintech, and healthtech sectors leading the funding surge.", "Business", "TechCrunch", "https://techcrunch.com/startup-funding-q1", "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800"},
            {"EV Sales Double in India, Tata Motors Leads", "EV sales in India have doubled compared to last year, with Tata Motors, Mahindra, and BYD capturing significant market share in the rapidly growing electric vehicle segment.", "Business", "Reuters", "https://reuters.com/ev-sales-india", "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800"},
            {"India's Parliament Passes Digital Data Protection Bill", "After years of deliberation, Parliament has approved the comprehensive Digital Data Protection Bill 2026, establishing a framework for data privacy, consent management, and penalties for violations.", "Politics", "Reuters", "https://reuters.com/india-data-bill", "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800"},
            {"PM Modi Meets US President at G20 Climate Summit", "Prime Minister Modi and the US President held bilateral talks at the G20 Climate Summit, agreeing on a $10B green energy partnership and joint research initiatives on clean technology.", "Politics", "LiveMint", "https://livemint.com/g20-modi", "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800"},
            {"IPL 2026: CSK Wins Record 7th Title", "Chennai Super Kings have clinched their record 7th IPL title in a thrilling final, with the team's young bowling attack delivering a stunning last-over victory at Ahmedabad's Narendra Modi Stadium.", "Sports", "Reuters", "https://reuters.com/ipl-2026-csk", "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800"},
            {"India Qualifies for 2026 FIFA World Cup", "In a historic achievement, the Indian football team has qualified for the FIFA World Cup for the first time, defeating Saudi Arabia 2-1 in the final qualifying round in Doha.", "Sports", "TechCrunch", "https://techcrunch.com/india-fifa", "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800"},
            {"Bollywood's Pan-India Push: 5 Films Cross 500 Crore", "The first quarter of 2026 sees five Bollywood films crossing the 500 crore mark, driven by multilingual releases and innovative marketing strategies targeting tier-2 cities.", "Entertainment", "LiveMint", "https://livemint.com/bollywood-500cr", "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800"},
            {"Oscars 2026: Indian Film Nominated in 3 Categories", "An Indian film has made history with nominations in three Oscar categories including Best International Feature, marking the strongest Indian presence at the Academy Awards in decades.", "Entertainment", "Reuters", "https://reuters.com/oscars-india", "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800"},
            {"New Education Policy: Coding Mandatory from Grade 3", "The Ministry of Education announced that coding and computational thinking will be mandatory subjects starting from Grade 3 in all CBSE schools from the academic year 2026-27.", "Education", "LiveMint", "https://livemint.com/edu-coding", "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800"},
            {"IIT Placements 2026: Average Package Crosses 30 LPA", "IIT placement season concluded with record-breaking offers, average package crossing 30 LPA across top IITs. AI/ML and quant trading roles dominated the highest offers.", "Education", "TechCrunch", "https://techcrunch.com/iit-placements", "https://images.unsplash.com/photo-1523050854058-8df90110c476?w=800"},
        };

        for (Object[] d : english) {
            News n = new News();
            n.setTitle((String) d[0]); n.setDescription((String) d[1]);
            n.setCategory((String) d[2]); n.setSource((String) d[3]);
            n.setNewsUrl((String) d[4]); n.setImageUrl((String) d[5]);
            n.setLanguage("english");
            n.setPublishedDate(LocalDateTime.now().minusHours((long)(Math.random() * 48)));
            newsRepository.save(n);
        }

        // ── TAMIL NEWS ──
        Object[][] tamil = {
            {"செயற்கை நுண்ணறிவு: GPT-5 புதிய சாதனை", "OpenAI நிறுவனம் GPT-5 என்ற புதிய AI மாடலை அறிமுகப்படுத்தியுள்ளது. இது கணிதம், அறிவியல் மற்றும் குறியீட்டுப் பணிகளில் முன்னோடியில்லாத திறன்களை வெளிப்படுத்துகிறது.", "Technology", "Thanthi TV", "https://thanthitv.com/ai-gpt5", "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"},
            {"இந்தியாவின் தொழில்நுட்பத் துறை 15% வளர்ச்சி", "NASSCOM அறிக்கையின்படி, AI பயன்பாடு மற்றும் கிளவுட் இடம்பெயர்வால் இந்தியாவின் தொழில்நுட்பத் தொழில் ஆண்டுக்கு 15% வளர்ச்சியடையும் என எதிர்பார்க்கப்படுகிறது.", "Technology", "Dinamalar", "https://dinamalar.com/tech-growth", "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"},
            {"பங்குச் சந்தை உயர்வு: RBI வட்டி விகிதத்தை நிலையாக வைத்தது", "ரிசர்வ் வங்கி வட்டி விகிதங்களை மாற்றாமல் அப்படியே வைத்திருப்பதால் இந்திய பங்குச் சந்தைகள் பெரும் எழுச்சி கண்டன. சென்செக்ஸ் முதல் முறையாக 85,000ஐ தாண்டியது.", "Business", "Puthiya Thalaimurai", "https://puthiyathalaimurai.com/market-rally", "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800"},
            {"ஸ்டார்ட்அப் நிதி மீண்டும் உயர்வு", "2026 முதல் காலாண்டில் 5 பில்லியன் டாலர் திரட்டப்பட்டுள்ளது. AI, ஃபின்டெக் மற்றும் ஹெல்த்டெக் துறைகள் முன்னணியில் உள்ளன.", "Business", "BBC Tamil", "https://bbc.com/tamil/business", "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800"},
            {"டிஜிட்டல் தரவு பாதுகாப்பு மசோதா நிறைவேற்றம்", "பல ஆண்டுகால விவாதத்திற்குப் பிறகு, நாடாளுமன்றம் விரிவான டிஜிட்டல் தரவு பாதுகாப்பு மசோதா 2026ஐ நிறைவேற்றியுள்ளது.", "Politics", "Thanthi TV", "https://thanthitv.com/data-bill", "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800"},
            {"பிரதமர் மோடி G20 உச்சிமாநாட்டில் பேச்சுவார்த்தை", "G20 காலநிலை உச்சிமாநாட்டில் பிரதமர் மோடி மற்றும் அமெரிக்க அதிபர் இருதரப்பு பேச்சுவார்த்தை நடத்தினர்.", "Politics", "Dinamalar", "https://dinamalar.com/g20-modi", "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800"},
            {"IPL 2026: CSK சாதனை 7வது பட்டம்", "அகமதாபாத்தில் நடந்த இறுதிப் போட்டியில் சென்னை சூப்பர் கிங்ஸ் சாதனையான 7வது IPL பட்டத்தை வென்றது.", "Sports", "Puthiya Thalaimurai", "https://puthiyathalaimurai.com/ipl-csk", "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800"},
            {"2026 FIFA உலகக் கோப்பை: இந்தியா தகுதி", "வரலாற்றுச் சாதனையில், இந்திய கால்பந்து அணி FIFA உலகக் கோப்பைக்கு முதல் முறையாக தகுதி பெற்றது.", "Sports", "BBC Tamil", "https://bbc.com/tamil/sport-fifa", "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800"},
            {"பாலிவுட் 5 படங்கள் 500 கோடி கடந்தன", "2026ன் முதல் காலாண்டில் ஐந்து பாலிவுட் படங்கள் 500 கோடி மார்க்கை தாண்டின.", "Entertainment", "Thanthi TV", "https://thanthitv.com/bollywood-500cr", "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800"},
            {"ஆஸ்கர் 2026: இந்தியப் படம் 3 பிரிவுகளில் பரிந்துரை", "ஒரு இந்தியப் படம் சிறந்த சர்வதேச திரைப்படம் உட்பட மூன்று ஆஸ்கர் பிரிவுகளில் பரிந்துரையை பெற்றது.", "Entertainment", "Dinamalar", "https://dinamalar.com/oscars-india", "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800"},
            {"புதிய கல்விக் கொள்கை: 3ம் வகுப்பிலிருந்து கோடிங்", "2026-27 கல்வியாண்டு முதல் அனைத்து CBSE பள்ளிகளிலும் 3ம் வகுப்பிலிருந்து கோடிங் கட்டாயமாகும் என கல்வி அமைச்சகம் அறிவித்துள்ளது.", "Education", "BBC Tamil", "https://bbc.com/tamil/education", "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800"},
            {"IIT நிர்ணய 2026: சராசரி சம்பளம் 30 LPA", "IIT வேலைவாய்ப்பு சீசன் சாதனை சம்பளத்துடன் முடிவடைந்தது. AI/ML மற்றும் குவாண்ட் டிரேடிங் பணிகள் அதிக சம்பளம் பெற்றன.", "Education", "Puthiya Thalaimurai", "https://puthiyathalaimurai.com/iit", "https://images.unsplash.com/photo-1523050854058-8df90110c476?w=800"},
        };

        for (Object[] d : tamil) {
            News n = new News();
            n.setTitle((String) d[0]); n.setDescription((String) d[1]);
            n.setCategory((String) d[2]); n.setSource((String) d[3]);
            n.setNewsUrl((String) d[4]); n.setImageUrl((String) d[5]);
            n.setLanguage("tamil");
            n.setPublishedDate(LocalDateTime.now().minusHours((long)(Math.random() * 48)));
            newsRepository.save(n);
        }
        System.out.println("Seeded " + (english.length + tamil.length) + " news articles (English + Tamil).");
    }

    private void seedItJobs() {
        Object[][] jobs = {
            {"TCS", "Java Developer", "Chennai", "1-3 years", "Full-time", "https://tcs.com/careers"},
            {"Infosys", "Software Engineer", "Bangalore", "0-1 years", "Full-time", "https://infosys.com/careers"},
            {"Wipro", "Backend Developer", "Hyderabad", "3-5 years", "Full-time", "https://wipro.com/careers"},
            {"HCL", "Full Stack Developer", "Chennai", "1-3 years", "Full-time", "https://hcl.com/careers"},
            {"Cognizant", "Frontend Developer", "Bangalore", "0-1 years", "Full-time", "https://cognizant.com/careers"},
            {"Accenture", "Java Developer", "Hyderabad", "3-5 years", "Full-time", "https://accenture.com/careers"},
            {"Google", "Software Engineer", "Bangalore", "5+ years", "Full-time", "https://careers.google.com"},
            {"Microsoft", "Backend Developer", "Hyderabad", "5+ years", "Full-time", "https://careers.microsoft.com"},
            {"Amazon", "Full Stack Developer", "Chennai", "3-5 years", "Full-time", "https://amazon.jobs"},
            {"Zoho", "Frontend Developer", "Chennai", "0-1 years", "Full-time", "https://zoho.com/careers"},
            {"Flipkart", "Java Developer", "Bangalore", "1-3 years", "Full-time", "https://flipkart.com/careers"},
            {"Freshworks", "Software Engineer", "Chennai", "1-3 years", "Full-time", "https://freshworks.com/careers"},
            {"Razorpay", "Backend Developer", "Bangalore", "3-5 years", "Full-time", "https://razorpay.com/careers"},
            {"Swiggy", "Full Stack Developer", "Bangalore", "1-3 years", "Full-time", "https://swiggy.com/careers"},
            {"Ola", "Frontend Developer", "Bangalore", "0-1 years", "Full-time", "https://ola.com/careers"},
            {"PayTM", "Java Developer", "Remote", "1-3 years", "Full-time", "https://paytm.com/careers"},
            {"PhonePe", "Software Engineer", "Bangalore", "3-5 years", "Full-time", "https://phonepe.com/careers"},
            {"Atlassian", "Backend Developer", "Remote", "5+ years", "Full-time", "https://atlassian.com/careers"},
            {"Capgemini", "Full Stack Developer", "Hyderabad", "1-3 years", "Full-time", "https://capgemini.com/careers"},
            {"Tech Mahindra", "Frontend Developer", "Chennai", "0-1 years", "Full-time", "https://techmahindra.com/careers"},
        };

        for (Object[] d : jobs) {
            ItJob j = new ItJob();
            j.setCompanyName((String)d[0]); j.setJobTitle((String)d[1]);
            j.setLocation((String)d[2]); j.setExperienceRequired((String)d[3]);
            j.setEmploymentType((String)d[4]); j.setApplyLink((String)d[5]);
            j.setPostedDate(LocalDateTime.now().minusHours((long)(Math.random() * 72)));
            itJobRepository.save(j);
        }
        System.out.println("Seeded " + jobs.length + " IT jobs.");
    }

    private void seedGovJobs() {
        Object[][] jobs = {
            {"UPSC Civil Services 2026", "Union Public Service Commission", "Degree", "All India", "2026-04-15", "https://upsc.gov.in"},
            {"SSC CGL 2026", "Staff Selection Commission", "Degree", "All India", "2026-05-01", "https://ssc.nic.in"},
            {"IBPS PO 2026", "Institute of Banking Personnel Selection", "Degree", "All India", "2026-04-20", "https://ibps.in"},
            {"Railway Group D", "Railway Recruitment Board", "10th", "All India", "2026-03-31", "https://rrbcdg.gov.in"},
            {"Indian Army Agniveer", "Indian Army", "12th", "All India", "2026-04-10", "https://joinindianarmy.nic.in"},
            {"SBI Clerk 2026", "State Bank of India", "Degree", "All India", "2026-05-15", "https://sbi.co.in/careers"},
            {"DRDO Scientist", "Defence Research and Development Organisation", "Engineering", "All India", "2026-04-25", "https://drdo.gov.in"},
            {"NTA UGC NET June 2026", "National Testing Agency", "Degree", "All India", "2026-03-25", "https://ugcnet.nta.nic.in"},
            {"TNPSC Group 1 2026", "Tamil Nadu Public Service Commission", "Degree", "Tamil Nadu", "2026-05-10", "https://tnpsc.gov.in"},
            {"TNPSC Group 2 2026", "Tamil Nadu Public Service Commission", "Degree", "Tamil Nadu", "2026-06-01", "https://tnpsc.gov.in"},
            {"KPSC FDA 2026", "Karnataka Public Service Commission", "Degree", "Karnataka", "2026-04-30", "https://kpsc.kar.nic.in"},
            {"TSPSC Group 1 2026", "Telangana State Public Service Commission", "Degree", "Telangana", "2026-05-20", "https://tspsc.gov.in"},
            {"TN SI Recruitment", "Tamil Nadu Uniformed Services Recruitment Board", "12th", "Tamil Nadu", "2026-04-15", "https://tnusrb.tn.gov.in"},
            {"TN TRB PG Teacher", "Teachers Recruitment Board Tamil Nadu", "Engineering", "Tamil Nadu", "2026-05-25", "https://trb.tn.gov.in"},
            {"Indian Navy SSR", "Indian Navy", "12th", "All India", "2026-04-05", "https://joinindiannavy.gov.in"},
            {"AIIMS Nursing Officer", "All India Institute of Medical Sciences", "Diploma", "All India", "2026-03-28", "https://aiims.edu"},
        };

        for (Object[] d : jobs) {
            GovJob j = new GovJob();
            j.setJobTitle((String)d[0]); j.setOrganization((String)d[1]);
            j.setQualification((String)d[2]); j.setLocation((String)d[3]);
            j.setLastDate((String)d[4]); j.setApplyLink((String)d[5]);
            j.setPostedDate(LocalDateTime.now().minusHours((long)(Math.random() * 72)));
            govJobRepository.save(j);
        }
        System.out.println("Seeded " + jobs.length + " government jobs.");
    }
}
