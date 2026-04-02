
const quizData = {
    science: {
        easy: [
            { question: "What is the chemical symbol for water?", options: ["H2O", "CO2", "NaCl", "O2"], correct: 0 },
            { question: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
            { question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
            { question: "Which organ produces insulin?", options: ["Liver", "Pancreas", "Kidney", "Heart"], correct: 1 },
            { question: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Platinum"], correct: 2 },
            { question: "What is the largest planet in our solar system?", options: ["Earth", "Jupiter", "Saturn", "Neptune"], correct: 1 }
        ],
        medium: [
            { question: "What is the atomic number of carbon?", options: ["6", "8", "12", "14"], correct: 0 },
            { question: "Which scientist developed the theory of evolution?", options: ["Newton", "Einstein", "Darwin", "Galileo"], correct: 2 },
            { question: "What is the largest organ in the human body?", options: ["Brain", "Liver", "Lungs", "Skin"], correct: 3 },
            { question: "Which blood type is known as the universal donor?", options: ["A", "B", "AB", "O"], correct: 3 },
            { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], correct: 2 },
            { question: "What is the pH of pure water?", options: ["6", "7", "8", "9"], correct: 1 },
            { question: "Which gas makes up about 78% of Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correct: 2 },
            { question: "What is the smallest unit of matter?", options: ["Molecule", "Atom", "Electron", "Proton"], correct: 1 },
            { question: "Which scientist proposed the theory of relativity?", options: ["Newton", "Einstein", "Hawking", "Bohr"], correct: 1 },
            { question: "What is the chemical formula for table salt?", options: ["NaCl", "KCl", "CaCl2", "MgCl2"], correct: 0 }
        ],
        hard: [
            { question: "What is the Heisenberg Uncertainty Principle?", options: ["Energy conservation", "Position-momentum uncertainty", "Wave-particle duality", "Quantum entanglement"], correct: 1 },
            { question: "Which enzyme breaks down starch?", options: ["Pepsin", "Amylase", "Lipase", "Trypsin"], correct: 1 },
            { question: "What is the half-life of Carbon-14?", options: ["5,730 years", "1,200 years", "10,000 years", "50,000 years"], correct: 0 },
            { question: "What is the molecular formula for glucose?", options: ["C6H12O6", "C12H22O11", "C2H6O", "CH4"], correct: 0 },
            { question: "Which particle has no electric charge?", options: ["Proton", "Electron", "Neutron", "Ion"], correct: 2 },
            { question: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"], correct: 1 },
            { question: "Which law states that energy cannot be created or destroyed?", options: ["Newton's First Law", "Law of Conservation of Energy", "Boyle's Law", "Charles' Law"], correct: 1 },
            { question: "What is the name of the galaxy we live in?", options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"], correct: 1 },
            { question: "Which element is the most abundant in the universe?", options: ["Oxygen", "Carbon", "Hydrogen", "Helium"], correct: 2 },
            { question: "What is the study of heredity called?", options: ["Ecology", "Genetics", "Anatomy", "Physiology"], correct: 1 },
            { question: "Which force keeps planets in orbit around the sun?", options: ["Magnetic force", "Electric force", "Gravitational force", "Nuclear force"], correct: 2 },
            { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
            { question: "Which organ filters blood in the human body?", options: ["Liver", "Heart", "Lungs", "Kidneys"], correct: 3 },
            { question: "What is the speed of sound in air?", options: ["343 m/s", "300 m/s", "400 m/s", "500 m/s"], correct: 0 },
            { question: "Which scientist discovered penicillin?", options: ["Louis Pasteur", "Alexander Fleming", "Marie Curie", "Charles Darwin"], correct: 1 }
        ]
    },
    history: {
        easy: [
            { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"], correct: 1 },
            { question: "In which year did World War II end?", options: ["1944", "1945", "1946", "1947"], correct: 1 },
            { question: "Which ancient wonder was located in Egypt?", options: ["Hanging Gardens", "Colossus of Rhodes", "Great Pyramid", "Lighthouse"], correct: 2 },
            { question: "Who was the first man on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"], correct: 1 },
            { question: "Who painted the Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh"], correct: 1 },
            { question: "Which empire was ruled by Julius Caesar?", options: ["Greek Empire", "Roman Empire", "Egyptian Empire", "Persian Empire"], correct: 1 }
        ],
        medium: [
            { question: "When did the Berlin Wall fall?", options: ["1987", "1989", "1991", "1993"], correct: 1 },
            { question: "Who was the last Pharaoh of Egypt?", options: ["Tutankhamun", "Cleopatra", "Ramses II", "Akhenaten"], correct: 1 },
            { question: "Which treaty ended World War I?", options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Vienna", "Treaty of Ghent"], correct: 1 },
            { question: "Who led the Indian independence movement?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose", "Sardar Patel"], correct: 1 },
            { question: "Which battle marked Napoleon's final defeat?", options: ["Battle of Austerlitz", "Battle of Waterloo", "Battle of Trafalgar", "Battle of Leipzig"], correct: 1 },
            { question: "Who wrote the Communist Manifesto?", options: ["Vladimir Lenin", "Karl Marx", "Joseph Stalin", "Leon Trotsky"], correct: 1 },
            { question: "When did the American Civil War end?", options: ["1863", "1865", "1867", "1869"], correct: 1 },
            { question: "Who was the first Emperor of Rome?", options: ["Julius Caesar", "Augustus", "Nero", "Caligula"], correct: 1 },
            { question: "When did the Great Depression begin?", options: ["1927", "1929", "1931", "1933"], correct: 1 },
            { question: "When did India gain independence?", options: ["1945", "1947", "1949", "1951"], correct: 1 }
        ],
        hard: [
            { question: "Which revolution began in 1789?", options: ["American Revolution", "French Revolution", "Russian Revolution", "Industrial Revolution"], correct: 1 },
            { question: "Who was the Byzantine Emperor during the First Crusade?", options: ["Justinian I", "Alexios I Komnenos", "Constantine VII", "Basil II"], correct: 1 },
            { question: "Which treaty established the Holy Roman Empire?", options: ["Treaty of Verdun", "Treaty of Westphalia", "Treaty of Utrecht", "Treaty of Aachen"], correct: 0 },
            { question: "When did the Hundred Years' War end?", options: ["1453", "1455", "1457", "1459"], correct: 0 },
            { question: "Who was the Mongol leader who conquered China?", options: ["Genghis Khan", "Kublai Khan", "Ogedei Khan", "Mongke Khan"], correct: 1 },
            { question: "Which dynasty ruled China during Marco Polo's visit?", options: ["Ming Dynasty", "Yuan Dynasty", "Tang Dynasty", "Song Dynasty"], correct: 1 },
            { question: "When did the Ottoman Empire fall?", options: ["1918", "1920", "1922", "1924"], correct: 2 },
            { question: "Who was the last Aztec emperor?", options: ["Montezuma I", "Montezuma II", "Cuauhtemoc", "Itzcoatl"], correct: 2 },
            { question: "Which battle ended the Napoleonic Wars?", options: ["Battle of Leipzig", "Battle of Waterloo", "Battle of Borodino", "Battle of Austerlitz"], correct: 1 },
            { question: "When was the Magna Carta signed?", options: ["1213", "1215", "1217", "1219"], correct: 1 },
            { question: "Who was the first Caliph of Islam?", options: ["Ali ibn Abi Talib", "Umar ibn al-Khattab", "Abu Bakr", "Uthman ibn Affan"], correct: 2 },
            { question: "Which empire controlled most of Europe in 800 AD?", options: ["Byzantine Empire", "Carolingian Empire", "Holy Roman Empire", "Frankish Empire"], correct: 1 },
            { question: "When did the Black Death peak in Europe?", options: ["1347-1351", "1348-1352", "1349-1353", "1350-1354"], correct: 0 },
            { question: "Who was the Spartan king at the Battle of Thermopylae?", options: ["Leonidas I", "Cleomenes I", "Demaratus", "Pausanias"], correct: 0 },
            { question: "Which treaty ended the Thirty Years' War?", options: ["Treaty of Westphalia", "Treaty of Utrecht", "Treaty of Augsburg", "Treaty of Cambrai"], correct: 0 }
        ]
    },
    sports: {
        easy: [
            { question: "How many players are on a basketball team on court?", options: ["4", "5", "6", "7"], correct: 1 },
            { question: "Which country won the 2022 FIFA World Cup?", options: ["France", "Brazil", "Argentina", "Germany"], correct: 2 },
            { question: "Which sport is played at Wimbledon?", options: ["Golf", "Tennis", "Cricket", "Rugby"], correct: 1 },
            { question: "How many players are on a soccer team?", options: ["9", "10", "11", "12"], correct: 2 },
            { question: "Which sport uses a shuttlecock?", options: ["Tennis", "Badminton", "Squash", "Table Tennis"], correct: 1 },
            { question: "Which sport is known as 'The Beautiful Game'?", options: ["Basketball", "Tennis", "Soccer", "Cricket"], correct: 2 }
        ],
        medium: [
            { question: "Which country has won the most FIFA World Cups?", options: ["Germany", "Argentina", "Brazil", "Italy"], correct: 2 },
            { question: "Which tennis tournament is played on clay courts?", options: ["Wimbledon", "US Open", "French Open", "Australian Open"], correct: 2 },
            { question: "Who is known as 'The Greatest' in boxing?", options: ["Mike Tyson", "Muhammad Ali", "Joe Frazier", "George Foreman"], correct: 1 },
            { question: "Which NBA team has won the most championships?", options: ["Lakers", "Celtics", "Bulls", "Warriors"], correct: 1 },
            { question: "Which swimmer has won the most Olympic gold medals?", options: ["Mark Spitz", "Michael Phelps", "Ian Thorpe", "Ryan Lochte"], correct: 1 },
            { question: "How many Grand Slam tournaments are there in tennis?", options: ["3", "4", "5", "6"], correct: 1 },
            { question: "Which country has won the most Olympic gold medals?", options: ["Russia", "Germany", "USA", "China"], correct: 2 },
            { question: "What is the maximum score possible in ten-pin bowling?", options: ["250", "280", "300", "320"], correct: 2 },
            { question: "How many players are on an American football team on field?", options: ["10", "11", "12", "13"], correct: 1 },
            { question: "What is the term for scoring three goals in soccer?", options: ["Triple", "Hat-trick", "Treble", "Trinity"], correct: 1 }
        ],
        hard: [
            { question: "What is the highest possible break in snooker?", options: ["147", "155", "167", "180"], correct: 0 },
            { question: "Which Formula 1 driver has won the most championships?", options: ["Ayrton Senna", "Michael Schumacher", "Lewis Hamilton", "Sebastian Vettel"], correct: 1 },
            { question: "What is the record for most points scored in a single NBA game?", options: ["81", "100", "101", "105"], correct: 1 },
            { question: "Which horse won the Triple Crown in 1973?", options: ["Seattle Slew", "Affirmed", "Secretariat", "Citation"], correct: 2 },
            { question: "What is the fastest recorded tennis serve?", options: ["163 mph", "183 mph", "263 mph", "283 mph"], correct: 2 },
            { question: "Which golfer has won the most major championships?", options: ["Tiger Woods", "Jack Nicklaus", "Arnold Palmer", "Gary Player"], correct: 1 },
            { question: "What is the record for most goals in a World Cup tournament?", options: ["11", "13", "15", "17"], correct: 1 },
            { question: "Which team has won the most Stanley Cup championships?", options: ["Boston Bruins", "Detroit Red Wings", "Montreal Canadiens", "Toronto Maple Leafs"], correct: 2 },
            { question: "What is the maximum weight for a heavyweight boxer?", options: ["No limit", "250 lbs", "300 lbs", "350 lbs"], correct: 0 },
            { question: "Which country has never won a FIFA World Cup?", options: ["Netherlands", "Portugal", "Belgium", "All of the above"], correct: 3 },
            { question: "What is the record for most consecutive wins in professional boxing?", options: ["49", "50", "87", "89"], correct: 2 },
            { question: "Which athlete has won the most Olympic medals overall?", options: ["Michael Phelps", "Larisa Latynina", "Nikolai Andrianov", "Ole Einar Bjørndalen"], correct: 0 },
            { question: "What is the fastest recorded pitch in baseball?", options: ["103 mph", "105 mph", "108 mph", "110 mph"], correct: 1 },
            { question: "Which team scored the most points in a single NFL game?", options: ["Chicago Bears", "Washington Redskins", "Miami Dolphins", "New England Patriots"], correct: 1 },
            { question: "What is the record for most aces served in a tennis match?", options: ["51", "61", "71", "81"], correct: 0 }
        ]
    },
    technology: {
        easy: [
            { question: "What does 'WWW' stand for?", options: ["World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide"], correct: 0 },
            { question: "Which company created the iPhone?", options: ["Google", "Microsoft", "Apple", "Samsung"], correct: 2 },
            { question: "What does 'CPU' stand for?", options: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Computer Program Unit"], correct: 0 },
            { question: "Which company owns YouTube?", options: ["Facebook", "Google", "Microsoft", "Amazon"], correct: 1 },
            { question: "Which operating system is made by Microsoft?", options: ["iOS", "Android", "Windows", "Linux"], correct: 2 },
            { question: "Which company created Android?", options: ["Apple", "Google", "Microsoft", "Samsung"], correct: 1 }
        ],
        medium: [
            { question: "Who founded Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"], correct: 1 },
            { question: "What programming language is used for web development?", options: ["Python", "JavaScript", "C++", "Java"], correct: 1 },
            { question: "What does 'AI' stand for?", options: ["Artificial Intelligence", "Automated Intelligence", "Advanced Intelligence", "Applied Intelligence"], correct: 0 },
            { question: "Which protocol is used for secure web browsing?", options: ["HTTP", "HTTPS", "FTP", "SMTP"], correct: 1 },
            { question: "Which company owns LinkedIn?", options: ["Google", "Facebook", "Microsoft", "Twitter"], correct: 2 },
            { question: "Which company developed the first computer mouse?", options: ["IBM", "Apple", "Xerox", "Microsoft"], correct: 2 },
            { question: "What does 'IoT' stand for?", options: ["Internet of Things", "Internet of Technology", "Internal of Things", "Internal of Technology"], correct: 0 },
            { question: "Which database language is most commonly used?", options: ["MySQL", "SQL", "Oracle", "MongoDB"], correct: 1 },
            { question: "What does 'VPN' stand for?", options: ["Virtual Private Network", "Very Private Network", "Virtual Public Network", "Very Public Network"], correct: 0 },
            { question: "What is the most used web browser?", options: ["Firefox", "Safari", "Chrome", "Edge"], correct: 2 }
        ],
        hard: [
            { question: "What year was the first iPhone released?", options: ["2005", "2006", "2007", "2008"], correct: 2 },
            { question: "Which algorithm is used in Bitcoin mining?", options: ["SHA-256", "MD5", "AES", "RSA"], correct: 0 },
            { question: "What does 'API' stand for?", options: ["Application Programming Interface", "Advanced Programming Interface", "Automated Programming Interface", "Applied Programming Interface"], correct: 0 },
            { question: "Which company developed the first web browser?", options: ["Microsoft", "Netscape", "CERN", "Apple"], correct: 2 },
            { question: "What is the maximum theoretical speed of USB 3.0?", options: ["480 Mbps", "5 Gbps", "10 Gbps", "20 Gbps"], correct: 1 },
            { question: "Which programming paradigm does Haskell follow?", options: ["Object-oriented", "Procedural", "Functional", "Logic"], correct: 2 },
            { question: "What does 'REST' stand for in web services?", options: ["Representational State Transfer", "Remote State Transfer", "Relational State Transfer", "Real State Transfer"], correct: 0 },
            { question: "Which company created the first microprocessor?", options: ["IBM", "Intel", "AMD", "Motorola"], correct: 1 },
            { question: "What is the time complexity of quicksort in the worst case?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 2 },
            { question: "Which protocol is used for email transmission?", options: ["HTTP", "FTP", "SMTP", "TCP"], correct: 2 },
            { question: "What does 'CRUD' stand for in database operations?", options: ["Create Read Update Delete", "Copy Read Update Delete", "Create Retrieve Update Delete", "Copy Retrieve Update Delete"], correct: 0 },
            { question: "Which company developed the first commercial relational database?", options: ["IBM", "Oracle", "Microsoft", "Sybase"], correct: 1 },
            { question: "What is the default port for HTTPS?", options: ["80", "443", "8080", "3389"], correct: 1 },
            { question: "Which data structure uses LIFO principle?", options: ["Queue", "Stack", "Tree", "Graph"], correct: 1 },
            { question: "What does 'NoSQL' stand for?", options: ["No SQL", "Not only SQL", "New SQL", "Non SQL"], correct: 1 }
        ]
    },
    currentaffairs: {
        easy: [
            { question: "Which country hosted the 2024 Summer Olympics?", options: ["Japan", "France", "USA", "Australia"], correct: 1 },
            { question: "What is the name of the AI chatbot released by OpenAI?", options: ["Bard", "ChatGPT", "Alexa", "Siri"], correct: 1 },
            { question: "Which pandemic affected the world from 2020-2023?", options: ["SARS", "MERS", "COVID-19", "H1N1"], correct: 2 },
            { question: "What is the current name of Twitter after its rebranding?", options: ["Meta", "X", "Thread", "Blue"], correct: 1 },
            { question: "Which country hosted the 2022 FIFA World Cup?", options: ["Russia", "Qatar", "Brazil", "Germany"], correct: 1 },
            { question: "What is the most popular cryptocurrency?", options: ["Ethereum", "Bitcoin", "Dogecoin", "Litecoin"], correct: 1 }
        ],
        medium: [
            { question: "Which country won the FIFA World Cup 2022?", options: ["France", "Brazil", "Argentina", "Germany"], correct: 2 },
            { question: "Which company became the first to reach $3 trillion market cap?", options: ["Microsoft", "Apple", "Google", "Amazon"], correct: 1 },
            { question: "Who won the 2023 Academy Award for Best Picture?", options: ["Top Gun: Maverick", "Everything Everywhere All at Once", "The Banshees of Inisherin", "Avatar: The Way of Water"], correct: 1 },
            { question: "Which social media platform was created by Meta to compete with Twitter?", options: ["Instagram", "WhatsApp", "Threads", "Messenger"], correct: 2 },
            { question: "What major acquisition did Microsoft complete in 2023?", options: ["TikTok", "Discord", "Activision Blizzard", "Zoom"], correct: 2 },
            { question: "What is the name of the James Webb Space Telescope's predecessor?", options: ["Hubble", "Spitzer", "Kepler", "Chandra"], correct: 0 },
            { question: "Which country hosted COP28 climate summit?", options: ["Egypt", "UAE", "UK", "USA"], correct: 1 },
            { question: "Which streaming service launched with 'The Mandalorian'?", options: ["Netflix", "Amazon Prime", "Disney+", "Apple TV+"], correct: 2 },
            { question: "Which country experienced a major earthquake in 2023?", options: ["Japan", "Turkey", "Indonesia", "Chile"], correct: 1 },
            { question: "Which AI company created GPT-4?", options: ["Google", "Microsoft", "OpenAI", "Meta"], correct: 2 }
        ],
        hard: [
            { question: "Which semiconductor company became the most valuable in 2023?", options: ["Intel", "AMD", "NVIDIA", "TSMC"], correct: 2 },
            { question: "What is the name of China's Mars rover that landed in 2021?", options: ["Tianwen-1", "Zhurong", "Chang'e", "Yutu"], correct: 1 },
            { question: "Which country experienced the 'White Paper' protests in 2022?", options: ["Russia", "Iran", "China", "Myanmar"], correct: 2 },
            { question: "What is the name of the EU's digital services regulation?", options: ["GDPR", "DSA", "DMA", "ePrivacy"], correct: 1 },
            { question: "Which company's stock price caused the 'meme stock' phenomenon?", options: ["AMC", "GameStop", "BlackBerry", "Nokia"], correct: 1 },
            { question: "What is the name of Russia's payment system alternative to SWIFT?", options: ["SPFS", "MIR", "CBDC", "Sberbank"], correct: 0 },
            { question: "Which country launched the most satellites in 2023?", options: ["USA", "China", "Russia", "India"], correct: 1 },
            { question: "What is the name of the EU's carbon border adjustment mechanism?", options: ["ETS", "CBAM", "Green Deal", "Fit for 55"], correct: 1 },
            { question: "Which cryptocurrency exchange collapsed in 2022?", options: ["Binance", "Coinbase", "FTX", "Kraken"], correct: 2 },
            { question: "What is the name of India's digital currency pilot?", options: ["e-Rupee", "Digital Rupee", "CBDC-R", "All of the above"], correct: 3 },
            { question: "Which country banned cryptocurrency mining due to energy concerns?", options: ["India", "China", "Russia", "Kazakhstan"], correct: 1 },
            { question: "What is the name of the UN climate fund for developing countries?", options: ["Green Climate Fund", "Adaptation Fund", "Loss and Damage Fund", "Climate Investment Fund"], correct: 2 },
            { question: "Which space mission successfully deflected an asteroid in 2022?", options: ["DART", "Lucy", "OSIRIS-REx", "Parker Solar Probe"], correct: 0 },
            { question: "What is the name of the EU's AI regulation act?", options: ["AI Act", "Digital Services Act", "GDPR", "ePrivacy Regulation"], correct: 0 },
            { question: "Which country experienced the largest bank failure since 2008?", options: ["UK", "Germany", "USA", "Switzerland"], correct: 2 }
        ]
    },
    geography: {
        easy: [
            { question: "What is the largest continent?", options: ["Africa", "Asia", "North America", "Europe"], correct: 1 },
            { question: "Which is the longest river in the world?", options: ["Amazon", "Nile", "Mississippi", "Yangtze"], correct: 1 },
            { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], correct: 2 },
            { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 },
            { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
            { question: "Which desert is the largest in the world?", options: ["Sahara", "Gobi", "Kalahari", "Arabian"], correct: 0 }
        ],
        medium: [
            { question: "What is the deepest point on Earth?", options: ["Mariana Trench", "Puerto Rico Trench", "Java Trench", "Peru-Chile Trench"], correct: 0 },
            { question: "Which city is located on two continents?", options: ["Cairo", "Istanbul", "Moscow", "Suez"], correct: 1 },
            { question: "What is the longest mountain range in the world?", options: ["Himalayas", "Rockies", "Andes", "Alps"], correct: 2 },
            { question: "Which country has the longest coastline?", options: ["Russia", "Canada", "Norway", "Chile"], correct: 1 },
            { question: "What is the largest country by land area?", options: ["Canada", "China", "USA", "Russia"], correct: 3 },
            { question: "Which country has the most volcanoes?", options: ["Japan", "Indonesia", "Philippines", "Chile"], correct: 1 },
            { question: "What is the largest freshwater lake by volume?", options: ["Lake Superior", "Lake Baikal", "Lake Victoria", "Lake Huron"], correct: 1 },
            { question: "What is the driest place on Earth?", options: ["Sahara Desert", "Atacama Desert", "Death Valley", "Gobi Desert"], correct: 1 },
            { question: "Which sea is the saltiest?", options: ["Dead Sea", "Red Sea", "Mediterranean Sea", "Caspian Sea"], correct: 0 },
            { question: "Which country has the most UNESCO World Heritage Sites?", options: ["China", "Italy", "Spain", "France"], correct: 1 }
        ],
        hard: [
            { question: "Which country has the most time zones?", options: ["Russia", "USA", "China", "France"], correct: 3 },
            { question: "What is the antipode of New York City?", options: ["Perth", "Adelaide", "Indian Ocean", "Western Australia"], correct: 2 },
            { question: "Which tectonic plate is the largest?", options: ["Eurasian Plate", "African Plate", "Pacific Plate", "North American Plate"], correct: 2 },
            { question: "What is the most linguistically diverse country?", options: ["India", "Indonesia", "Papua New Guinea", "Nigeria"], correct: 2 },
            { question: "Which country has the highest average elevation?", options: ["Nepal", "Bhutan", "Tibet", "Afghanistan"], correct: 1 },
            { question: "What is the longest fjord in the world?", options: ["Geirangerfjord", "Sognefjord", "Scoresby Sound", "Hardangerfjord"], correct: 2 },
            { question: "Which country has the most endemic species?", options: ["Australia", "Madagascar", "Indonesia", "Brazil"], correct: 0 },
            { question: "What is the largest atoll in the world?", options: ["Kwajalein", "Rangiroa", "Aldabra", "Suvadiva"], correct: 0 },
            { question: "Which country has the most glaciers outside of Antarctica?", options: ["Canada", "Alaska", "Greenland", "Norway"], correct: 0 },
            { question: "What is the deepest cave in the world?", options: ["Mammoth Cave", "Veryovkina Cave", "Krubera Cave", "Lamprechtsofen"], correct: 1 },
            { question: "Which country has the most active volcanoes?", options: ["Indonesia", "Japan", "Philippines", "Chile"], correct: 0 },
            { question: "What is the largest river delta in the world?", options: ["Nile Delta", "Amazon Delta", "Ganges Delta", "Mississippi Delta"], correct: 2 },
            { question: "Which country has the most islands?", options: ["Norway", "Finland", "Sweden", "Canada"], correct: 1 },
            { question: "What is the highest unclimbed mountain?", options: ["Gangkhar Puensum", "Muchu Chhish", "Labuche Kang III", "Karjiang"], correct: 0 },
            { question: "Which country has the most diverse climate zones?", options: ["USA", "Russia", "China", "Australia"], correct: 0 }
        ]
    },
    entertainment: {
        easy: [
            { question: "Who directed the movie 'Titanic'?", options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Martin Scorsese"], correct: 1 },
            { question: "Which streaming service created 'Stranger Things'?", options: ["Amazon Prime", "Netflix", "Disney+", "HBO Max"], correct: 1 },
            { question: "Who played Iron Man in the Marvel movies?", options: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"], correct: 2 },
            { question: "Which movie features the song 'Let It Go'?", options: ["Moana", "Frozen", "Tangled", "The Little Mermaid"], correct: 1 },
            { question: "Who composed the music for 'Star Wars'?", options: ["Hans Zimmer", "John Williams", "Danny Elfman", "Alan Silvestri"], correct: 1 },
            { question: "Which movie features the character Woody?", options: ["Monsters Inc.", "Finding Nemo", "Toy Story", "Cars"], correct: 2 }
        ],
        medium: [
            { question: "Which actor played Batman in 'The Batman' (2022)?", options: ["Ben Affleck", "Christian Bale", "Robert Pattinson", "Michael Keaton"], correct: 2 },
            { question: "Who created the TV series 'Breaking Bad'?", options: ["David Chase", "Vince Gilligan", "Matthew Weiner", "David Simon"], correct: 1 },
            { question: "Who directed 'Pulp Fiction'?", options: ["Martin Scorsese", "Quentin Tarantino", "David Fincher", "Christopher Nolan"], correct: 1 },
            { question: "Who played Walter White in 'Breaking Bad'?", options: ["Jon Hamm", "Bryan Cranston", "Kevin Spacey", "James Gandolfini"], correct: 1 },
            { question: "Who composed the score for 'Inception'?", options: ["John Williams", "Hans Zimmer", "Thomas Newman", "Alexandre Desplat"], correct: 1 },
            { question: "Which movie holds the record for highest box office earnings?", options: ["Titanic", "Avatar", "Avengers: Endgame", "Avatar: The Way of Water"], correct: 1 },
            { question: "What is the highest-grossing R-rated movie of all time?", options: ["Deadpool", "Joker", "The Matrix Reloaded", "Logan"], correct: 1 },
            { question: "Which TV show has won the most Emmy Awards?", options: ["Game of Thrones", "Saturday Night Live", "The Simpsons", "Frasier"], correct: 1 },
            { question: "Which streaming service has the most subscribers worldwide?", options: ["Disney+", "Amazon Prime", "Netflix", "HBO Max"], correct: 2 },
            { question: "Who played the lead role in 'Bohemian Rhapsody'?", options: ["Taron Egerton", "Rami Malek", "Eddie Redmayne", "Oscar Isaac"], correct: 1 }
        ],
        hard: [
            { question: "Which film won the Palme d'Or at Cannes 2023?", options: ["Anatomy of a Fall", "The Zone of Interest", "May December", "Killers of the Flower Moon"], correct: 0 },
            { question: "Who was the youngest person to win an Academy Award for Best Director?", options: ["Orson Welles", "Steven Spielberg", "Damien Chazelle", "John Singleton"], correct: 2 },
            { question: "Which movie has the longest runtime ever released theatrically?", options: ["Lawrence of Arabia", "Gone with the Wind", "Logistics", "The Cure for Insomnia"], correct: 2 },
            { question: "Who holds the record for most Oscar nominations without a win?", options: ["Glenn Close", "Amy Adams", "Annette Bening", "Michelle Williams"], correct: 0 },
            { question: "Which TV series has the most seasons ever produced?", options: ["The Simpsons", "Meet the Press", "Guiding Light", "Doctor Who"], correct: 2 },
            { question: "Who was the first person to refuse an Academy Award?", options: ["Marlon Brando", "George C. Scott", "Dudley Nichols", "Woody Allen"], correct: 2 },
            { question: "Which movie was the first to gross over $1 billion worldwide?", options: ["Titanic", "Lord of the Rings: Return of the King", "Pirates of the Caribbean: Dead Man's Chest", "Avatar"], correct: 0 },
            { question: "Who directed the most expensive movie ever made?", options: ["James Cameron", "Anthony Russo", "Zack Snyder", "Joss Whedon"], correct: 0 },
            { question: "Which actor has appeared in the most movies?", options: ["John Wayne", "Christopher Lee", "Eric Roberts", "Danny Trejo"], correct: 2 },
            { question: "What was the first movie to use CGI?", options: ["Tron", "The Last Starfighter", "Westworld", "Star Wars"], correct: 2 },
            { question: "Which TV show episode is considered the most watched in history?", options: ["M*A*S*H finale", "Dallas 'Who Shot J.R.'", "Cheers finale", "Friends finale"], correct: 0 },
            { question: "Who has won the most Tony Awards for acting?", options: ["Angela Lansbury", "Julie Harris", "Audra McDonald", "Chita Rivera"], correct: 1 },
            { question: "Which movie has the most Academy Award nominations?", options: ["Titanic", "All About Eve", "La La Land", "Lord of the Rings: Fellowship"], correct: 1 },
            { question: "Who was the first animated character to receive a star on Hollywood Walk of Fame?", options: ["Mickey Mouse", "Bugs Bunny", "Donald Duck", "Woody Woodpecker"], correct: 0 },
            { question: "Which movie theater chain is the largest in the world?", options: ["AMC", "Regal", "Cinemark", "Wanda Cinemas"], correct: 0 }
        ]
    },
    business: {
        easy: [
            { question: "What does CEO stand for?", options: ["Chief Executive Officer", "Chief Economic Officer", "Central Executive Officer", "Corporate Executive Officer"], correct: 0 },
            { question: "Which company is known for the slogan 'Just Do It'?", options: ["Adidas", "Nike", "Puma", "Reebok"], correct: 1 },
            { question: "Which company owns Instagram?", options: ["Google", "Meta", "Twitter", "Snapchat"], correct: 1 },
            { question: "Which company created the iPhone?", options: ["Samsung", "Google", "Apple", "Microsoft"], correct: 2 },
            { question: "Which company is known for electric vehicles?", options: ["Ford", "GM", "Tesla", "Toyota"], correct: 2 },
            { question: "Which company owns YouTube?", options: ["Meta", "Google", "Microsoft", "Amazon"], correct: 1 }
        ],
        medium: [
            { question: "What is the world's largest cryptocurrency by market cap?", options: ["Ethereum", "Bitcoin", "Tether", "BNB"], correct: 1 },
            { question: "Which company has the highest market capitalization?", options: ["Apple", "Microsoft", "Google", "Amazon"], correct: 0 },
            { question: "Which company acquired WhatsApp?", options: ["Google", "Meta", "Microsoft", "Apple"], correct: 1 },
            { question: "What is a unicorn in business terms?", options: ["A rare business model", "A startup valued at $1 billion+", "A perfect product", "A mythical investment"], correct: 1 },
            { question: "What does SaaS stand for?", options: ["Software as a Service", "System as a Service", "Security as a Service", "Storage as a Service"], correct: 0 },
            { question: "What does EBITDA stand for?", options: ["Earnings Before Interest, Taxes, Depreciation, and Amortization", "Earnings Before Income, Taxes, Debt, and Assets", "Equity Before Interest, Taxes, Depreciation, and Amortization", "Earnings Before Investment, Taxes, Depreciation, and Amortization"], correct: 0 },
            { question: "Which company is known for cloud computing services AWS?", options: ["Microsoft", "Google", "Amazon", "IBM"], correct: 2 },
            { question: "What does P/E ratio stand for?", options: ["Price to Earnings", "Profit to Equity", "Price to Equity", "Profit to Earnings"], correct: 0 },
            { question: "Which company is the largest semiconductor manufacturer?", options: ["Intel", "AMD", "NVIDIA", "TSMC"], correct: 3 },
            { question: "Which e-commerce platform is known for handmade items?", options: ["eBay", "Amazon", "Etsy", "Shopify"], correct: 2 }
        ],
        hard: [
            { question: "Which company acquired LinkedIn in 2016?", options: ["Google", "Facebook", "Microsoft", "Amazon"], correct: 2 },
            { question: "What is the Black-Scholes model used for?", options: ["Stock valuation", "Option pricing", "Risk assessment", "Portfolio optimization"], correct: 1 },
            { question: "Which investment bank was founded by Marcus Goldman?", options: ["Morgan Stanley", "Goldman Sachs", "JP Morgan", "Lehman Brothers"], correct: 1 },
            { question: "What does LIBOR stand for?", options: ["London Interbank Offered Rate", "London International Banking Offered Rate", "London Investment Banking Offered Rate", "London Institutional Banking Offered Rate"], correct: 0 },
            { question: "Which company pioneered the freemium business model?", options: ["Spotify", "Skype", "Dropbox", "All of the above"], correct: 3 },
            { question: "What is the Gini coefficient used to measure?", options: ["Economic growth", "Income inequality", "Market volatility", "Corporate performance"], correct: 1 },
            { question: "Which accounting principle requires expenses to be recorded when incurred?", options: ["Cash basis", "Accrual basis", "Modified cash basis", "Hybrid basis"], correct: 1 },
            { question: "What does VaR stand for in finance?", options: ["Value at Risk", "Variable at Risk", "Volatility at Risk", "Volume at Risk"], correct: 0 },
            { question: "Which company created the first commercial spreadsheet software?", options: ["Microsoft", "Lotus", "VisiCorp", "Apple"], correct: 2 },
            { question: "What is the efficient market hypothesis?", options: ["Markets are always rational", "Stock prices reflect all available information", "Markets never crash", "All investors are rational"], correct: 1 },
            { question: "Which merger created the world's largest brewery?", options: ["AB InBev-SABMiller", "Heineken-Carlsberg", "Molson-Coors", "Diageo-Guinness"], correct: 0 },
            { question: "What does GAAP stand for?", options: ["Generally Accepted Accounting Principles", "Global Accounting and Auditing Principles", "Generally Applied Accounting Practices", "Global Accepted Accounting Principles"], correct: 0 },
            { question: "Which financial instrument gives the right but not obligation to buy?", options: ["Future", "Forward", "Call option", "Swap"], correct: 2 },
            { question: "What is the Sharpe ratio used to measure?", options: ["Risk-adjusted return", "Market volatility", "Correlation coefficient", "Beta coefficient"], correct: 0 },
            { question: "Which company was the first to reach a $1 trillion market cap?", options: ["Microsoft", "Apple", "Amazon", "Google"], correct: 1 }
        ]
    }
};