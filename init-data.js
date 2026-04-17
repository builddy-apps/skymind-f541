import fs from 'fs';
import Database from 'better-sqlite3';

// Ensure data directory exists
fs.mkdirSync('data', { recursive: true });

// Initialize database connection
const db = new Database('./data/app.db');

// Enable WAL mode
db.pragma('journal_mode = WAL');

// Create tables (same as main app to ensure they exist)
db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        created_at TEXT DEFAULT (datetime('now'))
    );
`);

// Check if data already exists
const contactCount = db.prepare('SELECT COUNT(*) as count FROM contacts').get();
if (contactCount.count > 0) {
    console.log('Data already seeded, skipping...');
    process.exit(0);
}

// Seed data with realistic contacts and messages
const seedData = () => {
    const insertAll = db.transaction(() => {
        // Insert contacts
        const insertContact = db.prepare(`
            INSERT INTO contacts (name, email, message, created_at)
            VALUES (?, ?, ?, ?)
        `);

        const contacts = [
            {
                name: 'Sarah Chen',
                email: 'sarah.chen@techventures.io',
                message: 'Hi, I\'m interested in learning more about your AI platform for our startup. We\'re building a healthcare application and would love to explore potential integrations with SkyMind.',
                daysAgo: 28
            },
            {
                name: 'Marcus Johnson',
                email: 'm.johnson@innovatelabs.com',
                message: 'Your natural language processing capabilities look impressive. We need a solution for analyzing customer feedback across multiple channels. Can we schedule a demo for our product team?',
                daysAgo: 25
            },
            {
                name: 'Elena Rodriguez',
                email: 'elena.r@globalretailcorp.com',
                message: 'We\'re a retail company looking to implement AI-driven personalization for our e-commerce platform. Your features page mentions predictive analytics - how customizable is this for specific industry verticals?',
                daysAgo: 22
            },
            {
                name: 'James O\'Brien',
                email: 'james.obrien@consultingfirm.co',
                message: 'I\'m a technology consultant working with several Fortune 500 clients. SkyMind\'s enterprise tier looks promising for large-scale deployments. What kind of SLA and dedicated support do you offer?',
                daysAgo: 19
            },
            {
                name: 'Priya Patel',
                email: 'priya.patel@edtechstartup.org',
                message: 'We\'re developing an educational platform and need AI-powered content generation and student assessment tools. Does SkyMind offer specialized models for the education sector?',
                daysAgo: 17
            },
            {
                name: 'David Kim',
                email: 'd.kim@financetechnologies.net',
                message: 'Your platform\'s data processing capabilities caught our attention. We handle sensitive financial data and need to ensure compliance with SOC 2 and GDPR. Can you provide documentation on your security certifications?',
                daysAgo: 14
            },
            {
                name: 'Amara Okonkwo',
                email: 'amara.o@creativeagencynyc.com',
                message: 'As a creative agency, we\'re always looking for tools to enhance our workflow. The AI assistant feature sounds intriguing for content creation and ideation. Would love to see it in action!',
                daysAgo: 11
            },
            {
                name: 'Lucas Andersson',
                email: 'lucas.andersson@nordicai.se',
                message: 'Hej! I\'m the CTO of a Swedish AI research company. We\'re interested in exploring partnership opportunities and potential API integrations with your platform. Are you open to collaborative projects?',
                daysAgo: 9
            },
            {
                name: 'Sofia Romano',
                email: 's.romano@luxurybrands.it',
                message: 'Our luxury fashion brand wants to implement AI for trend forecasting and customer experience personalization. We appreciate the futuristic aesthetic of your brand. Can we discuss custom solutions?',
                daysAgo: 7
            },
            {
                name: 'Ryan Mitchell',
                email: 'ryan.m@developercommunity.io',
                message: 'I run a developer community with over 50,000 members. We\'d love to feature SkyMind in our upcoming AI tools showcase. Would your team be interested in providing a technical walkthrough or webinar?',
                daysAgo: 5
            },
            {
                name: 'Mei-Lin Wu',
                email: 'meilin.wu@biomedresearch.edu',
                message: 'Our biomedical research lab is investigating AI applications for drug discovery and protein structure prediction. Your platform\'s computational capabilities seem well-suited for our needs. Looking forward to exploring possibilities.',
                daysAgo: 4
            },
            {
                name: 'Alex Thompson',
                email: 'alex.t@smartcitysolutions.gov',
                message: 'We\'re a municipal government initiative exploring AI for smart city infrastructure optimization. Interested in your real-time analytics and processing capabilities for large-scale IoT data.',
                daysAgo: 3
            },
            {
                name: 'Isabella Costa',
                email: 'isabella.c@traveltechbrasil.com.br',
                message: 'Olá! Our travel technology company needs AI for dynamic pricing, demand forecasting, and personalized travel recommendations. Your Pro tier pricing seems very reasonable for the features offered.',
                daysAgo: 2
            },
            {
                name: 'Nathan Brooks',
                email: 'nbrooks@freelancedev.io',
                message: 'I\'m a freelance developer considering integrating SkyMind into client projects. Do you offer partner programs or reseller options? Also interested in the technical documentation for API access.',
                daysAgo: 1
            },
            {
                name: 'Zara Ahmed',
                email: 'zara.ahmed@mediaproductions.ae',
                message: 'Our media production company in Dubai is looking for AI tools to assist with video editing, transcription, and content moderation. Your platform looks cutting-edge. Can we arrange a call with your solutions team?',
                daysAgo: 0
            }
        ];

        for (const contact of contacts) {
            const createdAt = new Date(Date.now() - contact.daysAgo * 86400000).toISOString();
            insertContact.run(contact.name, contact.email, contact.message, createdAt);
        }

        // Insert newsletter subscribers
        const insertSubscriber = db.prepare(`
            INSERT INTO newsletter_subscribers (email, created_at)
            VALUES (?, ?)
        `);

        const subscribers = [
            { email: 'sarah.chen@techventures.io', daysAgo: 28 },
            { email: 'm.johnson@innovatelabs.com', daysAgo: 26 },
            { email: 'elena.r@globalretailcorp.com', daysAgo: 23 },
            { email: 'james.obrien@consultingfirm.co', daysAgo: 20 },
            { email: 'priya.patel@edtechstartup.org', daysAgo: 18 },
            { email: 'd.kim@financetechnologies.net', daysAgo: 15 },
            { email: 'amara.o@creativeagencynyc.com', daysAgo: 12 },
            { email: 'lucas.andersson@nordicai.se', daysAgo: 10 },
            { email: 's.romano@luxurybrands.it', daysAgo: 8 },
            { email: 'ryan.m@developercommunity.io', daysAgo: 6 },
            { email: 'meilin.wu@biomedresearch.edu', daysAgo: 4 },
            { email: 'alex.t@smartcitysolutions.gov', daysAgo: 3 },
            { email: 'newsletter@techblog.com', daysAgo: 3 },
            { email: 'isabella.c@traveltechbrasil.com.br', daysAgo: 2 },
            { email: 'updates@ainewsletter.weekly', daysAgo: 2 },
            { email: 'nbrooks@freelancedev.io', daysAgo: 1 },
            { email: 'zara.ahmed@mediaproductions.ae', daysAgo: 0 },
            { email: 'subscribe@martinschmidt.de', daysAgo: 0 },
            { email: 'hello@creativecollective.design', daysAgo: 0 }
        ];

        for (const subscriber of subscribers) {
            const createdAt = new Date(Date.now() - subscriber.daysAgo * 86400000).toISOString();
            insertSubscriber.run(subscriber.email, createdAt);
        }
    });

    insertAll();

    // Get final counts
    const finalContacts = db.prepare('SELECT COUNT(*) as count FROM contacts').get();
    const finalSubscribers = db.prepare('SELECT COUNT(*) as count FROM newsletter_subscribers').get();

    console.log(`✨ SkyMind database seeded successfully!`);
    console.log(`   Seeded: ${finalContacts.count} contacts, ${finalSubscribers.count} newsletter subscribers`);
    console.log('');
    console.log('The app now has realistic contact form submissions and newsletter signups from the past 30 days.');
};

seedData();

db.close();