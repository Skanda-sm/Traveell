// Centralized Tour Data Engine for Info Modal
const toursProceduralEngine = {
    // Keywords mapping to generate realistic content dynamically
    keywords: {
        beach: {
            desc: "Immerse yourself in crystal clear waters, soft sandy beaches, and vibrant coastal culture. Perfect for relaxation and deep ocean adventures.",
            activities: ["Snorkeling & Scuba Diving", "Sunset Beach Walks", "Water Sports & Jet Skiing", "Seafood Tasting"],
            nearby: ["Coastal Islands", "Hidden Coves", "Local Beach Markets"],
            itinerary: [
                { day: "Day 1", title: "Arrival & Coastal Check-in", desc: "Arrive at the coastal paradise. Check-in and enjoy a relaxing evening at the private beach." },
                { day: "Day 2", title: "Island Hopping Adventure", desc: "Board a private boat to explore hidden islands, secret lagoons, and vibrant coral reefs." },
                { day: "Day 3", title: "Water Sports & Leisure", desc: "Choose between jet-skiing, parasailing, or simply relaxing under the palms with a cocktail." },
                { day: "Day 4", title: "Farewell Sunset", desc: "Enjoy a final gourmet seafood breakfast before heading to the airport for your flight home." }
            ]
        },
        mountain: {
            desc: "Breathtaking altitudes and spectacular snow-capped horizons await. Ideal for thrill-seekers, trekkers, and nature lovers.",
            activities: ["High-Altitude Trekking", "Paragliding", "Bonfire Nights", "Wildlife Photography"],
            nearby: ["Alpine Valleys", "Glacier Lakes", "Remote Mountain Villages"],
            itinerary: [
                { day: "Day 1", title: "Mountain Peak Arrival", desc: "Scenic drive into the clouds. Check-in to your cozy resort with panoramic peak views." },
                { day: "Day 2", title: "Glacier Trekking & Lakes", desc: "Guided trek to a pristine glacier lake. Professional gear and packed lunch included." },
                { day: "Day 3", title: "Adventure Sports Hub", desc: "Take to the skies with tandem paragliding or explore local mountain markets for crafts." },
                { day: "Day 4", title: "Sunrise Valley Views", desc: "Catch the sunrise over the Himalayas/Alps. Final local breakfast before the descent." }
            ]
        },
        city: {
            desc: "Experience the pulse of an iconic metropolis. Dive into incredible architecture, bustling streets, and elite shopping hubs.",
            activities: ["Guided Heritage Walks", "Luxury Shopping", "Fine Dining & Cafes", "Museum Tours"],
            nearby: ["Downtown Historic Center", "Skyscrapers & Observatories", "Renowned Art Galleries"],
            itinerary: [
                { day: "Day 1", title: "Metropolis Arrival", desc: "Check-in to your luxury downtown hotel. Evening walk through the vibrant city square." },
                { day: "Day 2", title: "Iconic Landmarks & Culture", desc: "Visit world-famous museums and historic buildings with a certified history guide." },
                { day: "Day 3", title: "Shopping & Fine Dining", desc: "Explore elite high-street shopping districts followed by a multi-course local dinner." },
                { day: "Day 4", title: "Final Urban Exploration", desc: "Leisure morning at a local cafe. Last-minute souvenir shopping before departure." }
            ]
        },
        culture: {
            desc: "Step back in time to explore rich heritage, brilliant palaces, and sacred spiritual landmarks. A deeply enriching journey.",
            activities: ["Temple & Palace Tours", "Traditional Shows", "Artisan Workshops", "Historical Walk"],
            nearby: ["Ancient Ruins", "Spiritual Ashrams", "Royal Forts"],
            itinerary: [
                { day: "Day 1", title: "Heritage Heartland Arrival", desc: "Traditional welcome at your heritage hotel. Orientation of the sacred/historic site." },
                { day: "Day 2", title: "Palace & Temple Trail", desc: "Detailed exploration of local forts, temples, and historic ruins with an expert." },
                { day: "Day 3", title: "Artisan & Folk Culture", desc: "Attend a live cultural performance and visit local handicraft workshops for authentic art." },
                { day: "Day 4", title: "Spiritual Reflection", desc: "Peaceful morning session/visit before traveling back with a soul full of memories." }
            ]
        },
        nature: {
            desc: "Disconnect from the noise and embrace lush greenery, diverse flora, and raw earthly beauty. A profoundly peaceful escape.",
            activities: ["Forest Safaris", "Bird Watching", "Eco-Nature Camp", "River Rafting"],
            nearby: ["Botanical Gardens", "Waterfall Treks", "National Parks"],
            itinerary: [
                { day: "Day 1", title: "Nature Retreat Check-in", desc: "Arrive at your eco-friendly resort. Evening bird watching session from the deck." },
                { day: "Day 2", title: "Wildlife Safari & Trails", desc: "Early morning safari into the heart of the national park to spot rare flora and fauna." },
                { day: "Day 3", title: "River & Waterfall Trek", desc: "Trek to a hidden waterfall for a natural swim followed by afternoon river rafting." },
                { day: "Day 4", title: "Eco-Lodge Farewell", desc: "Final nature walk through the botanical gardens before heading back to the city." }
            ]
        },
        europe: {
            desc: "A fairytale journey across historical European landscapes combining iconic art, romantic cityscapes, and perfect culinary experiences.",
            activities: ["Wine Tasting", "Historic Boat Cruises", "Cathedral & Castle Tours", "Gourmet Dining"],
            nearby: ["Old Town Squares", "Cobblestone Pathways", "Local Vineyards"],
            itinerary: [
                { day: "Day 1", title: "Old World Charm Arrival", desc: "Arrive in the heart of Europe. Check-in to your boutique hotel in the historic district." },
                { day: "Day 2", title: "Art, History & Castles", desc: "Skip-the-line tours of world-famous cathedrals and medieval castle complexes." },
                { day: "Day 3", title: "River Cruise & Vineyards", desc: "Sailing down the local river at sunset followed by a private vineyard wine tasting." },
                { day: "Day 4", title: "Continental Breakfast", desc: "Leisurely morning at a quaint street-side cafe before your final transfer out." }
            ]
        },
        default: {
            desc: "Embark on an unforgettable vacation designed completely around an incredible global destination. Rest easy and make memories.",
            activities: ["Sightseeing Tours", "Local Leisure Time", "Photography Sessions", "Cultural Immersions"],
            nearby: ["Popular Tourist Attractions", "Local Markets", "Historic Points of Interest"],
            itinerary: [
                { day: "Day 1", title: "Destination Arrival", desc: "Check-in to your resort and settle in. Evening of leisure or a short orientation walk." },
                { day: "Day 2", title: "Best of the Region", desc: "Full day sightseeing of the top-rated local attractions with a local expert guide." },
                { day: "Day 3", title: "Day of Choice", desc: "Full day to relax or choose from various optional excursions and local activities." },
                { day: "Day 4", title: "Memory Collection", desc: "Final photo session at sunset before departing with incredible journey stories." }
            ]
        }
    },

    getMatch(title) {
        const t = title.toLowerCase();
        if (t.includes('bali') || t.includes('goa') || t.includes('maldives') || t.includes('phuket') || t.includes('lakshadweep') || t.includes('santorini') || t.includes('andaman')) return this.keywords.beach;
        if (t.includes('manali') || t.includes('leh') || t.includes('spiti') || t.includes('kashmir') || t.includes('interlaken') || t.includes('banff') || t.includes('ooty')) return this.keywords.mountain;
        if (t.includes('paris') || t.includes('dubai') || t.includes('singapore') || t.includes('new york') || t.includes('san francisco') || t.includes('mumbai') || t.includes('barcelona') || t.includes('london')) return this.keywords.city;
        if (t.includes('mysore') || t.includes('jaipur') || t.includes('rajasthan') || t.includes('char dham') || t.includes('angkor wat') || t.includes('jyotirling')) return this.keywords.culture;
        if (t.includes('kerala') || t.includes('coorg') || t.includes('ha long') || t.includes('palawan') || t.includes('niagara') || t.includes('grand canyon')) return this.keywords.nature;
        if (t.includes('europe') || t.includes('venice') || t.includes('amsterdam') || t.includes('hallstatt')) return this.keywords.europe;
        
        return this.keywords.default;
    },

    getDetails(title) {
        const data = this.getMatch(title);
        return {
            description: data.desc,
            activities: data.activities,
            nearby: data.nearby,
            itinerary: data.itinerary
        };
    }
};
