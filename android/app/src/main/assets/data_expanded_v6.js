/* Kids Brain Quest v6.4.0 — 2× Expanded Stored Question Bank (+1,050+ Unique Verified Questions)
 * Doubles EVERY stored bank: QUEST_BANKS, QUEST_BANKS_EXTRA, ISLAMIC_DATA, SPELLING_BANKS, STORY_BANKS & CURRICULUM_BANKS.
 */
(function () {
  'use strict';
  const Q = (sub, q, ans, w1, w2, w3, hint) => ({ sub, q, ans, opts: [ans, w1, w2, w3], hint });
  const IQ = (sec, sub, q, ans, w1, w2, w3, hint) => ({ sec, sub, q, ans, opts: [ans, w1, w2, w3], hint });
  const CQ = (sub, minGrade, q, ans, w1, w2, w3, hint) => ({ sub, minGrade, q, ans, opts: [ans, w1, w2, w3], hint });
  const addTo = (root, key, tier, items) => {
    if (!root || !root[key]) return;
    if (!Array.isArray(root[key][tier])) root[key][tier] = [];
    root[key][tier].push(...items);
  };

  // =========================================================================
  // PART A: QUEST_BANKS (EN) — +196 brand-new questions (doubles 190 -> 386)
  // =========================================================================
  if (window.QUEST_BANKS) {
    // --- ENGLISH (+56: 14 per tier) ---
    addTo(window.QUEST_BANKS, 'english', 'age4_5', [
      Q('Starting Letter', '🍌 Banana starts with...', 'B', 'P', 'D', 'T', 'B-b-banana!'),
      Q('Starting Letter', '🐸 Frog starts with...', 'F', 'V', 'P', 'R', 'F-f-frog!'),
      Q('Starting Letter', '🍇 Grapes starts with...', 'G', 'C', 'K', 'J', 'G-g-grapes!'),
      Q('Starting Letter', '🪁 Kite starts with...', 'K', 'C', 'H', 'T', 'K-k-kite!'),
      Q('Starting Letter', '🐵 Monkey starts with...', 'M', 'N', 'W', 'H', 'M-m-monkey!'),
      Q('Starting Letter', '🦉 Owl starts with...', 'O', 'A', 'U', 'E', 'O-o-owl!'),
      Q('Starting Letter', '🐧 Penguin starts with...', 'P', 'B', 'R', 'D', 'P-p-penguin!'),
      Q('Starting Letter', '🐰 Rabbit starts with...', 'R', 'B', 'K', 'L', 'R-r-rabbit!'),
      Q('Starting Letter', '🐢 Turtle starts with...', 'T', 'D', 'P', 'S', 'T-t-turtle!'),
      Q('Starting Letter', '🦓 Zebra starts with...', 'Z', 'S', 'X', 'C', 'Z-z-zebra!'),
      Q('Rhyming', 'Which word rhymes with BELL? 🔔', 'SHELL', 'CAT', 'TREE', 'MOON', 'BELL and SHELL end with -ELL!'),
      Q('Rhyming', 'Which word rhymes with CAKE? 🎂', 'LAKE', 'FISH', 'BOOK', 'STAR', 'CAKE and LAKE end with -AKE!'),
      Q('Opposites', 'The opposite of BIG is...', 'SMALL', 'TALL', 'LOUD', 'FAST', 'An elephant is big, an ant is small!'),
      Q('Opposites', 'The opposite of DAY is...', 'NIGHT', 'SUN', 'WARM', 'BLUE', 'Stars shine at night!')
    ]);
    addTo(window.QUEST_BANKS, 'english', 'age6_7', [
      Q('Opposites', 'What is the opposite of COLD? ❄️', 'Hot', 'Wet', 'Slow', 'Dark', 'Ice is cold, soup is hot!'),
      Q('Opposites', 'What is the opposite of HEAVY? 🪨', 'Light', 'Hard', 'Dark', 'Wide', 'A rock is heavy, a feather is light!'),
      Q('Opposites', 'What is the opposite of FAST? 🐆', 'Slow', 'High', 'Near', 'Wide', 'A cheetah is fast, a snail is slow!'),
      Q('Plurals', 'One BOX, two...', 'Boxes', 'Boxs', 'Boxies', 'Boxen', 'Words ending in -x add -es!'),
      Q('Plurals', 'One CHILD, two...', 'Children', 'Childs', 'Childes', 'Childrens', 'Irregular plural!'),
      Q('Plurals', 'One FOOT, two...', 'Feet', 'Foots', 'Feets', 'Footes', 'Both feet wear shoes!'),
      Q('Grammar', 'She ___ a red bicycle. 🚲', 'has', 'have', 'are', 'were', 'Use "has" with he or she!'),
      Q('Grammar', 'We ___ going to the park today.', 'are', 'is', 'am', 'be', 'Use "are" with we and they!'),
      Q('Grammar', 'I ___ an apple for lunch. 🍎', 'ate', 'eats', 'eating', 'eaten', 'Past tense of eat!'),
      Q('Vowels', 'Which letter is a VOWEL?', 'E', 'B', 'K', 'T', 'Vowels are A, E, I, O, U!'),
      Q('Rhyming', 'Which word rhymes with TRAIN? 🚂', 'RAIN', 'TREE', 'CAR', 'BOAT', 'TRAIN and RAIN end with -AIN!'),
      Q('Vocabulary', 'A baby cat is called a...', 'Kitten', 'Puppy', 'Calf', 'Cub', 'Meow!'),
      Q('Vocabulary', 'A baby dog is called a...', 'Puppy', 'Kitten', 'Foal', 'Duckling', 'Woof!'),
      Q('Spelling', 'Which spelling is correct? 🌈', 'Rainbow', 'Rainbo', 'Ranbow', 'Raynbow', 'Rain + bow!')
    ]);
    addTo(window.QUEST_BANKS, 'english', 'age8_9', [
      Q('Grammar', 'Identify the ADJECTIVE: "The brave knight rode swiftly."', 'brave', 'knight', 'rode', 'swiftly', 'An adjective describes a noun!'),
      Q('Grammar', 'Identify the ADVERB: "The turtle walked slowly."', 'slowly', 'turtle', 'walked', 'The', 'Many adverbs end in -ly!'),
      Q('Grammar', 'Choose the correct pronoun: "Sara and ___ built a robot."', 'I', 'me', 'my', 'mine', 'Subject of the sentence!'),
      Q('Synonyms', 'Which word means the same as GIGANTIC?', 'Huge', 'Tiny', 'Quiet', 'Brief', 'Very, very big!'),
      Q('Synonyms', 'Which word means the same as ANCIENT?', 'Very old', 'Brand new', 'Bright', 'Fast', 'Like ancient pyramids!'),
      Q('Antonyms', 'What is an antonym of GENEROUS?', 'Selfish', 'Kind', 'Helpful', 'Polite', 'Opposite of sharing!'),
      Q('Homophones', 'Choose the right word: "I can ___ the birds singing." 🐦', 'hear', 'here', 'hair', 'hare', 'You hear with your EAR!'),
      Q('Homophones', 'Choose the right word: "Please ___ your name neatly." ✏️', 'write', 'right', 'ride', 'white', 'Use a pencil to write!'),
      Q('Plurals', 'What is the plural of LEAF? 🍃', 'Leaves', 'Leafs', 'Leafes', 'Leavs', '-f changes to -ves!'),
      Q('Compound', 'Combine "FOOT" + "BALL" to make a compound word:', 'Football', 'Ballfoot', 'Footed', 'Balling', 'Two smaller words joined together!'),
      Q('Punctuation', 'Which mark ends a question? ❓', '?', '!', '.', ',', 'Question mark!'),
      Q('Prefixes', 'Adding "UN-" to "KIND" makes it mean...', 'Not kind', 'Very kind', 'Kind again', 'Before kind', 'Un- means "not"!'),
      Q('Tenses', 'What is the past tense of SWIM? 🏊', 'Swam', 'Swimmed', 'Swims', 'Swimming', 'Yesterday I swam!'),
      Q('Spelling', 'Which word is spelled correctly?', 'Because', 'Becuz', 'Becuase', 'Becouse', 'Big Elephants Can Always Understand Small Elephants!')
    ]);
    addTo(window.QUEST_BANKS, 'english', 'age10_12', [
      Q('Figurative', '"The classroom was a zoo" is an example of a...', 'Metaphor', 'Simile', 'Alliteration', 'Onomatopoeia', 'Direct comparison without "like" or "as"!'),
      Q('Figurative', '"He runs as fast as lightning" is a...', 'Simile', 'Metaphor', 'Hyperbole', 'Idiom', 'Uses "as ... as"!'),
      Q('Figurative', '"Peter Piper picked pickled peppers" uses...', 'Alliteration', 'Metaphor', 'Rhyme', 'Irony', 'Repeated starting consonant sound!'),
      Q('Grammar', 'Choose the correct word: "___ going to win the tournament!"', 'They’re', 'Their', 'There', 'Thier', 'Short for "They are"!'),
      Q('Grammar', 'Which sentence uses passive voice?', 'The cake was baked by Omar.', 'Omar baked the cake.', 'Omar bakes cakes daily.', 'Omar will bake a cake.', 'Object receives the action!'),
      Q('Word Roots', 'The Greek root "BIO" (as in biology) means...', 'Life', 'Earth', 'Water', 'Star', 'Study of living things!'),
      Q('Word Roots', 'The Greek root "TELE" (as in telescope) means...', 'Far / Distant', 'Small', 'Fast', 'Light', 'See far away!'),
      Q('Synonyms', 'A synonym for DILIGENT is...', 'Hardworking', 'Careless', 'Sleepy', 'Hasty', 'Dedicated and careful!'),
      Q('Antonyms', 'An antonym for ABUNDANT is...', 'Scarce', 'Plentiful', 'Rich', 'Full', 'Very little vs plenty!'),
      Q('Idioms', '"Break a leg!" is an idiom meaning...', 'Good luck!', 'Run fast!', 'Be careful!', 'Sit down!', 'Classic theater expression!'),
      Q('Parts of Speech', 'In "Although it rained, we played", "Although" is a...', 'Conjunction', 'Pronoun', 'Preposition', 'Interjection', 'Connects two clauses!'),
      Q('Vocabulary', 'A book of maps is called an...', 'Atlas', 'Almanac', 'Glossary', 'Biography', 'Full of world maps!'),
      Q('Punctuation', 'Which punctuation introduces a list after a complete sentence?', 'Colon (:)', 'Comma (,)', 'Apostrophe (’)', 'Hyphen (-)', 'Used before listing items!'),
      Q('Spelling', 'Choose the correct spelling of this common word:', 'Necessary', 'Neccessary', 'Necesary', 'Nessessary', 'One Collar (c), two Sleeves (ss)!')
    ]);

    // --- SCIENCE (EN) (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS, 'science', 'age4_5', [
      Q('Animals', 'Which animal has a very long neck? 🦒', 'Giraffe', 'Rabbit', 'Frog', 'Duck', 'Eats leaves from tall trees!'),
      Q('Animals', 'Which animal lives in water and breathes with gills? 🐟', 'Fish', 'Cat', 'Horse', 'Eagle', 'Swims with fins!'),
      Q('Senses', 'Which body part helps you SMELL flowers? 👃', 'Nose', 'Ear', 'Knee', 'Elbow', 'Smell roses with your nose!'),
      Q('Senses', 'Which body part helps you HEAR music? 👂', 'Ears', 'Eyes', 'Fingers', 'Toes', 'Listen carefully!'),
      Q('Nature', 'What falls from clouds when it is freezing cold? ❄️', 'Snow', 'Sand', 'Leaves', 'Smoke', 'White snowflakes!'),
      Q('Plants', 'What do plants need from the sky to grow? ☀️', 'Sunlight & rain', 'Candy', 'Toys', 'Rocks', 'Water and light help plants grow!'),
      Q('Animals', 'Which insect makes honey? 🍯', 'Bee', 'Spider', 'Worm', 'Snail', 'Buzz buzz!'),
      Q('Animals', 'Which bird cannot fly but swims super well? 🐧', 'Penguin', 'Eagle', 'Parrot', 'Pigeon', 'Lives on ice and snow!'),
      Q('Seasons', 'In which season do many tree leaves turn orange and fall? 🍂', 'Autumn (Fall)', 'Summer', 'Spring', 'Winter', 'Leaves fall in autumn!'),
      Q('Space', 'What shines brightly in the sky during the DAY? ☀️', 'The Sun', 'The Moon', 'Comets', 'Fireflies', 'Gives us warmth and light!'),
      Q('Body', 'What hard white parts inside your mouth help chew food? 🦷', 'Teeth', 'Hair', 'Nails', 'Eyelashes', 'Brush them twice a day!'),
      Q('Materials', 'Which object floats easily on water? ⛵', 'Wooden boat', 'Heavy rock', 'Iron key', 'Brick', 'Wood floats!')
    ]);
    addTo(window.QUEST_BANKS, 'science', 'age6_7', [
      Q('Plants', 'Which part of a plant drinks water from the soil? 🌱', 'Roots', 'Petals', 'Fruit', 'Seeds', 'Hidden underground!'),
      Q('Animals', 'Which animal sleeps hanging upside down in caves? 🦇', 'Bat', 'Bear', 'Rabbit', 'Duck', 'The only flying mammal!'),
      Q('Animals', 'A tadpole grows up into a... 🐸', 'Frog', 'Snake', 'Turtle', 'Whale', 'Starts in water, then hops on land!'),
      Q('Matter', 'When liquid water freezes at 0°C, it becomes...', 'Solid ice', 'Steam', 'Smoke', 'Oil', 'Frozen solid!'),
      Q('Matter', 'When water boils in a kettle, it turns into...', 'Water vapor (steam)', 'Ice cubes', 'Snow', 'Sand', 'A gas rising up!'),
      Q('Body', 'Which organ pumps blood around your entire body? ❤️', 'Heart', 'Stomach', 'Skin', 'Knee', 'Beats day and night!'),
      Q('Body', 'Which organs help you breathe air in and out? 🫁', 'Lungs', 'Bones', 'Ears', 'Teeth', 'Fill with oxygen!'),
      Q('Animals', 'Animals that eat BOTH plants and meat (like bears) are called...', 'Omnivores', 'Herbivores', 'Reptiles', 'Insects', 'Omni means "all"!'),
      Q('Space', 'How many planets orbit the Sun in our Solar System? 🪐', '8', '5', '12', '3', 'Mercury to Neptune!'),
      Q('Habitats', 'Where do camels naturally live? 🐪', 'Desert', 'Arctic ice', 'Deep ocean', 'Rainforest canopy', 'Dry sandy habitats!'),
      Q('Forces', 'What force pulls a dropped ball down to Earth?', 'Gravity', 'Magnetism', 'Wind', 'Electricity', 'Keeps our feet on the ground!'),
      Q('Magnets', 'Which material is attracted to a magnet? 🧲', 'Iron nail', 'Plastic spoon', 'Wooden pencil', 'Rubber eraser', 'Magnets pull iron and steel!')
    ]);
    addTo(window.QUEST_BANKS, 'science', 'age8_9', [
      Q('Plants', 'What process do green plants use to make food from sunlight?', 'Photosynthesis', 'Evaporation', 'Digestion', 'Erosion', 'Photo = light, synthesis = making!'),
      Q('Space', 'Which planet is famous for its bright icy rings? 🪐', 'Saturn', 'Mercury', 'Mars', 'Venus', 'Ringed gas giant!'),
      Q('Space', 'Which planet is the HOTTEST in our Solar System due to thick clouds?', 'Venus', 'Mars', 'Neptune', 'Saturn', 'Hotter than Mercury!'),
      Q('Human Body', 'What protects your brain inside your head? 🧠', 'Skull', 'Ribs', 'Spine', 'Femur', 'Bony helmet!'),
      Q('Water Cycle', 'When water vapor cools in the sky to form clouds, it is called...', 'Condensation', 'Melting', 'Freezing', 'Combustion', 'Gas cooling back to tiny droplets!'),
      Q('Electricity', 'Which material is a good conductor of electricity? ⚡', 'Copper wire', 'Rubber glove', 'Plastic ruler', 'Dry wood', 'Metals conduct electricity!'),
      Q('Animals', 'Whales and dolphins are classified as...', 'Mammals', 'Fish', 'Reptiles', 'Amphibians', 'They breathe air with lungs!'),
      Q('Earth', 'Molten rock flowing out of a volcano is called... 🌋', 'Lava', 'Granite', 'Fossil', 'Chalk', 'Magma underground, lava outside!'),
      Q('Sound', 'Sound travels because objects...', 'Vibrate', 'Melt', 'Freeze', 'Glow', 'Back-and-forth vibrations!'),
      Q('Light', 'A rainbow forms when sunlight passes through raindrops and...', 'Splits into colors', 'Freezes', 'Turns black', 'Disappears', 'Refraction and dispersion!'),
      Q('Ecosystems', 'Mushrooms and bacteria that break down dead leaves into soil are...', 'Decomposers', 'Producers', 'Herbivores', 'Planets', 'Nature’s recyclers!'),
      Q('Rocks', 'Preserved remains of ancient plants or dinosaurs in rock are...', 'Fossils', 'Crystals', 'Pebbles', 'Meteorites', 'Clues from millions of years ago!')
    ]);
    addTo(window.QUEST_BANKS, 'science', 'age10_12', [
      Q('Chemistry', 'What is the chemical symbol for Water?', 'H₂O', 'CO₂', 'O₂', 'NaCl', 'Two Hydrogen + one Oxygen!'),
      Q('Chemistry', 'Which gas makes up about 78% of Earth’s atmosphere?', 'Nitrogen', 'Oxygen', 'Carbon dioxide', 'Helium', 'Most abundant gas in air!'),
      Q('Biology', 'What is the basic building block of all living organisms?', 'The cell', 'The bone', 'The leaf', 'The vein', 'Every living thing is made of cells!'),
      Q('Biology', 'Which blood cells help fight infections and germs?', 'White blood cells', 'Red blood cells', 'Platelets', 'Skin cells', 'Part of the immune system!'),
      Q('Space', 'Approximately how long does Earth take to orbit the Sun once?', '365.25 days (1 year)', '24 hours', '29 days', '100 days', 'One full year!'),
      Q('Physics', 'What is the SI unit used to measure Force?', 'Newton (N)', 'Meter (m)', 'Liter (L)', 'Second (s)', 'Named after Isaac Newton!'),
      Q('Physics', 'Energy of motion (like a rolling ball) is called...', 'Kinetic energy', 'Potential energy', 'Chemical energy', 'Nuclear energy', 'Kinetic = moving!'),
      Q('Earth Science', 'Which layer of Earth sits right at the very center?', 'Inner core', 'Crust', 'Mantle', 'Atmosphere', 'Super hot iron-nickel core!'),
      Q('Chemistry', 'What is the chemical symbol for Gold?', 'Au', 'Ag', 'Fe', 'Cu', 'From Latin "Aurum"!'),
      Q('Biology', 'What green pigment in leaves absorbs sunlight?', 'Chlorophyll', 'Hemoglobin', 'Keratin', 'Melanin', 'Makes leaves green!'),
      Q('Astronomy', 'What event occurs when the Moon passes directly between the Sun and Earth?', 'A solar eclipse', 'A meteor shower', 'A rainbow', 'A solstice', 'The Moon casts its shadow on Earth!'),
      Q('Physics', 'In a closed circuit, electricity flows through a...', 'Complete loop', 'Broken gap', 'Plastic block', 'Air bubble', 'Must be a closed path!')
    ]);

    // --- WORLD (EN) (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS, 'world', 'age4_5', [
      Q('Planet', 'What is the name of the planet we live on? 🌍', 'Earth', 'Mars', 'Saturn', 'Moon', 'Our blue and green home!'),
      Q('Landforms', 'A very tall piece of land that reaches into the clouds is a... 🏔️', 'Mountain', 'Puddle', 'Street', 'Bridge', 'Snow sits on tall peaks!'),
      Q('Water', 'A huge body of salty water between lands is an... 🌊', 'Ocean', 'Pond', 'Cup', 'Fountain', 'Home to whales and dolphins!'),
      Q('Community', 'Who puts out fires and rescues people? 🚒', 'Firefighter', 'Baker', 'Pilot', 'Librarian', 'Drives a red fire truck!'),
      Q('Community', 'Who flies an airplane across the sky? ✈️', 'Pilot', 'Dentist', 'Chef', 'Farmer', 'Sits in the cockpit!'),
      Q('Places', 'Where can you borrow lots of books to read? 📚', 'Library', 'Bakery', 'Zoo', 'Airport', 'Quiet room full of books!'),
      Q('Directions', 'The Sun rises in the... 🌅', 'East', 'West', 'South', 'Down', 'Morning sunrise!'),
      Q('Weather', 'What colorful arc appears after rain and sunshine? 🌈', 'Rainbow', 'Cloud', 'Fog', 'Snowman', 'Seven bright colors!'),
      Q('Transport', 'Which vehicle sails across the sea? 🚢', 'Ship', 'Train', 'Bus', 'Bicycle', 'Floats on water!'),
      Q('Flags', 'Which country’s flag has a big red circle on white? 🇯🇵', 'Japan', 'Brazil', 'Canada', 'Italy', 'Land of the Rising Sun!'),
      Q('Animals', 'Giant pandas naturally live in... 🐼', 'China', 'Egypt', 'Canada', 'Spain', 'They love eating bamboo!'),
      Q('Animals', 'Kangaroos live in... 🦘', 'Australia', 'France', 'Japan', 'Norway', 'Down Under!')
    ]);
    addTo(window.QUEST_BANKS, 'world', 'age6_7', [
      Q('Continents', 'Which continent is the LARGEST by both area and population? 🗺️', 'Asia', 'Europe', 'Oceania', 'Antarctica', 'Home to over 4 billion people!'),
      Q('Capitals', 'What is the capital city of Japan? 🇯🇵', 'Tokyo', 'Seoul', 'Beijing', 'Bangkok', 'A huge bright city in Japan!'),
      Q('Capitals', 'What is the capital city of Italy? 🇮🇹', 'Rome', 'Milan', 'Venice', 'Madrid', 'Home of the Colosseum!'),
      Q('Capitals', 'What is the capital city of Spain? 🇪🇸', 'Madrid', 'Lisbon', 'Paris', 'Rome', 'In the center of Spain!'),
      Q('Landmarks', 'In which country is the Eiffel Tower? 🗼', 'France', 'Germany', 'Egypt', 'Brazil', 'Located in Paris!'),
      Q('Landmarks', 'In which country is the Great Wall? 🧱', 'China', 'India', 'Mexico', 'Turkey', 'Stretches thousands of kilometers!'),
      Q('Oceans', 'What is the largest ocean on Earth? 🌊', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Atlantic Ocean', 'Covers a third of Earth!'),
      Q('Continents', 'Which icy continent is at the South Pole? 🐧', 'Antarctica', 'Africa', 'Europe', 'Asia', 'Coldest place on Earth!'),
      Q('Flags', 'Which country’s flag has a red maple leaf? 🇨🇦', 'Canada', 'USA', 'UK', 'Germany', 'Famous maple leaf!'),
      Q('Capitals', 'What is the capital city of Turkey? 🇹🇷', 'Ankara', 'Istanbul', 'Izmir', 'Athens', 'Often confused with Istanbul!'),
      Q('Capitals', 'What is the capital city of UAE? 🇦🇪', 'Abu Dhabi', 'Dubai', 'Sharjah', 'Doha', 'Capital of the Emirates!'),
      Q('Compass', 'Which direction is opposite to North? 🧭', 'South', 'East', 'West', 'Up', 'N is opposite S!')
    ]);
    addTo(window.QUEST_BANKS, 'world', 'age8_9', [
      Q('Geography', 'What is the longest mountain range on land? 🏔️', 'The Andes', 'The Alps', 'The Pyrenees', 'The Urals', 'Runs down South America!'),
      Q('Geography', 'Which famous cold desert lies in northern China and Mongolia? 🏜️', 'Gobi Desert', 'Sahara Desert', 'Kalahari', 'Arabian Desert', 'Historic Silk Road desert!'),
      Q('Geography', 'What is the highest mountain above sea level? 🏔️', 'Mount Everest', 'Mont Blanc', 'Kilimanjaro', 'Mount Fuji', '8,849 meters in the Himalayas!'),
      Q('Capitals', 'What is the capital city of Jordan? 🇯🇴', 'Amman', 'Petra', 'Beirut', 'Damascus', 'Known for its white stone hills!'),
      Q('Capitals', 'What is the capital city of Germany? 🇩🇪', 'Berlin', 'Munich', 'Hamburg', 'Vienna', 'Home of the Brandenburg Gate!'),
      Q('Capitals', 'What is the capital city of Brazil? 🇧🇷', 'Brasília', 'Rio de Janeiro', 'São Paulo', 'Buenos Aires', 'Planned capital city!'),
      Q('Capitals', 'What is the capital city of Australia? 🇦🇺', 'Canberra', 'Sydney', 'Melbourne', 'Perth', 'Not Sydney or Melbourne!'),
      Q('Rivers', 'Which rainforest river in South America carries the most water?', 'Amazon River', 'Nile River', 'Thames', 'Seine', 'Flows through Brazil!'),
      Q('Landmarks', 'In which country is the ancient rose-red city of Petra? 🏛️', 'Jordan', 'Oman', 'Tunisia', 'Greece', 'Carved into pink cliffs!'),
      Q('Maps', 'What imaginary line divides Earth into Northern and Southern Hemispheres?', 'The Equator', 'Prime Meridian', 'Tropic of Cancer', 'Arctic Circle', '0° latitude!'),
      Q('Capitals', 'What is the capital city of Kuwait? 🇰🇼', 'Kuwait City', 'Manama', 'Muscat', 'Doha', 'Shares the country’s name!'),
      Q('Capitals', 'What is the capital city of Oman? 🇴🇲', 'Muscat', 'Salalah', 'Riyadh', 'Sanaa', 'Coastal capital on the Gulf of Oman!')
    ]);
    addTo(window.QUEST_BANKS, 'world', 'age10_12', [
      Q('Geography', 'Which strait separates Morocco from Spain? 🌊', 'Strait of Gibraltar', 'Strait of Hormuz', 'Bosphorus', 'Bering Strait', 'Connects Atlantic and Mediterranean!'),
      Q('Geography', 'Which country has the largest population in Africa?', 'Nigeria', 'Egypt', 'South Africa', 'Kenya', 'Over 220 million people!'),
      Q('Geography', 'Which country spans both Europe and Asia across the Bosphorus?', 'Turkey', 'Italy', 'Poland', 'Morocco', 'Istanbul sits on two continents!'),
      Q('Capitals', 'What is the capital city of Canada? 🇨🇦', 'Ottawa', 'Toronto', 'Vancouver', 'Montreal', 'Located in Ontario!'),
      Q('Capitals', 'What is the capital city of South Korea? 🇰🇷', 'Seoul', 'Busan', 'Tokyo', 'Taipei', 'On the Han River!'),
      Q('History', 'Which ancient civilization built Machu Picchu in Peru?', 'The Inca', 'The Romans', 'The Vikings', 'The Greeks', 'High in the Andes mountains!'),
      Q('Geography', 'What is the smallest independent country in the world by area?', 'Vatican City', 'Monaco', 'Malta', 'Bahrain', 'Surrounded by Rome!'),
      Q('Geography', 'Which sea is the saltiest large lake on Earth, between Jordan and Palestine?', 'The Dead Sea', 'Red Sea', 'Black Sea', 'Caspian Sea', 'You float effortlessly!'),
      Q('Organizations', 'Where is the headquarters of the United Nations (UN)?', 'New York City', 'London', 'Geneva', 'Paris', 'Along the East River!'),
      Q('Geography', 'Which river flows through Baghdad, Iraq?', 'Tigris River', 'Nile River', 'Danube', 'Indus', 'Twin river of the Euphrates!'),
      Q('Maps', 'Lines running north-to-south on a globe measure...', 'Longitude', 'Latitude', 'Altitude', 'Equator', 'Measured east/west of Greenwich!'),
      Q('Geography', 'Which continent has the most countries?', 'Africa', 'Europe', 'Asia', 'South America', '54 recognized nations!')
    ]);

    // --- LOGIC (EN) (+44: 11 per tier) ---
    addTo(window.QUEST_BANKS, 'logic', 'age4_5', [
      Q('Odd One Out', 'Which one does NOT belong? 🍎 🍌 🍇 🚗', '🚗 Car', '🍎 Apple', '🍌 Banana', '🍇 Grapes', 'Three are fruits, one is a vehicle!'),
      Q('Odd One Out', 'Which one does NOT belong? 🐶 🐱 🐰 🪑', '🪑 Chair', '🐶 Dog', '🐱 Cat', '🐰 Rabbit', 'Three are animals!'),
      Q('Patterns', 'What comes next? 🔴 🔵 🔴 🔵 ___', '🔴', '🟢', '🟡', '🟣', 'Red, Blue, Red, Blue...'),
      Q('Patterns', 'What comes next? ⭐ ⭐ 🌙 ⭐ ⭐ ___', '🌙', '⭐', '☀️', '☁️', 'Two stars then one moon!'),
      Q('Riddles', 'I have four legs and a flat top, and you eat dinner on me. What am I?', 'A table', 'A bird', 'A cloud', 'A shoe', 'Found in the dining room!'),
      Q('Riddles', 'I shine at night and change shape from a thin banana to a round ball. What am I?', 'The Moon', 'A tree', 'A bus', 'A cup', 'Look up at night!'),
      Q('Shapes', 'How many equal sides does a SQUARE have? 🟦', '4', '3', '5', '6', 'Count all four edges of a square!'),
      Q('Shapes', 'Which shape has NO corners at all? ⚪', 'Circle', 'Square', 'Triangle', 'Rectangle', 'Completely round!'),
      Q('Logic', 'If you put on socks BEFORE shoes, which goes on FIRST?', 'Socks', 'Shoes', 'Hat', 'Gloves', 'Socks go inside shoes!'),
      Q('Matching', 'Hands wear gloves. Feet wear...', 'Shoes', 'Hats', 'Glasses', 'Scarves', 'Keep feet safe!'),
      Q('Size Order', 'Which animal is the SMALLEST? 🐘 🐕 🐜 🐎', '🐜 Ant', '🐘 Elephant', '🐎 Horse', '🐕 Dog', 'Tiny insect!')
    ]);
    addTo(window.QUEST_BANKS, 'logic', 'age6_7', [
      Q('Odd One Out', 'Which one does NOT belong? ✈️ 🚁 🐦 🚢', '🚢 Ship', '✈️ Plane', '🚁 Helicopter', '🐦 Bird', 'Three fly in the sky!'),
      Q('Patterns', 'What comes next? A, B, C, D, ___', 'E', 'F', 'G', 'A', 'Next letter in the alphabet!'),
      Q('Riddles', 'I have hands that never clap and a face that never smiles. What am I?', 'A clock', 'A teddy bear', 'A robot', 'A mirror', 'I tell you the time!'),
      Q('Riddles', 'The more you dry with me, the wetter I get! What am I?', 'A towel', 'A sponge cake', 'An umbrella', 'A fan', 'Used after a bath!'),
      Q('Logic', 'Ali is taller than Sam. Sam is taller than Leo. Who is the TALLEST?', 'Ali', 'Sam', 'Leo', 'All equal', 'Ali > Sam > Leo!'),
      Q('Shapes', 'How many corners does a RECTANGLE have? ▭', '4', '3', '5', '6', 'Four right-angle corners!'),
      Q('Calendar', 'If today is Monday, what day is TOMORROW?', 'Tuesday', 'Sunday', 'Wednesday', 'Friday', 'Monday → Tuesday!'),
      Q('Calendar', 'How many days are in ONE full week?', '7', '5', '10', '12', 'Count Monday through Sunday!'),
      Q('Analogies', 'Book is to READ as Song is to...', 'LISTEN', 'EAT', 'DRIVE', 'WEAR', 'You read a book and listen to a song!'),
      Q('Analogies', 'Day is to SUN as Night is to...', 'MOON', 'RAIN', 'SNOW', 'WIND', 'What shines in the sky!'),
      Q('Logic', 'A box holds 2 red balls and 0 blue balls. If you pick one blindfolded, it MUST be...', 'Red', 'Blue', 'Green', 'Yellow', 'Only red balls are inside!')
    ]);
    addTo(window.QUEST_BANKS, 'logic', 'age8_9', [
      Q('Riddles', 'I have keys that open no locks and space but no room. What am I?', 'A keyboard', 'A house', 'A treasure chest', 'A car', 'You type on me!'),
      Q('Riddles', 'What has cities, rivers, and roads, but no people or cars?', 'A map', 'A desert', 'A cinema', 'A train', 'Paper or digital geography!'),
      Q('Logic', 'In a race, you overtake the runner in 2nd place. What place are you in now?', '2nd place', '1st place', '3rd place', '4th place', 'You took 2nd place’s spot!'),
      Q('Number Logic', 'What is the next number? 1, 2, 4, 8, ___', '16', '10', '12', '14', 'Each number doubles!'),
      Q('Number Logic', 'What is the next number? 1, 4, 9, 16, ___', '25', '20', '22', '32', 'Square numbers: 1², 2², 3², 4², 5²!'),
      Q('Shapes', 'How many sides does an OCTAGON (stop sign shape) have? 🛑', '8', '6', '7', '10', 'Oct- means eight, like octopus!'),
      Q('Coding Logic', 'In coding, repeating a block of instructions 5 times is called a...', 'Loop', 'Bug', 'Pixel', 'Font', 'Loops repeat actions!'),
      Q('Coding Logic', 'Finding and fixing an error in a computer program is called...', 'Debugging', 'Deleting', 'Typing', 'Printing', 'Removing a "bug"!'),
      Q('Logic', 'All roses are flowers. Some flowers fade quickly. Must ALL roses fade quickly?', 'Not necessarily', 'Yes, always', 'No flowers fade', 'Roses aren’t flowers', 'Only "some" flowers!'),
      Q('Calendar', 'How many months of the year have 31 days?', '7', '6', '5', '8', 'Jan, Mar, May, Jul, Aug, Oct, Dec!'),
      Q('Analogies', 'Chef is to KITCHEN as Pilot is to...', 'COCKPIT', 'GARDEN', 'LIBRARY', 'STADIUM', 'Where each expert works!')
    ]);
    addTo(window.QUEST_BANKS, 'logic', 'age10_12', [
      Q('Number Logic', 'Fibonacci pattern: 1, 1, 2, 3, 5, 8, ___', '13', '11', '12', '15', 'Add the two previous numbers: 5 + 8!'),
      Q('Binary Code', 'In binary (base 2), what decimal number is 101?', '5', '3', '6', '7', '4 + 0 + 1 = 5!'),
      Q('Binary Code', 'In binary (base 2), how do you write the number 6?', '110', '101', '111', '100', '4 + 2 + 0 = 6!'),
      Q('Logic', 'A farmer has 17 sheep. All but 9 run away. How many sheep are LEFT?', '9', '8', '17', '0', 'Read carefully: "all BUT 9"!'),
      Q('Logic', '3 cats catch 3 mice in 3 minutes. How long does 1 cat take to catch 1 mouse?', '3 minutes', '1 minute', '9 minutes', '6 minutes', 'Each cat works at the same time!'),
      Q('Coding Logic', 'An "IF / ELSE" block in programming makes a...', 'Decision (Condition)', 'Loop', 'Sound', 'Picture', 'Branches based on true/false!'),
      Q('Coding Logic', 'A named box that stores a score or value in code is a...', 'Variable', 'Cable', 'Screen', 'Icon', 'Its value can vary/change!'),
      Q('Geometry', 'What is the sum of the 3 interior angles of ANY triangle?', '180°', '90°', '360°', '270°', 'Always 180 degrees!'),
      Q('Riddles', 'What gets bigger the more you take away from it?', 'A hole', 'A cake', 'A piggy bank', 'A balloon', 'Digging removes dirt!'),
      Q('Deduction', 'Four friends sit in a row: A is left of B, C is right of B, D is right of C. Who is 2nd from left?', 'B', 'A', 'C', 'D', 'Order is A - B - C - D!'),
      Q('Logic', 'If it takes 5 minutes to boil 1 egg, how long to boil 4 eggs together in one pot?', '5 minutes', '20 minutes', '10 minutes', '4 minutes', 'They boil at the same time!')
    ]);
  }

  // =========================================================================
  // PART B: QUEST_BANKS_EXTRA (AR & FR) — +384 brand-new questions (368 -> 752)
  // =========================================================================
  if (window.QUEST_BANKS_EXTRA) {
    // --- ARABIC (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'arabic', 'age4_5', [
      Q('الحروف', 'بأي حرف تبدأ كلمة «بطة» 🦆؟', 'ب', 'ت', 'ث', 'ن', 'بَـطّة تبدأ بحرف الباء بنقطة تحتها!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «تفاحة» 🍎؟', 'ت', 'ب', 'د', 'ر', 'تُـفاحة تبدأ بحرف التاء!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «جمل» 🐪؟', 'ج', 'ح', 'خ', 'ع', 'جَـمَل يبدأ بحرف الجيم!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «حوت» 🐋؟', 'ح', 'ج', 'خ', 'ف', 'حـوت يبدأ بحرف الحاء!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «خروف» 🐑؟', 'خ', 'ح', 'ج', 'ك', 'خَـروف يبدأ بحرف الخاء!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «دب» 🐻؟', 'د', 'ذ', 'ر', 'ز', 'دُبّ يبدأ بحرف الدال!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «رمان» 🍎؟', 'ر', 'ز', 'د', 'و', 'رُمّان يبدأ بحرف الراء!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «زرافة» 🦒؟', 'ز', 'ر', 'س', 'ذ', 'زَرافة تبدأ بحرف الزاي!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «فراشة» 🦋؟', 'ف', 'ق', 'ك', 'م', 'فَـراشة تبدأ بحرف الفاء!'),
      Q('الحروف', 'بأي حرف تبدأ كلمة «قلم» ✏️؟', 'ق', 'ف', 'ك', 'ل', 'قَـلَم يبدأ بحرف القاف!'),
      Q('الأضداد', 'ما ضد كلمة «كبير»؟', 'صغير', 'طويل', 'سريع', 'جميل', 'الفيل كبير والنملة صغيرة!'),
      Q('الأضداد', 'ما ضد كلمة «قريب»؟', 'بعيد', 'صغير', 'أبيض', 'جديد', 'المنزل قريب والجبل بعيد!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'arabic', 'age6_7', [
      Q('الجمع', 'ما جمع كلمة «باب» 🚪؟', 'أبواب', 'بابون', 'بواب', 'بابات', 'باب ← أبواب!'),
      Q('الجمع', 'ما جمع كلمة «نجم» ⭐؟', 'نجوم', 'نجمون', 'نجمان', 'ناجم', 'نجم ← نجوم!'),
      Q('الجمع', 'ما جمع كلمة «شجرة» 🌳؟', 'أشجار', 'شجرون', 'شجير', 'شجور', 'شجرة ← أشجار!'),
      Q('الأضداد', 'ما ضد كلمة «بارد» ❄️؟', 'حار', 'مبلل', 'قصير', 'بعيد', 'الثلج بارد والشاي حار!'),
      Q('الأضداد', 'ما ضد كلمة «ثقيل» 🪨؟', 'خفيف', 'عريض', 'قديم', 'مظلم', 'الحجر ثقيل والريشة خفيفة!'),
      Q('اللام الشمسية', 'أي كلمة تبدأ بلام شمسية ☀️؟', 'الشمس', 'القمر', 'الكتاب', 'البحر', 'في «الشمس» لا ننطق اللام ونشدّد الشين!'),
      Q('اللام القمرية', 'أي كلمة تبدأ بلام قمرية 🌙؟', 'القمر', 'الليل', 'النجم', 'التفاح', 'ننطق اللام بوضوح في «القمر»!'),
      Q('الضمائر', 'أكمل الجملة: «___ أقرأ قصة مفيدة.»', 'أنا', 'أنتَ', 'هو', 'هم', 'للمتكلم المفرد نستخدم «أنا»!'),
      Q('الضمائر', 'أكمل الجملة: «___ نلعب معاً في الحديقة.»', 'نحن', 'أنا', 'هي', 'أنتِ', 'للجماعة المتكلمة نستخدم «نحن»!'),
      Q('المثنى', 'ما مثنى كلمة «ولد»؟', 'ولدان', 'أولاد', 'ولود', 'ولدات', 'المثنى يدل على اثنين بإضافة «ان»!'),
      Q('التنوين', 'ما نوع التنوين في كلمة «كتابٌ»؟', 'تنوين ضم', 'تنوين فتح', 'تنوين كسر', 'سكون', 'ضمتان فوق آخر حرف!'),
      Q('المفردات', 'ماذا نسمي صغير الأسد 🦁؟', 'شبل', 'مهر', 'جرو', 'عجل', 'ابن الأسد هو الشبل!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'arabic', 'age8_9', [
      Q('النحو', 'في جملة «كتبَ التلميذُ الدرسَ»، ما نوع كلمة «كتبَ»؟', 'فعل ماضٍ', 'اسم', 'حرف جر', 'فعل أمر', 'يدل على حدث وقع في الزمن الماضي!'),
      Q('النحو', 'في جملة «يقرأُ عمرُ القصةَ»، من هو الفاعل؟', 'عمرُ', 'يقرأُ', 'القصةَ', 'الكتاب', 'الفاعل هو من قام بالفعل!'),
      Q('حروف العطف', 'أي حرف يُعد من حروف العطف؟', 'ثُمّ', 'في', 'على', 'مِن', 'حروف العطف: و، ف، ثم، أو!'),
      Q('الجملة الاسمية', 'بماذا تبدأ الجملة الاسمية؟', 'باسم (مبتدأ)', 'بفعل مضارع', 'بفعل أمر', 'بحرف نداء', 'مثل: السماءُ صافيةٌ!'),
      Q('الهمزة', 'لماذا كُتبت الهمزة على الواو في «مُؤمن»؟', 'لأنها ساكنة بعد ضم', 'لأنها مفتوحة بعد فتح', 'لأنها مكسورة', 'لأنها في أول الكلمة', 'الضمة أقوى من السكون فتناسبها الواو!'),
      Q('المرادفات', 'ما مرادف كلمة «سريع» ⚡؟', 'مُسرع / عاجل', 'بطيء', 'نائم', 'ثقيل', 'المرادف يحمل نفس المعنى!'),
      Q('المرادفات', 'ما مرادف كلمة «ذكي» 🧠؟', 'فطِن', 'كسول', 'غاضب', 'حزين', 'الفطنة تعني الذكاء وسرعة الفهم!'),
      Q('التاء المربوطة', 'أي كلمة تنتهي بتاء مربوطة صحيحة؟', 'مدرسة', 'بيت', 'بنت', 'وقت', 'تُنطق هاءً عند الوقف: مدرسة!'),
      Q('أدوات الاستفهام', 'أي أداة استفهام نستخدم للسؤال عن المكان؟', 'أين', 'متى', 'كم', 'من', 'مثل: أين تقع المكتبة؟'),
      Q('أدوات الاستفهام', 'أي أداة استفهام نستخدم للسؤال عن الزمن؟', 'متى', 'أين', 'ماذا', 'كيف', 'مثل: متى تبدأ الحصة؟'),
      Q('الجمع', 'ما نوع الجمع في كلمة «المعلمون»؟', 'جمع مذكر سالم', 'جمع مؤنث سالم', 'جمع تكسير', 'مثنى', 'ينتهي بواو ونون للعاقل المذكر!'),
      Q('المفردات', 'ما مفرد كلمة «علماء»؟', 'عالِم', 'عِلْم', 'معلّم', 'تعليم', 'عالِم واحد وجمعه علماء!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'arabic', 'age10_12', [
      Q('الإعراب', 'ما علامة رفع الفاعل المفرد في «نجحَ الطالبُ»؟', 'الضمة الظاهرة', 'الفتحة', 'الكسرة', 'السكون', 'المفرد يُرفع بالضمة!'),
      Q('الإعراب', 'في «إنَّ العلمَ نورٌ»، ما إعراب «العلمَ»؟', 'اسم إنَّ منصوب بالفتحة', 'مبتدأ مرفوع', 'فاعل مرفوع', 'خبر إنَّ', 'إنَّ تنصب المبتدأ وترفع الخبر!'),
      Q('كان وأخواتها', 'في «كانَ الجوُّ جميلاً»، ما عمل «كان»؟', 'ترفع المبتدأ وتنصب الخبر', 'تنصب المبتدأ وترفع الخبر', 'تجر الاسمين', 'تجزم الفعل', 'كان وأخواتها أفعال ناسخة!'),
      Q('الصرف', 'ما وزن كلمة «مكتبة» في الميزان الصرفي؟', 'مَفعَلة', 'فاعِلة', 'مَفعول', 'تفعيل', 'أصلها كـ تـ ب = فـ عـ ل!'),
      Q('البلاغة', 'في «الجندي كالأسد في الشجاعة»، ما هذا الأسلوب؟', 'تشبيه', 'أمر', 'نهي', 'استفهام', 'استخدمنا أداة التشبيه «الكاف»!'),
      Q('المفعول به', 'في «قرأتُ كتابين»، ما علامة نصب «كتابين»؟', 'الياء لأنه مثنى', 'الفتحة', 'الكسرة', 'الألف', 'المثنى يُنصب ويُجر بالياء!'),
      Q('الأفعال الخمسة', 'في «التلاميذ يدرسون بجد»، بمَ يُرفع «يدرسون»؟', 'ثبوت النون', 'الضمة المقدرة', 'الألف', 'الواو', 'الأفعال الخمسة تُرفع بثبوت النون!'),
      Q('المشتقات', 'ما اسم الفاعل من الفعل الثلاثي «كتبَ»؟', 'كاتِب', 'مَكتوب', 'مَكتب', 'كتابة', 'على وزن فاعِل!'),
      Q('المشتقات', 'ما اسم المفعول من الفعل «فتحَ»؟', 'مَفتوح', 'فاتِح', 'مِفتاح', 'فَتح', 'على وزن مَفعول!'),
      Q('الإملاء', 'لماذا كُتبت الألف مقصورة في «سعى»؟', 'لأن أصلها ياء (يسعى/سعياً)', 'لأنها رباعية', 'لأنها حرف جر', 'لأنها مثنى', 'الألف الثلاثية أصلها ياء تُكتب مقصورة «ى»!'),
      Q('المبني للمجهول', 'ما نائب الفاعل في جملة «فُتِحَ البابُ»؟', 'البابُ', 'فُتِحَ', 'الحارس', 'المفتاح', 'يحل محل الفاعل بعد حذفه ويُرفع!'),
      Q('الأدب', 'من هو الشاعر الملقب بأمير الشعراء؟', 'أحمد شوقي', 'المتنبي', 'عنترة', 'ابن خلدون', 'شاعر مصري كبير من العصر الحديث!')
    ]);

    // --- FRENCH (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'french', 'age4_5', [
      Q('Alphabet', 'Par quelle lettre commence « Banane » 🍌 ?', 'B', 'P', 'D', 'M', 'B comme Banane !'),
      Q('Alphabet', 'Par quelle lettre commence « Soleil » ☀️ ?', 'S', 'C', 'Z', 'T', 'S comme Soleil !'),
      Q('Alphabet', 'Par quelle lettre commence « Lion » 🦁 ?', 'L', 'I', 'R', 'N', 'L comme Lion !'),
      Q('Alphabet', 'Par quelle lettre commence « Poisson » 🐟 ?', 'P', 'B', 'F', 'V', 'P comme Poisson !'),
      Q('Couleurs', 'De quelle couleur est l’herbe fraîche 🌿 ?', 'Verte', 'Bleue', 'Rouge', 'Noire', 'Les feuilles et l’herbe sont vertes !'),
      Q('Couleurs', 'De quelle couleur est la neige ❄️ ?', 'Blanche', 'Jaune', 'Orange', 'Violette', 'Blanc comme neige !'),
      Q('Contraires', 'Quel est le contraire de « GRAND » ?', 'Petit', 'Long', 'Haut', 'Fort', 'Un éléphant est grand, une souris est petite !'),
      Q('Contraires', 'Quel est le contraire de « CHAUD » 🔥 ?', 'Froid', 'Doux', 'Clair', 'Rapide', 'La glace est froide !'),
      Q('Animaux', 'Quel animal dit « Miaou » 🐱 ?', 'Le chat', 'Le chien', 'La vache', 'Le canard', 'Un petit félin domestique !'),
      Q('Animaux', 'Quel animal donne du lait à la ferme 🐄 ?', 'La vache', 'Le poisson', 'L’oiseau', 'La tortue', 'Elle broute l’herbe dans les prés !'),
      Q('Nombres', 'Quel nombre vient juste après « SIX » ?', 'Sept', 'Cinq', 'Huit', 'Neuf', '5, 6, 7 !'),
      Q('Famille', 'La maman de ta maman est ta...', 'Grand-mère', 'Sœur', 'Cousine', 'Voisin', 'Mamie !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'french', 'age6_7', [
      Q('Articles', 'Choisis le bon article : « ___ école est grande. » 🏫', 'L’', 'Le', 'La', 'Les', 'Devant une voyelle, on utilise L’ !'),
      Q('Articles', 'Choisis le bon article : « ___ étoiles brillent. » ✨', 'Les', 'Le', 'La', 'Un', 'Pluriel avec « s » !'),
      Q('Pluriel', 'Quel est le pluriel de « un cheval » 🐴 ?', 'Des chevaux', 'Des chevals', 'Des cheveaux', 'Des chevales', 'Les mots en -al font souvent -aux !'),
      Q('Pluriel', 'Quel est le pluriel de « un hibou » 🦉 ?', 'Des hiboux', 'Des hibous', 'Des hiboues', 'Des hibaux', 'Bijou, caillou, chou, genou, hibou, joujou, pou prennent X !'),
      Q('Conjugaison', 'Complète au présent : « Nous ___ à l’école. » (aller)', 'allons', 'allez', 'vont', 'vais', 'Je vais, tu vas, nous allons !'),
      Q('Conjugaison', 'Complète au présent : « Tu ___ un bon ami. » (être)', 'es', 'est', 'suis', 'sont', 'Je suis, tu es, il est !'),
      Q('Conjugaison', 'Complète au présent : « Ils ___ deux vélos. » (avoir)', 'ont', 'a', 'as', 'avons', 'Avoir : ils ont !'),
      Q('Féminin', 'Quel est le féminin de « un boulanger » 🥖 ?', 'Une boulangère', 'Une boulange', 'Une boulangereuse', 'Une boulangette', '-er devient -ère !'),
      Q('Voyelles', 'Combien y a-t-il de voyelles dans l’alphabet français ?', '6', '4', '5', '8', 'A, E, I, O, U, Y !'),
      Q('Vocabulaire', 'Comment appelle-t-on le petit du mouton 🐑 ?', 'Un agneau', 'Un poussin', 'Un chiot', 'Un poulain', 'Tout doux et laineux !'),
      Q('Contraires', 'Quel est le contraire de « OUVRIR » 🚪 ?', 'Fermer', 'Monter', 'Courir', 'Entrer', 'Ouvrir et fermer une porte !'),
      Q('Orthographe', 'Quel mot s’écrit avec « ph » pour le son [f] 🐘 ?', 'Éléphant', 'Fleur', 'Forêt', 'Fusée', 'É-lé-ph-ant !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'french', 'age8_9', [
      Q('Grammaire', 'Dans « Le petit chat dort », quel mot est l’adjectif ?', 'petit', 'chat', 'dort', 'Le', 'L’adjectif qualifie le nom « chat » !'),
      Q('Grammaire', 'Dans « Sara lit un roman », quel est le COD ?', 'un roman', 'Sara', 'lit', 'un', 'Sara lit QUOI ? Un roman !'),
      Q('Conjugaison', 'Complète au futur : « Demain, je ___ un gâteau. » (faire)', 'ferai', 'fais', 'faisais', 'ferait', 'Futur simple : je ferai !'),
      Q('Conjugaison', 'Complète à l’imparfait : « Autrefois, nous ___ au parc. » (jouer)', 'jouions', 'jouons', 'jouerons', 'jouaient', 'Imparfait avec nous : -ions !'),
      Q('Homophones', 'Choisis le bon mot : « Il ___ très content aujourd’hui. »', 'est', 'et', 'es', 'ai', 'Verbe être (on peut dire « était ») !'),
      Q('Homophones', 'Choisis le bon mot : « Elle va ___ la bibliothèque. »', 'à', 'a', 'as', 'ont', 'Préposition « à » avec accent !'),
      Q('Synonymes', 'Quel mot est un synonyme de « RAPIDE » ⚡ ?', 'Vite', 'Lent', 'Lourd', 'Triste', 'Même sens !'),
      Q('Antonymes', 'Quel mot est un antonyme de « COURAGEUX » ?', 'Peureux', 'Brave', 'Gentil', 'Malin', 'Sens contraire !'),
      Q('Accords', 'Choisis le bon accord : « Les fleurs sont ___. » 🌸', 'belles', 'beau', 'belle', 'beaux', 'Féminin pluriel !'),
      Q('Types de phrases', '« Range ta chambre ! » est une phrase...', 'Impérative', 'Interrogative', 'Négative', 'Déclarative', 'Elle donne un ordre ou un conseil !'),
      Q('Préfixes', 'Ajouter « re- » devant « lire » (« relire ») signifie...', 'Lire encore une fois', 'Ne pas lire', 'Lire vite', 'Arrêter de lire', 'Le préfixe re- indique la répétition !'),
      Q('Orthographe', 'Devant m, b, p, la lettre « n » devient presque toujours...', 'm', 'r', 'l', 's', 'Exemples : chambre, lampe, emmener !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'french', 'age10_12', [
      Q('Conjugaison', 'Quel est le participe passé du verbe « prendre » ?', 'pris', 'prendu', 'prenait', 'prendre', 'J’ai pris mon sac !'),
      Q('Conjugaison', 'Complète au passé simple : « Le chevalier ___ son épée. » (saisir)', 'saisit', 'saisissait', 'saisira', 'saisisse', 'Passé simple 3e pers. singulier : -it !'),
      Q('Grammaire', 'Dans « Il parle doucement », quelle est la nature de « doucement » ?', 'Adverbe', 'Adjectif', 'Pronom', 'Conjonction', 'Mot invariable qui précise le verbe !'),
      Q('Homophones', 'Choisis le bon mot : « ___ cahiers sont bien rangés. »', 'Ces', 'Ses', 'C’est', 'S’est', 'Déterminant démonstratif (ceux-ci) !'),
      Q('Homophones', 'Choisis le bon mot : « ___ toi qui as gagné ! »', 'C’est', 'S’est', 'Ces', 'Ses', 'Cela est → C’est !'),
      Q('Figures de style', '« Elle brille comme une étoile » est une...', 'Comparaison', 'Métaphore', 'Hyperbole', 'Anaphore', 'Utilise l’outil « comme » !'),
      Q('Voix passive', 'Transforme à la voix passive : « Le chat attrape la souris. »', 'La souris est attrapée par le chat.', 'Le chat a attrapé la souris.', 'La souris attrape le chat.', 'Le chat attrapera la souris.', 'Le COD devient sujet !'),
      Q('Compléments', 'Dans « Nous partons demain matin », « demain matin » est un...', 'Complément circonstanciel de temps', 'COD', 'Sujet', 'Attribut du sujet', 'Répond à la question QUAND !'),
      Q('Étymologie', 'Le préfixe grec « hydro- » (hydraulique) signifie...', 'Eau', 'Feu', 'Air', 'Terre', 'Tout ce qui touche à l’eau !'),
      Q('Accord', 'Choisis le bon accord : « Les pommes que j’ai ___. » (manger)', 'mangées', 'mangé', 'mangés', 'mangée', 'Le COD « que » (les pommes) est placé avant avoir !'),
      Q('Vocabulaire', 'Un mot qui s’écrit pareil mais a plusieurs sens est...', 'Polysémique', 'Invariable', 'Antonyme', 'Muet', 'Ex : une « glace » (miroir ou dessert) !'),
      Q('Littérature', 'Qui a écrit les célèbres Fables (Le Corbeau et le Renard) ?', 'Jean de La Fontaine', 'Victor Hugo', 'Molière', 'Jules Verne', 'Poète français du XVIIe siècle !')
    ]);

    // --- SCIENCE_AR (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'science_ar', 'age4_5', [
      Q('الحيوانات', 'أي حيوان يعيش في الماء ويتنفس بالخياشيم 🐟؟', 'السمكة', 'القطة', 'الأرنب', 'الجمل', 'السمكة تسبح بالزعانف!'),
      Q('الحيوانات', 'أي حشرة تصنع لنا العسل اللذيذ 🍯؟', 'النحلة', 'العنكبوت', 'الدودة', 'الخنفساء', 'النحلة تجمع الرحيق من الأزهار!'),
      Q('الحواس', 'بأي عضو نشم رائحة الورد 👃؟', 'الأنف', 'الأذن', 'اليد', 'القدم', 'حاسة الشم بالأنف!'),
      Q('الحواس', 'بأي عضو نسمع صوت العصافير 👂؟', 'الأذن', 'العين', 'اللسان', 'الأنف', 'حاسة السمع بالأذن!'),
      Q('النباتات', 'ماذا يحتاج النبات من السماء ليكبر ☀️؟', 'الشمس والمطر', 'الحلوى', 'الحجارة', 'الألعاب', 'الماء والضوء غذاء للنبات!'),
      Q('الفصول', 'في أي فصل تتساقط أوراق كثير من الأشجار 🍂؟', 'الخريف', 'الصيف', 'الربيع', 'الشتاء', 'فصل الأوراق الصفراء والبرتقالية!'),
      Q('الطقس', 'ماذا ينزل من السحاب عندما يكون الجو بارداً جداً ❄️؟', 'الثلج', 'الرمل', 'الدخان', 'الورق', 'ندفات ثلج بيضاء!'),
      Q('الحيوانات', 'أي طائر لا يستطيع الطيران لكنه يسبح بمهارة 🐧؟', 'البطريق', 'النسر', 'الحمامة', 'الببغاء', 'يعيش قرب الجليد!'),
      Q('الجسم', 'ما الأجزاء البيضاء في الفم التي تمضغ الطعام 🦷؟', 'الأسنان', 'الشعر', 'الأظافر', 'الرموش', 'ننظفها بالفرشاة يومياً!'),
      Q('الفضاء', 'ما الذي ينير السماء في النهار ويدفئنا ☀️؟', 'الشمس', 'القمر', 'النيزك', 'السحابة', 'نجمنا القريب المضيء!'),
      Q('المواد', 'أي جسم يطفو بسهولة فوق الماء ⛵؟', 'قارب خشبي', 'حجر ثقيل', 'مفتاح حديدي', 'طوبة', 'الخشب أخف من الماء!'),
      Q('الحيوانات', 'أي حيوان له رقبة طويلة جداً ليأكل أوراق الأشجار 🦒؟', 'الزرافة', 'البطة', 'الضفدع', 'السلحفاة', 'أطول حيوان على اليابسة!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'science_ar', 'age6_7', [
      Q('النباتات', 'أي جزء من النبات يحمل الماء من الجذور إلى الأوراق 🌿؟', 'الساق', 'البذرة', 'البتلة', 'القشرة', 'الساق يرفع النبات ويوصل الماء!'),
      Q('الحيوانات', 'تتحول اليرقة داخل الشرنقة إلى... 🦋', 'فراشة', 'سمكة', 'ضفدع', 'عصفور', 'تحول جميل في الطبيعة!'),
      Q('الحيوانات', 'ينمو الشرغوف (أبو ذنيبة) ليصبح... 🐸', 'ضفدعاً', 'ثعباناً', 'سلحفاة', 'حوتاً', 'يبدأ في الماء ثم يقفز على اليابسة!'),
      Q('المادة', 'عندما يتجمد الماء السائل عند صفر مئوية يصبح...', 'جليداً صلباً', 'بخاراً', 'زيتاً', 'دخاناً', 'يتحول من سائل إلى صلب!'),
      Q('المادة', 'عندما يغلي الماء في الإبريق يتحول إلى...', 'بخار ماء (غاز)', 'ثلج', 'رمل', 'زجاج', 'يرتفع البخار في الهواء!'),
      Q('جسم الإنسان', 'أي عضو يهضم الطعام بعد بلعه؟', 'المعدة', 'الأذن', 'الظفر', 'الرمش', 'تقع في البطن وتهضم الغذاء!'),
      Q('جسم الإنسان', 'أي عضوين يساعدانك على التنفس 🫁؟', 'الرئتان', 'العظام', 'الأذنان', 'الأسنان', 'تمتلئان بالأكسجين!'),
      Q('الحيوانات', 'ماذا نسمي الحيوانات التي تأكل النباتات فقط؟', 'آكلة الأعشاب', 'آكلة اللحوم', 'المفترسة', 'الزواحف', 'مثل البقرة والأرنب والزرافة!'),
      Q('الفضاء', 'كم عدد كواكب مجموعتنا الشمسية 🪐؟', '8 كواكب', '5 كواكب', '12 كوكباً', '3 كواكب', 'من عطارد حتى نبتون!'),
      Q('المواطن', 'أين يعيش الجمل بشكل طبيعي 🐪؟', 'الصحراء', 'القطب المتجمد', 'قاع المحيط', 'الغابات المطيرة', 'سفينة الصحراء!'),
      Q('القوى', 'ما القوة التي تجذب الكرة الساقطة نحو الأرض؟', 'الجاذبية', 'المغناطيس', 'الرياح', 'الكهرباء', 'تبقينا ثابتين على الأرض!'),
      Q('المغناطيس', 'أي جسم ينجذب إلى المغناطيس 🧲؟', 'مسمار حديدي', 'ملعقة بلاستيك', 'قلم خشبي', 'ممحاة مطاط', 'المغناطيس يجذب الحديد والفولاذ!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'science_ar', 'age8_9', [
      Q('النباتات', 'ما العملية التي يصنع بها النبات غذاءه من ضوء الشمس؟', 'البناء الضوئي', 'التبخر', 'الهضم', 'التجمد', 'يمتص الضوء وثاني أكسيد الكربون!'),
      Q('الفضاء', 'أي كوكب يشتهر بحلقاته الجليدية الرائعة 🪐؟', 'زحل', 'عطارد', 'المريخ', 'الزهرة', 'كوكب غازي ذو حلقات!'),
      Q('الفضاء', 'أي كوكب يُلقب بالكوكب الأحمر 🔴؟', 'المريخ', 'المشتري', 'نبتون', 'أورانوس', 'تغطيه تربة حمراء غنية بالحديد!'),
      Q('جسم الإنسان', 'ما العظم الذي يحمي الدماغ داخل الرأس 🧠؟', 'الجمجمة', 'الأضلاع', 'العمود الفقري', 'الفخذ', 'خوذة عظمية طبيعية!'),
      Q('دورة الماء', 'عندما يبرد بخار الماء في السماء ليكوّن السحب يُسمى ذلك...', 'التكثف', 'الانصهار', 'الاحتراق', 'التعرية', 'تحول الغاز إلى قطرات ماء!'),
      Q('الكهرباء', 'أي مادة تُعد موصلاً جيداً للكهرباء ⚡؟', 'سلك النحاس', 'قفاز المطاط', 'مسطرة البلاستيك', 'الخشب الجاف', 'المعادن توصل الكهرباء!'),
      Q('الحيوانات', 'تُصنف الحيتان والدلافين ضمن...', 'الثدييات', 'الأسماك', 'الزواحف', 'البرمائيات', 'تتنفس الهواء بالرئتين وترضع صغارها!'),
      Q('الأرض', 'الصخور المنصهرة التي تخرج من البركان تُسمى... 🌋', 'الحمم البركانية (اللافا)', 'الرخام', 'الأحافير', 'الطباشير', 'ماغما تحت الأرض ولافا خارجها!'),
      Q('الصوت', 'ينشأ الصوت عندما تقوم الأجسام بـ...', 'الاهتزاز', 'الذوبان', 'التجمد', 'الاختفاء', 'اهتزازات تنتقل في الهواء!'),
      Q('الضوء', 'يتكون قوس قزح عندما يمر ضوء الشمس عبر قطرات المطر فـ...', 'يتحلل إلى ألوان الطيف', 'يتجمد', 'يصير أسود', 'يختفي', 'انكسار وتشتت الضوء!'),
      Q('البيئة', 'الفطريات والبكتيريا التي تحلّل الأوراق الميتة لتغذية التربة تُسمى...', 'المحلِّلات', 'المنتِجات', 'الكواكب', 'المعادن', 'تعيد تدوير المواد في الطبيعة!'),
      Q('الصخور', 'بقايا الكائنات القديمة المحفوظة في الصخور تُسمى...', 'الأحافير', 'البلورات', 'النيازك', 'الحصى', 'تخبرنا عن الحياة منذ ملايين السنين!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'science_ar', 'age10_12', [
      Q('الكيمياء', 'ما الصيغة الكيميائية لغاز ثاني أكسيد الكربون؟', 'CO₂', 'H₂O', 'O₂', 'NaCl', 'ذرة كربون وذرتا أكسجين!'),
      Q('الكيمياء', 'أي غاز يشكّل نحو 78% من الغلاف الجوي للأرض؟', 'النيتروجين', 'الأكسجين', 'ثاني أكسيد الكربون', 'الهيليوم', 'أكثر غاز وفرة في الهواء!'),
      Q('الأحياء', 'ما وحدة البناء الأساسية في جميع الكائنات الحية؟', 'الخلية', 'العظم', 'الورقة', 'الوريد', 'كل كائن حي يتكون من خلايا!'),
      Q('الأحياء', 'أي خلايا في الدم تدافع عن الجسم ضد الجراثيم؟', 'كريات الدم البيضاء', 'كريات الدم الحمراء', 'الصفائح', 'خلايا الجلد', 'جنود جهاز المناعة!'),
      Q('الفضاء', 'كم تستغرق الأرض تقريباً لتدور دورة كاملة حول الشمس؟', '365.25 يوماً (سنة)', '24 ساعة', '29 يوماً', '100 يوم', 'سنة شمسية كاملة!'),
      Q('الفيزياء', 'ما وحدة قياس القوة في النظام الدولي؟', 'النيوتن (N)', 'المتر (m)', 'اللتر (L)', 'الثانية (s)', 'سُميت نسبة للعالم إسحاق نيوتن!'),
      Q('الفيزياء', 'الطاقة التي يمتلكها الجسم بسبب حركته تُسمى...', 'طاقة حركية', 'طاقة وضع', 'طاقة كيميائية', 'طاقة نووية', 'مثل كرة تتدحرج بسرعة!'),
      Q('علوم الأرض', 'أي طبقة تقع في مركز كوكب الأرض تماماً؟', 'اللب الداخلي', 'القشرة', 'الوشاح', 'الغلاف الجوي', 'لب حديدي شديد الحرارة!'),
      Q('الكيمياء', 'ما الرمز الكيميائي لعنصر الذهب؟', 'Au', 'Ag', 'Fe', 'Cu', 'من الكلمة اللاتينية Aurum!'),
      Q('الأحياء', 'ما الصبغة الخضراء في أوراق النبات التي تمتص الضوء؟', 'الكلوروفيل (اليخضور)', 'الهيموغلوبين', 'الميلانين', 'الكيراتين', 'تعطي الأوراق لونها الأخضر!'),
      Q('الفلك', 'ما السبب الرئيسي لظاهرة المد والجزر في البحار 🌊؟', 'جاذبية القمر', 'حركة الأسماك', 'الزلازل فقط', 'الغيوم', 'قوة جذب القمر لمياه المحيطات!'),
      Q('الفيزياء', 'لكي يمر التيار الكهربائي في الدارة يجب أن تكون...', 'مغلقة (مسار متصل)', 'مفتوحة', 'مصنوعة من بلاستيك', 'خالية من الأسلاك', 'التيار يحتاج مساراً مغلقاً!')
    ]);

    // --- WORLD_AR (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'world_ar', 'age4_5', [
      Q('كوكبنا', 'ما اسم الكوكب الذي نعيش عليه 🌍؟', 'الأرض', 'المريخ', 'زحل', 'القمر', 'كوكبنا الأزرق والأخضر!'),
      Q('التضاريس', 'أرض عالية جداً تصل قمتها نحو السحاب 🏔️؟', 'الجبل', 'الشارع', 'الحديقة', 'الجسر', 'تغطي الثلوج قمم الجبال العالية!'),
      Q('المياه', 'مساحة ضخمة من الماء المالح تعيش فيها الحيتان 🌊؟', 'المحيط', 'البركة', 'الكوب', 'النافورة', 'أكبر من البحر!'),
      Q('المهن', 'من يطفئ الحرائق وينقذ الناس 🚒؟', 'رجل الإطفاء', 'الخباز', 'الطيار', 'الرسام', 'يقود سيارة الإطفاء الحمراء!'),
      Q('المهن', 'من يقود الطائرة في السماء ✈️؟', 'الطيار', 'الطبيب', 'المزارع', 'النجار', 'يجلس في قمرة القيادة!'),
      Q('الأماكن', 'أين نذهب لاستعارة الكتب وقراءتها بهدوء 📚؟', 'المكتبة', 'المخبز', 'المطار', 'الميناء', 'مكان مليء بالكتب المفيدة!'),
      Q('الاتجاهات', 'من أي جهة تشرق الشمس صباحاً 🌅؟', 'الشرق', 'الغرب', 'الجنوب', 'الشمال', 'الشروق دائماً من الشرق!'),
      Q('المواصلات', 'أي وسيلة نقل تبحر في البحر 🚢؟', 'السفينة', 'القطار', 'الحافلة', 'الدراجة', 'تطفو وتبحر فوق الماء!'),
      Q('الأعلام', 'علم أي دولة يحتوي على دائرة حمراء وسط خلفية بيضاء 🇯🇵؟', 'اليابان', 'البرازيل', 'كندا', 'إيطاليا', 'بلد الشمس المشرقة!'),
      Q('الحيوانات', 'أين يعيش دب الباندا العملاق في الطبيعة 🐼؟', 'الصين', 'مصر', 'إسبانيا', 'كندا', 'يحب أكل نبات الخيزران!'),
      Q('الحيوانات', 'أين يعيش حيوان الكنغر 🦘؟', 'أستراليا', 'فرنسا', 'اليابان', 'النرويج', 'قارة أستراليا!'),
      Q('الطقس', 'ما القوس الملون الذي يظهر بعد المطر مع الشمس 🌈؟', 'قوس قزح', 'الضباب', 'الثلج', 'الرعد', 'سبعة ألوان جميلة!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'world_ar', 'age6_7', [
      Q('القارات', 'كم عدد قارات العالم على كوكب الأرض 🗺️؟', '7 قارات', '3 قارات', '5 قارات', '12 قارة', 'آسيا، إفريقيا، أوروبا، أمريكا ش/ج، أوقيانوسيا، أنتاركتيكا!'),
      Q('العواصم', 'ما عاصمة اليونان 🇬🇷؟', 'أثينا', 'روما', 'مدريد', 'لشبونة', 'موطن الأكروبوليس القديم!'),
      Q('العواصم', 'ما عاصمة إيطاليا 🇮🇹؟', 'روما', 'ميلانو', 'البندقية', 'مدريد', 'تضم مدرج الكولوسيوم!'),
      Q('العواصم', 'ما عاصمة إسبانيا 🇪🇸؟', 'مدريد', 'لشبونة', 'باريس', 'روما', 'تقع في وسط إسبانيا!'),
      Q('المعالم', 'في أي دولة يقع برج إيفل الشهير 🗼؟', 'فرنسا', 'ألمانيا', 'مصر', 'البرازيل', 'يقع في العاصمة باريس!'),
      Q('المعالم', 'في أي دولة يقع تاج محل الشهير 🕌؟', 'الهند', 'إيطاليا', 'اليابان', 'البرازيل', 'تحفة من الرخام الأبيض في أغرا!'),
      Q('المحيطات', 'ما أكبر محيط في العالم 🌊؟', 'المحيط الهادئ', 'المحيط الهندي', 'المحيط المتجمد', 'المحيط الأطلسي', 'يغطي ثلث سطح الأرض!'),
      Q('القارات', 'ما القارة الجليدية في القطب الجنوبي 🐧؟', 'القارة القطبية الجنوبية', 'إفريقيا', 'أوروبا', 'آسيا', 'أبرد مكان على الأرض!'),
      Q('الأعلام', 'علم أي دولة يحمل ورقة قيقب حمراء 🇨🇦؟', 'كندا', 'أمريكا', 'بريطانيا', 'ألمانيا', 'علم أحمر وأبيض شهير!'),
      Q('العواصم', 'ما عاصمة البرتغال 🇵🇹؟', 'لشبونة', 'مدريد', 'روما', 'باريس', 'تقع على ساحل المحيط الأطلسي!'),
      Q('العواصم', 'ما عاصمة الإمارات العربية المتحدة 🇦🇪؟', 'أبو ظبي', 'دبي', 'الشارقة', 'الدوحة', 'عاصمة دولة الإمارات!'),
      Q('البوصلة', 'ما الاتجاه المقابل للشمال 🧭؟', 'الجنوب', 'الشرق', 'الغرب', 'الأعلى', 'الشمال يقابله الجنوب!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'world_ar', 'age8_9', [
      Q('الجغرافيا', 'ما أطول سلسلة جبال على اليابسة 🏔️؟', 'جبال الأنديز', 'جبال الألب', 'البرانس', 'الأورال', 'تمتد على طول أمريكا الجنوبية!'),
      Q('الجغرافيا', 'ما الصحراء الباردة الشهيرة في شمال الصين ومنغوليا 🏜️؟', 'صحراء غوبي', 'الصحراء الكبرى', 'الربع الخالي', 'كالاهاري', 'صحراء تاريخية على طريق الحرير!'),
      Q('الجغرافيا', 'ما أعلى جبل فوق سطح البحر 🏔️؟', 'جبل إيفرست', 'مون بلان', 'كليمنجارو', 'جبل فوجي', 'ارتفاعه 8,849 متراً في الهيمالايا!'),
      Q('العواصم', 'ما عاصمة الأردن 🇯🇴؟', 'عمّان', 'البتراء', 'بيروت', 'دمشق', 'مدينة التلال البيضاء!'),
      Q('العواصم', 'ما عاصمة ألمانيا 🇩🇪؟', 'برلين', 'ميونخ', 'هامبورغ', 'فيينا', 'تضم بوابة براندنبورغ!'),
      Q('العواصم', 'ما عاصمة الأرجنتين 🇦🇷؟', 'بوينس آيرس', 'ليما', 'سانتياغو', 'برازيليا', 'في أمريكا الجنوبية!'),
      Q('العواصم', 'ما عاصمة سويسرا 🇨🇭؟', 'برن', 'زيورخ', 'جنيف', 'فيينا', 'تقع وسط جبال الألب الجميلة!'),
      Q('الأنهار', 'أي نهر في أمريكا الجنوبية يحمل أكبر كمية مياه في العالم؟', 'نهر الأمازون', 'نهر النيل', 'التايمز', 'السين', 'يجري عبر غابات البرازيل!'),
      Q('المعالم', 'في أي دولة عربية تقع مدينة البتراء الوردية 🏛️؟', 'الأردن', 'عُمان', 'تونس', 'اليمن', 'منحوتة في الصخر الوردي!'),
      Q('الخرائط', 'ما الخط الوهمي الذي يقسم الأرض إلى نصف شمالي ونصف جنوبي؟', 'خط الاستواء', 'خط غرينتش', 'مدار السرطان', 'الدائرة القطبية', 'درجة عرضه صفر!'),
      Q('العواصم', 'ما عاصمة دولة الكويت 🇰🇼؟', 'مدينة الكويت', 'المنامة', 'مسقط', 'الدوحة', 'تحمل نفس اسم الدولة!'),
      Q('العواصم', 'ما عاصمة مملكة البحرين 🇧🇭؟', 'المنامة', 'الدوحة', 'مسقط', 'أبو ظبي', 'عاصمة جزيرة البحرين!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'world_ar', 'age10_12', [
      Q('الجغرافيا', 'ما المضيق الذي يفصل بين المغرب وإسبانيا 🌊؟', 'مضيق جبل طارق', 'مضيق هرمز', 'البوسفور', 'مضيق بيرنغ', 'يربط الأطلسي بالمتوسط!'),
      Q('الجغرافيا', 'ما أكثر دولة إفريقية من حيث عدد السكان؟', 'نيجيريا', 'مصر', 'جنوب إفريقيا', 'كينيا', 'يتجاوز سكانها 220 مليوناً!'),
      Q('الجغرافيا', 'أي دولة تقع أراضيها في قارتي أوروبا وآسيا عبر البوسفور؟', 'تركيا', 'إيطاليا', 'بولندا', 'المغرب', 'إسطنبول تمتد على قارتين!'),
      Q('العواصم', 'ما عاصمة كندا 🇨🇦؟', 'أوتاوا', 'تورونتو', 'فانكوفر', 'مونتريال', 'تقع في مقاطعة أونتاريو!'),
      Q('العواصم', 'ما عاصمة كوريا الجنوبية 🇰🇷؟', 'سيول', 'بوسان', 'طوكيو', 'تايبيه', 'تقع على نهر الهان!'),
      Q('التاريخ', 'أي حضارة قديمة بنت مدينة ماتشو بيتشو في البيرو؟', 'حضارة الإنكا', 'الرومان', 'الفايكنغ', 'الإغريق', 'عالياً في جبال الأنديز!'),
      Q('الجغرافيا', 'ما أصغر دولة مستقلة في العالم من حيث المساحة؟', 'الفاتيكان', 'موناكو', 'مالطا', 'البحرين', 'تقع داخل مدينة روما!'),
      Q('الجغرافيا', 'ما البحيرة شديدة الملوحة الواقعة بين الأردن وفلسطين؟', 'البحر الميت', 'البحر الأحمر', 'البحر الأسود', 'بحر قزوين', 'تطفو الأجسام فوقه بسهولة!'),
      Q('المنظمات', 'في أي مدينة يقع المقر الرئيسي للأمم المتحدة؟', 'نيويورك', 'لندن', 'جنيف', 'باريس', 'في الولايات المتحدة!'),
      Q('الجغرافيا', 'أي نهر يجري وسط مدينة بغداد في العراق؟', 'نهر دجلة', 'نهر النيل', 'نهر الدانوب', 'نهر السند', 'توأم نهر الفرات!'),
      Q('الخرائط', 'الخطوط الممتدة من الشمال إلى الجنوب على الخريطة تقيس...', 'خطوط الطول', 'دوائر العرض', 'الارتفاع', 'المناخ', 'تُقاس شرق وغرب غرينتش!'),
      Q('الجغرافيا', 'أي قارة تضم أكبر عدد من الدول؟', 'إفريقيا', 'أوروبا', 'آسيا', 'أمريكا الجنوبية', 'تضم 54 دولة معترفاً بها!')
    ]);

    // --- LOGIC_AR (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'logic_ar', 'age4_5', [
      Q('المختلف', 'أي عنصر لا ينتمي للمجموعة؟ 🍎 🍌 🍇 🚗', '🚗 سيارة', '🍎 تفاحة', '🍌 موزة', '🍇 عنب', 'ثلاثة فواكه وواحدة سيارة!'),
      Q('المختلف', 'أي عنصر لا ينتمي للمجموعة؟ 🐶 🐱 🐰 🪑', '🪑 كرسي', '🐶 كلب', '🐱 قطة', '🐰 أرنب', 'ثلاثة حيوانات!'),
      Q('الأنماط', 'ماذا يأتي بعد ذلك؟ 🔴 🔵 🔴 🔵 ___', '🔴', '🟢', '🟡', '🟣', 'أحمر، أزرق، أحمر، أزرق...'),
      Q('الأنماط', 'ماذا يأتي بعد ذلك؟ ⭐ ⭐ 🌙 ⭐ ⭐ ___', '🌙', '⭐', '☀️', '☁️', 'نجمتان ثم قمر واحد!'),
      Q('الألغاز', 'لي أربع أرجل وسطح مستوٍ وتأكلون الطعام فوقي، من أنا؟', 'الطاولة', 'العصفور', 'السحابة', 'الحذاء', 'توجد في غرفة الطعام!'),
      Q('الألغاز', 'أضيء ليلاً وأتغير من هلال رفيع إلى دائرة كاملة، من أنا؟', 'القمر', 'الشجرة', 'الحافلة', 'الكأس', 'انظر للسماء ليلاً!'),
      Q('الأشكال', 'كم عدد أضلاع المثلث 🔺؟', '3', '4', '5', '2', 'اسمه مثلث من الرقم ثلاثة!'),
      Q('الأشكال', 'أي شكل ليس له أي زاوية أو ركن ⚪؟', 'الدائرة', 'المربع', 'المثلث', 'المستطيل', 'مستديرة تماماً!'),
      Q('المنطق', 'عندما نلبس الجوارب قبل الحذاء، أيهما نلبس أولاً؟', 'الجوارب', 'الحذاء', 'القبعة', 'القفازات', 'الجوارب داخل الحذاء!'),
      Q('العلاقات', 'اليد تلبس القفاز، والقدم تلبس...', 'الحذاء', 'القبعة', 'النظارة', 'الوشاح', 'لحماية القدمين!'),
      Q('الترتيب', 'أي حيوان هو الأصغر حجماً؟ 🐘 🐕 🐜 🐎', '🐜 النملة', '🐘 الفيل', '🐎 الحصان', '🐕 الكلب', 'حشرة صغيرة جداً!'),
      Q('الألوان', 'إذا مزجنا اللون الأصفر والأزرق نحصل على...', 'الأخضر', 'الأحمر', 'الأسود', 'الأبيض', 'أصفر + أزرق = أخضر!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'logic_ar', 'age6_7', [
      Q('المختلف', 'أي عنصر لا ينتمي للمجموعة؟ ✈️ 🚁 🐦 🚢', '🚢 سفينة', '✈️ طائرة', '🚁 مروحية', '🐦 طائر', 'الثلاثة الأخرى تطير في السماء!'),
      Q('الأنماط', 'ما الحرف التالي؟ أ، ب، ت، ث، ___', 'ج', 'ح', 'د', 'ر', 'ترتيب الحروف الهجائية!'),
      Q('الألغاز', 'لها عقارب لا تلسع ووجه لا يبتسم وتخبرنا بالوقت، ما هي؟', 'الساعة', 'الدمية', 'المرآة', 'المروحة', 'تعلق على الحائط أو اليد!'),
      Q('الألغاز', 'كلما جففتُ بها أكثر، صارت مبللة أكثر! ما هي؟', 'المنشفة', 'الكعكة', 'المظلة', 'الكتاب', 'نستخدمها بعد الاستحمام!'),
      Q('المنطق', 'علي أطول من سامي، وسامي أطول من كريم. من الأطول؟', 'علي', 'سامي', 'كريم', 'متساوون', 'علي > سامي > كريم!'),
      Q('الأشكال', 'كم عدد زوايا المستطيل ▭؟', '4', '3', '5', '6', 'أربع زوايا قائمة!'),
      Q('التقويم', 'إذا كان اليوم هو الإثنين، فما يوم غد؟', 'الثلاثاء', 'الأحد', 'الأربعاء', 'الجمعة', 'الإثنين ← الثلاثاء!'),
      Q('التقويم', 'كم يوماً في الأسبوع الواحد؟', '7 أيام', '5 أيام', '10 أيام', '12 يوماً', 'عدّ من الإثنين إلى الأحد!'),
      Q('التشابه', 'العصفور يطير، والسمكة...', 'تسبح', 'تمشي', 'تقفز', 'تتسلق', 'طريقة حركة كل منهما!'),
      Q('التشابه', 'النهار للشمس، والليل لـ...', 'القمر', 'المطر', 'الثلج', 'الرياح', 'ما يضيء السماء!'),
      Q('المنطق', 'صندوق فيه 3 كرات حمراء فقط. إذا سحبت كرة مغمض العينين ستكون حتماً...', 'حمراء', 'زرقاء', 'خضراء', 'صفراء', 'لا يوجد غير الأحمر في الصندوق!'),
      Q('الأرقام', 'ما العدد التالي في النمط؟ 5، 10، 15، 20، ___', '25', '22', '30', '24', 'نضيف 5 في كل مرة!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'logic_ar', 'age8_9', [
      Q('الألغاز', 'لها مفاتيح لا تفتح أقفالاً ومسافة بلا غرفة، ما هي؟', 'لوحة المفاتيح', 'الخزانة', 'السيارة', 'الحقيبة', 'نكتب بها على الحاسوب!'),
      Q('الألغاز', 'فيها مدن وأنهار وطرق، لكن لا يوجد فيها ناس ولا سيارات؟', 'الخريطة', 'الصحراء', 'القطار', 'المسرح', 'خريطة جغرافية!'),
      Q('المنطق', 'في سباق جري، تجاوزتَ المتسابق في المركز الثاني. ما مركزك الآن؟', 'المركز الثاني', 'المركز الأول', 'المركز الثالث', 'المركز الرابع', 'أخذتَ مكان صاحب المركز الثاني!'),
      Q('أنماط الأعداد', 'ما العدد التالي؟ 1، 2، 4، 8، ___', '16', '10', '12', '14', 'كل عدد يتضاعف ×2!'),
      Q('أنماط الأعداد', 'ما العدد التالي؟ 1، 4، 9، 16، ___', '25', '20', '22', '32', 'مربعات الأعداد: 1²، 2²، 3²، 4²، 5²!'),
      Q('الأشكال', 'كم عدد أضلاع الشكل السداسي ⬡؟', '6', '5', '7', '8', 'مثل خلية النحل!'),
      Q('البرمجة', 'في البرمجة، تكرار مجموعة أوامر 5 مرات يُسمى...', 'حلقة تكرار (Loop)', 'خلل', 'صورة', 'خط', 'الحلقة تكرر التعليمات تلقائياً!'),
      Q('البرمجة', 'البحث عن خطأ في برنامج حاسوبي وإصلاحه يُسمى...', 'تصحيح الأخطاء (Debugging)', 'حذف الملف', 'طباعة', 'تلوين', 'إزالة الأخطاء البرمجية!'),
      Q('المنطق', 'كل الورود أزهار، وبعض الأزهار تذبل بسرعة. هل كل الورود تذبل بسرعة حتماً؟', 'ليس بالضرورة', 'نعم دائماً', 'لا تذبل الأزهار', 'الورود ليست أزهاراً', 'العبارة قالت «بعض» فقط!'),
      Q('التقويم', 'كم شهراً ميلادياً في السنة يتكون من 31 يوماً؟', '7 أشهر', '6 أشهر', '5 أشهر', '8 أشهر', 'يناير، مارس، مايو، يوليو، أغسطس، أكتوبر، ديسمبر!'),
      Q('التشابه', 'الطبيب يعمل في المستشفى، والمعلم يعمل في...', 'المدرسة', 'المطار', 'المخبز', 'الورشة', 'علاقة المهنة بالمكان!'),
      Q('الألغاز', 'ما الشيء الذي يتبعك دائماً في الشمس ويختفي في الظلام؟', 'الظل', 'الحقيبة', 'الريح', 'الصدى', 'يظهر عندما يحجب جسمك الضوء!')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'logic_ar', 'age10_12', [
      Q('أنماط الأعداد', 'متتالية فيبوناتشي: 1، 1، 2، 3، 5، 8، ___', '13', '11', '12', '15', 'اجمع العددين السابقين: 5 + 8!'),
      Q('النظام الثنائي', 'في النظام الثنائي (Base 2)، كم يساوي العدد 101 بالعشري؟', '5', '3', '6', '7', '4 + 0 + 1 = 5!'),
      Q('النظام الثنائي', 'كيف يُكتب العدد 6 بالنظام الثنائي؟', '110', '101', '111', '100', '4 + 2 + 0 = 6!'),
      Q('المنطق', 'لدى مزارع 17 خروفاً، هربت كلها إلا 9. كم خروفاً بقي معه؟', '9', '8', '17', '0', 'اقرأ بدقة: «كلها إلا 9»!'),
      Q('المنطق', '3 قطط تصطاد 3 فئران في 3 دقائق. كم تستغرق قطة واحدة لصيد فأر واحد؟', '3 دقائق', 'دقيقة واحدة', '9 دقائق', '6 دقائق', 'كل قطة تعمل في نفس الوقت!'),
      Q('البرمجة', 'تعليمة «إذا / وإلا» (IF / ELSE) في البرمجة تُستخدم لـ...', 'اتخاذ قرار (شرط)', 'تكرار لا نهائي', 'تشغيل صوت', 'رسم صورة', 'تختار مساراً حسب تحقق الشرط!'),
      Q('البرمجة', 'صندوق مسمّى يحفظ قيمة مثل النقاط في اللعبة يُسمى...', 'متغيّر (Variable)', 'كابل', 'شاشة', 'أيقونة', 'قيمته تتغير أثناء اللعب!'),
      Q('الهندسة', 'ما مجموع قياسات الزوايا الداخلية لأي مثلث؟', '180°', '90°', '360°', '270°', 'دائماً 180 درجة!'),
      Q('الألغاز', 'ما الشيء الذي يكبر كلما أخذنا منه أكثر؟', 'الحفرة', 'الكعكة', 'الحصالة', 'البالون', 'كلما أزلت التراب كبرت الحفرة!'),
      Q('الاستنتاج', 'أربعة أصدقاء في صف: أ يسار ب، ج يمين ب، د يمين ج. من الثاني من اليسار؟', 'ب', 'أ', 'ج', 'د', 'الترتيب: أ - ب - ج - د!'),
      Q('المنطق', 'إذا استغرق سلق بيضة واحدة 5 دقائق، فكم يستغرق سلق 4 بيضات معاً في قدر واحد؟', '5 دقائق', '20 دقيقة', '10 دقائق', '4 دقائق', 'تُسلق كلها في نفس الوقت!'),
      Q('التشفير', 'إذا كان أ=1، ب=2، ج=3، فماذا يساوي مجموع (ب + ج)؟', '5', '4', '6', '3', '2 + 3 = 5!')
    ]);

    // --- SCIENCE_FR (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'science_fr', 'age4_5', [
      Q('Animaux', 'Quel animal a un très long cou 🦒 ?', 'La girafe', 'Le lapin', 'La grenouille', 'Le canard', 'Elle mange les feuilles tout en haut !'),
      Q('Animaux', 'Quel animal vit dans l’eau et respire avec des branchies 🐟 ?', 'Le poisson', 'Le chat', 'Le cheval', 'L’aigle', 'Il nage avec ses nageoires !'),
      Q('Les 5 sens', 'Quelle partie du corps sert à SENTIR les fleurs 👃 ?', 'Le nez', 'L’oreille', 'Le genou', 'Le coude', 'L’odorat passe par le nez !'),
      Q('Les 5 sens', 'Quelle partie du corps sert à ENTENDRE la musique 👂 ?', 'Les oreilles', 'Les yeux', 'Les doigts', 'Les pieds', 'L’ouïe !'),
      Q('Nature', 'Que tombe-t-il des nuages quand il fait très froid ❄️ ?', 'La neige', 'Le sable', 'Les feuilles', 'La fumée', 'De jolis flocons blancs !'),
      Q('Plantes', 'De quoi les plantes ont-elles besoin du ciel pour pousser ☀️ ?', 'Soleil et pluie', 'Bonbons', 'Jouets', 'Cailloux', 'Eau et lumière font pousser les plantes !'),
      Q('Animaux', 'Quel insecte fabrique du miel 🍯 ?', 'L’abeille', 'L’araignée', 'Le ver', 'L’escargot', 'Bzz bzz !'),
      Q('Animaux', 'Quel oiseau ne vole pas mais nage super bien 🐧 ?', 'Le manchot', 'L’aigle', 'Le perroquet', 'Le pigeon', 'Il vit sur la banquise !'),
      Q('Saisons', 'En quelle saison les feuilles des arbres deviennent-elles orange et tombent 🍂 ?', 'L’automne', 'L’été', 'Le printemps', 'L’hiver', 'Les feuilles tombent en automne !'),
      Q('Espace', 'Qu’est-ce qui brille fort dans le ciel le JOUR ☀️ ?', 'Le Soleil', 'La Lune', 'Les comètes', 'Les lucioles', 'Il nous donne lumière et chaleur !'),
      Q('Corps', 'Quelles parties blanches dans ta bouche mâchent les aliments 🦷 ?', 'Les dents', 'Les cheveux', 'Les ongles', 'Les cils', 'On les brosse deux fois par jour !'),
      Q('Matières', 'Quel objet flotte facilement sur l’eau ⛵ ?', 'Un bateau en bois', 'Un gros caillou', 'Une clé en fer', 'Une brique', 'Le bois flotte !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'science_fr', 'age6_7', [
      Q('Plantes', 'Quelle partie de la plante transporte l’eau des racines aux feuilles 🌿 ?', 'La tige', 'La graine', 'Le pétale', 'Le fruit', 'Elle soutient aussi la plante !'),
      Q('Animaux', 'Une chenille se transforme en... 🦋', 'Papillon', 'Scarabée', 'Grenouille', 'Poisson', 'Dans une chrysalide !'),
      Q('Animaux', 'Un têtard grandit pour devenir une... 🐸', 'Grenouille', 'Serpent', 'Tortue', 'Baleine', 'D’abord dans l’eau, puis sur terre !'),
      Q('Matière', 'Quand l’eau liquide gèle à 0 °C, elle devient...', 'De la glace solide', 'De la vapeur', 'De la fumée', 'De l’huile', 'État solide !'),
      Q('Matière', 'Quand l’eau bout dans une casserole, elle devient...', 'De la vapeur d’eau', 'Des glaçons', 'De la neige', 'Du sable', 'Un gaz invisible qui monte !'),
      Q('Corps', 'Quel organe pompe le sang dans tout ton corps ❤️ ?', 'Le cœur', 'L’estomac', 'La peau', 'Le genou', 'Il bat jour et nuit !'),
      Q('Corps', 'Quels organes te permettent de respirer 🫁 ?', 'Les poumons', 'Les os', 'Les oreilles', 'Les dents', 'Ils se remplissent d’air !'),
      Q('Animaux', 'Les animaux qui ne mangent QUE des plantes sont des...', 'Herbivores', 'Carnivores', 'Prédateurs', 'Araignées', 'Comme la vache, le lapin et la girafe !'),
      Q('Espace', 'Combien de planètes tournent autour du Soleil 🪐 ?', '8', '5', '12', '3', 'De Mercure à Neptune !'),
      Q('Habitats', 'Où vit naturellement le chameau 🐪 ?', 'Dans le désert', 'Sur la banquise', 'Au fond de l’océan', 'Dans la jungle', 'Il résiste très bien à la sécheresse !'),
      Q('Forces', 'Quelle force attire une balle qui tombe vers la Terre ?', 'La gravité', 'Le magnétisme', 'Le vent', 'L’électricité', 'Elle nous garde les pieds sur Terre !'),
      Q('Aimants', 'Que se passe-t-il quand on approche deux pôles Nord d’aimants 🧲 ?', 'Ils se repoussent', 'Ils fondent', 'Ils s’allument', 'Ils disparaissent', 'Deux pôles identiques se repoussent !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'science_fr', 'age8_9', [
      Q('Plantes', 'Comment s’appelle le processus par lequel les plantes fabriquent leur nourriture grâce au soleil ?', 'La photosynthèse', 'L’évaporation', 'La digestion', 'L’érosion', 'Photo = lumière, synthèse = fabrication !'),
      Q('Espace', 'Quelle planète est célèbre pour ses grands anneaux glacés 🪐 ?', 'Saturne', 'Mercure', 'Mars', 'Vénus', 'Géante gazeuse à anneaux !'),
      Q('Espace', 'Quelle est la planète la plus CHAUDE du Système solaire ?', 'Vénus', 'Mars', 'Neptune', 'Saturne', 'Son atmosphère piège énormément la chaleur !'),
      Q('Corps humain', 'Quel os protège le cerveau dans ta tête 🧠 ?', 'Le crâne', 'Les côtes', 'La colonne', 'Le fémur', 'Un vrai casque naturel !'),
      Q('Cycle de l’eau', 'Quand la vapeur d’eau refroidit dans le ciel pour former des nuages, c’est la...', 'Condensation', 'Fusion', 'Solidification', 'Combustion', 'Passage du gaz aux gouttelettes !'),
      Q('Électricité', 'Quel matériau est un bon conducteur d’électricité ⚡ ?', 'Un fil de cuivre', 'Un gant en caoutchouc', 'Une règle en plastique', 'Du bois sec', 'Les métaux conduisent le courant !'),
      Q('Animaux', 'Quel est le seul mammifère capable de voler vraiment 🦇 ?', 'La chauve-souris', 'L’autruche', 'Le pingouin', 'La tortue', 'Active surtout la nuit !'),
      Q('Terre', 'La roche en fusion qui sort d’un volcan s’appelle... 🌋', 'La lave', 'Le granit', 'Un fossile', 'La craie', 'Magma sous terre, lave dehors !'),
      Q('Son', 'Le son se produit quand un objet...', 'Vibre', 'Fond', 'Gèle', 'Brille', 'Des vibrations qui voyagent dans l’air !'),
      Q('Lumière', 'Un arc-en-ciel apparaît quand la lumière traverse les gouttes de pluie et...', 'Se décompose en couleurs', 'Gèle', 'Devient noire', 'Disparaît', 'Réfraction et dispersion !'),
      Q('Écosystèmes', 'Dans une chaîne alimentaire, les plantes vertes sont les...', 'Producteurs', 'Prédateurs', 'Décomposeurs', 'Charognards', 'Elles produisent la matière organique !'),
      Q('Roches', 'Les traces d’anciens animaux ou plantes conservées dans la pierre sont des...', 'Fossiles', 'Cristaux', 'Galets', 'Météorites', 'Des témoins d’il y a des millions d’années !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'science_fr', 'age10_12', [
      Q('Chimie', 'Quelle est la formule chimique du dioxyde de carbone ?', 'CO₂', 'H₂O', 'O₂', 'NaCl', 'Un carbone + deux oxygènes !'),
      Q('Chimie', 'Quel gaz représente environ 78 % de l’atmosphère terrestre ?', 'L’azote (diazote)', 'L’oxygène', 'Le dioxyde de carbone', 'L’hélium', 'Le gaz le plus abondant dans l’air !'),
      Q('Biologie', 'Quelle est l’unité de base de tous les êtres vivants ?', 'La cellule', 'L’os', 'La feuille', 'La veine', 'Tout organisme vivant est fait de cellules !'),
      Q('Biologie', 'Quelles cellules du sang défendent le corps contre les microbes ?', 'Les globules blancs', 'Les globules rouges', 'Les plaquettes', 'Les cellules de peau', 'Le système immunitaire !'),
      Q('Espace', 'Combien de temps la Terre met-elle pour faire un tour autour du Soleil ?', '365,25 jours (1 an)', '24 heures', '29 jours', '100 jours', 'Une année complète !'),
      Q('Physique', 'Quelle est l’unité internationale de mesure d’une force ?', 'Le newton (N)', 'Le mètre (m)', 'Le litre (L)', 'La seconde (s)', 'En hommage à Isaac Newton !'),
      Q('Physique', 'L’énergie liée au mouvement d’un objet est l’énergie...', 'Cinétique', 'Potentielle', 'Chimique', 'Nucléaire', 'Cinétique = mouvement !'),
      Q('Sciences de la Terre', 'Quelle couche se trouve tout au centre de la Terre ?', 'Le noyau interne', 'La croûte', 'Le manteau', 'L’atmosphère', 'Un cœur brûlant de fer et de nickel !'),
      Q('Chimie', 'Quel est le symbole chimique de l’or ?', 'Au', 'Ag', 'Fe', 'Cu', 'Du latin « Aurum » !'),
      Q('Biologie', 'Quel pigment vert des feuilles capte l’énergie du soleil ?', 'La chlorophylle', 'L’hémoglobine', 'La kératine', 'La mélanine', 'Elle donne leur couleur verte aux feuilles !'),
      Q('Astronomie', 'Qu’est-ce qui provoque principalement les marées des océans 🌊 ?', 'L’attraction de la Lune', 'Les poissons', 'Les séismes seuls', 'Le vent seul', 'La gravité lunaire !'),
      Q('Physique', 'Pour que le courant passe dans un circuit électrique, il doit être...', 'Fermé (boucle complète)', 'Ouvert', 'En plastique', 'Coupé', 'Un chemin continu est indispensable !')
    ]);

    // --- WORLD_FR (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'world_fr', 'age4_5', [
      Q('Planète', 'Comment s’appelle la planète où nous vivons 🌍 ?', 'La Terre', 'Mars', 'Saturne', 'La Lune', 'Notre planète bleue !'),
      Q('Relief', 'Une terre très haute qui touche les nuages est une... 🏔️', 'Montagne', 'Flaque', 'Rue', 'Pont', 'Avec parfois de la neige au sommet !'),
      Q('Eau', 'Une immense étendue d’eau salée où vivent les baleines est un... 🌊', 'Océan', 'Étang', 'Verre', 'Fontaine', 'Plus vaste qu’une mer !'),
      Q('Métiers', 'Qui éteint les incendies et secourt les gens 🚒 ?', 'Le pompier', 'Le boulanger', 'Le pilote', 'Le peintre', 'Il arrive en camion rouge !'),
      Q('Métiers', 'Qui conduit un avion dans le ciel ✈️ ?', 'Le pilote', 'Le dentiste', 'Le chef', 'Le fermier', 'Dans le cockpit !'),
      Q('Lieux', 'Où peut-on emprunter beaucoup de livres à lire 📚 ?', 'La bibliothèque', 'La boulangerie', 'Le zoo', 'L’aéroport', 'Un lieu calme rempli de livres !'),
      Q('Directions', 'Le Soleil se lève à l’... 🌅', 'Est', 'Ouest', 'Sud', 'Nord', 'Toujours à l’Est le matin !'),
      Q('Transports', 'Quel moyen de transport navigue sur la mer 🚢 ?', 'Le bateau', 'Le train', 'Le bus', 'Le vélo', 'Il flotte sur les vagues !'),
      Q('Drapeaux', 'Quel pays a un drapeau blanc avec un grand rond rouge 🇯🇵 ?', 'Le Japon', 'Le Brésil', 'Le Canada', 'L’Italie', 'Le pays du Soleil-Levant !'),
      Q('Animaux', 'Où vit naturellement le panda géant 🐼 ?', 'En Chine', 'En Égypte', 'En Espagne', 'Au Canada', 'Il adore manger du bambou !'),
      Q('Animaux', 'Où vit le kangourou 🦘 ?', 'En Australie', 'En France', 'Au Japon', 'En Norvège', 'Sur l’île-continent !'),
      Q('Météo', 'Quel arc coloré apparaît après la pluie au soleil 🌈 ?', 'Un arc-en-ciel', 'Un nuage', 'Le brouillard', 'La neige', 'Sept belles couleurs !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'world_fr', 'age6_7', [
      Q('Continents', 'Quel est le PLUS GRAND continent de la Terre 🗺️ ?', 'L’Asie', 'L’Europe', 'L’Océanie', 'L’Antarctique', 'Le plus vaste et le plus peuplé !'),
      Q('Capitales', 'Quelle est la capitale de la Grèce 🇬🇷 ?', 'Athènes', 'Rome', 'Madrid', 'Lisbonne', 'Ville antique de l’Acropole !'),
      Q('Capitales', 'Quelle est la capitale de l’Italie 🇮🇹 ?', 'Rome', 'Milan', 'Venise', 'Madrid', 'Ville du Colisée !'),
      Q('Capitales', 'Quelle est la capitale de l’Espagne 🇪🇸 ?', 'Madrid', 'Lisbonne', 'Paris', 'Rome', 'Au centre de l’Espagne !'),
      Q('Monuments', 'Dans quel pays se trouve la tour Eiffel 🗼 ?', 'La France', 'L’Allemagne', 'L’Égypte', 'Le Brésil', 'À Paris !'),
      Q('Monuments', 'Dans quel pays se trouve le Taj Mahal 🕌 ?', 'L’Inde', 'L’Italie', 'Le Japon', 'Le Brésil', 'Célèbre palais de marbre blanc à Agra !'),
      Q('Océans', 'Quel océan sépare l’Europe de l’Amérique du Nord 🌊 ?', 'L’océan Atlantique', 'L’océan Indien', 'L’océan Arctique', 'La mer Rouge', 'Les avions le traversent entre Paris et New York !'),
      Q('Continents', 'Quel continent glacé se trouve au pôle Sud 🐧 ?', 'L’Antarctique', 'L’Afrique', 'L’Europe', 'L’Asie', 'L’endroit le plus froid sur Terre !'),
      Q('Drapeaux', 'Quel pays d’Europe a un drapeau rouge avec une croix blanche au centre 🇨🇭 ?', 'La Suisse', 'L’Italie', 'L’Espagne', 'La Belgique', 'Un drapeau carré très connu !'),
      Q('Capitales', 'Quelle est la capitale du Portugal 🇵🇹 ?', 'Lisbonne', 'Madrid', 'Rome', 'Paris', 'Sur la côte atlantique !'),
      Q('Capitales', 'Quelle est la capitale des Émirats arabes unis 🇦🇪 ?', 'Abou Dabi', 'Dubaï', 'Charjah', 'Doha', 'Capitale des Émirats !'),
      Q('Boussole', 'Quelle direction est opposée au Nord 🧭 ?', 'Le Sud', 'L’Est', 'L’Ouest', 'Le haut', 'Nord face au Sud !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'world_fr', 'age8_9', [
      Q('Géographie', 'Quelle est la plus longue chaîne de montagnes sur terre 🏔️ ?', 'La cordillère des Andes', 'Les Alpes', 'Les Pyrénées', 'L’Oural', 'Tout le long de l’Amérique du Sud !'),
      Q('Géographie', 'Quel grand désert froid s’étend au nord de la Chine et en Mongolie 🏜️ ?', 'Le désert de Gobi', 'Le Sahara', 'Le Kalahari', 'Le désert d’Arabie', 'Sur la route de la Soie !'),
      Q('Géographie', 'Quelle est la plus haute montagne au-dessus de la mer 🏔️ ?', 'Le mont Everest', 'Le mont Blanc', 'Le Kilimandjaro', 'Le mont Fuji', '8 849 m dans l’Himalaya !'),
      Q('Capitales', 'Quelle est la capitale de la Jordanie 🇯🇴 ?', 'Amman', 'Pétra', 'Beyrouth', 'Damas', 'Connue pour ses collines blanches !'),
      Q('Capitales', 'Quelle est la capitale de l’Allemagne 🇩🇪 ?', 'Berlin', 'Munich', 'Hambourg', 'Vienne', 'Ville de la porte de Brandebourg !'),
      Q('Capitales', 'Quelle est la capitale de l’Argentine 🇦🇷 ?', 'Buenos Aires', 'Lima', 'Santiago', 'Brasilia', 'En Amérique du Sud !'),
      Q('Capitales', 'Quelle est la capitale de la Suisse 🇨🇭 ?', 'Berne', 'Zurich', 'Genève', 'Vienne', 'Au cœur des Alpes !'),
      Q('Fleuves', 'Quel fleuve d’Amérique du Sud a le plus grand débit d’eau ?', 'L’Amazone', 'Le Nil', 'La Tamise', 'La Seine', 'Traverse la forêt amazonienne !'),
      Q('Monuments', 'Dans quel pays se trouve la cité rose de Pétra 🏛️ ?', 'La Jordanie', 'Oman', 'La Tunisie', 'La Grèce', 'Taillée dans la roche rose !'),
      Q('Cartes', 'Quelle ligne imaginaire sépare l’hémisphère Nord de l’hémisphère Sud ?', 'L’équateur', 'Le méridien de Greenwich', 'Le tropique', 'Le cercle polaire', '0° de latitude !'),
      Q('Capitales', 'Quelle est la capitale du Koweït 🇰🇼 ?', 'Koweït (Al-Koweït)', 'Manama', 'Mascate', 'Doha', 'Même nom que le pays !'),
      Q('Capitales', 'Quelle est la capitale du sultanat d’Oman 🇴🇲 ?', 'Mascate', 'Salalah', 'Riyad', 'Sanaa', 'Sur le golfe d’Oman !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'world_fr', 'age10_12', [
      Q('Géographie', 'Quel détroit sépare le Maroc de l’Espagne 🌊 ?', 'Le détroit de Gibraltar', 'Le détroit d’Ormuz', 'Le Bosphore', 'Le détroit de Béring', 'Entre l’Atlantique et la Méditerranée !'),
      Q('Géographie', 'Quel pays est le plus peuplé d’Afrique ?', 'Le Nigeria', 'L’Égypte', 'L’Afrique du Sud', 'Le Kenya', 'Plus de 220 millions d’habitants !'),
      Q('Géographie', 'Quel pays s’étend à la fois sur l’Europe et sur l’Asie ?', 'La Turquie', 'L’Italie', 'La Pologne', 'Le Maroc', 'Istanbul chevauche le Bosphore !'),
      Q('Capitales', 'Quelle est la capitale du Mexique 🇲🇽 ?', 'Mexico', 'Cancún', 'Lima', 'Bogota', 'Une des plus grandes villes d’Amérique !'),
      Q('Capitales', 'Quelle est la capitale de la Corée du Sud 🇰🇷 ?', 'Séoul', 'Busan', 'Tokyo', 'Taipei', 'Sur le fleuve Han !'),
      Q('Histoire', 'Quelle civilisation ancienne a bâti le Machu Picchu au Pérou ?', 'Les Incas', 'Les Romains', 'Les Vikings', 'Les Grecs', 'Haut dans les Andes !'),
      Q('Géographie', 'Quel est le plus petit pays indépendant du monde ?', 'Le Vatican', 'Monaco', 'Malte', 'Bahreïn', 'Enclavé dans Rome !'),
      Q('Géographie', 'Quelle mer très salée se trouve entre la Jordanie et la Palestine ?', 'La mer Morte', 'La mer Rouge', 'La mer Noire', 'La mer Caspienne', 'On y flotte sans effort !'),
      Q('Organisations', 'Où se trouve le siège principal de l’ONU ?', 'New York', 'Londres', 'Genève', 'Paris', 'Aux États-Unis !'),
      Q('Géographie', 'Quel fleuve traverse Bagdad en Irak ?', 'Le Tigre', 'Le Nil', 'Le Danube', 'L’Indus', 'Jumeau de l’Euphrate !'),
      Q('Cartes', 'Les lignes allant du pôle Nord au pôle Sud mesurent la...', 'Longitude', 'Latitude', 'Altitude', 'Température', 'À l’est ou à l’ouest de Greenwich !'),
      Q('Géographie', 'Quel continent compte le plus grand nombre de pays ?', 'L’Afrique', 'L’Europe', 'L’Asie', 'L’Amérique du Sud', '54 pays reconnus !')
    ]);

    // --- LOGIC_FR (+48: 12 per tier) ---
    addTo(window.QUEST_BANKS_EXTRA, 'logic_fr', 'age4_5', [
      Q('Intrus', 'Quel est l’intrus ? 🍎 🍌 🍇 🚗', '🚗 Voiture', '🍎 Pomme', '🍌 Banane', '🍇 Raisin', 'Trois sont des fruits !'),
      Q('Intrus', 'Quel est l’intrus ? 🐶 🐱 🐰 🪑', '🪑 Chaise', '🐶 Chien', '🐱 Chat', '🐰 Lapin', 'Trois sont des animaux !'),
      Q('Suites', 'Qu’est-ce qui vient après ? 🔴 🔵 🔴 🔵 ___', '🔴', '🟢', '🟡', '🟣', 'Rouge, Bleu, Rouge, Bleu...'),
      Q('Suites', 'Qu’est-ce qui vient après ? ⭐ ⭐ 🌙 ⭐ ⭐ ___', '🌙', '⭐', '☀️', '☁️', 'Deux étoiles puis une lune !'),
      Q('Devinettes', 'J’ai quatre pieds et un plateau, et on mange dessus. Qui suis-je ?', 'Une table', 'Un oiseau', 'Un nuage', 'Une chaussure', 'Dans la salle à manger !'),
      Q('Devinettes', 'Je brille la nuit et je passe d’un croissant fin à un rond. Qui suis-je ?', 'La Lune', 'Un arbre', 'Un bus', 'Une tasse', 'Regarde le ciel la nuit !'),
      Q('Formes', 'Combien de côtés égaux a un CARRÉ 🟦 ?', '4', '3', '5', '6', 'Quatre côtés identiques !'),
      Q('Formes', 'Quelle forme n’a AUCUN coin ⚪ ?', 'Le cercle', 'Le carré', 'Le triangle', 'Le rectangle', 'Tout rond !'),
      Q('Logique', 'On met ses chaussettes AVANT ses chaussures. Que mets-tu en PREMIER ?', 'Les chaussettes', 'Les chaussures', 'Le chapeau', 'Les gants', 'Les chaussettes vont dedans !'),
      Q('Associations', 'Les mains portent des gants. Les pieds portent des...', 'Chaussures', 'Chapeaux', 'Lunettes', 'Écharpes', 'Pour protéger les pieds !'),
      Q('Tailles', 'Quel animal est le PLUS PETIT ? 🐘 🐕 🐜 🐎', '🐜 La fourmi', '🐘 L’éléphant', '🐎 Le cheval', '🐕 Le chien', 'Un minuscule insecte !'),
      Q('Couleurs', 'En mélangeant du jaune et du bleu, on obtient du...', 'Vert', 'Rouge', 'Noir', 'Blanc', 'Jaune + Bleu = Vert !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'logic_fr', 'age6_7', [
      Q('Intrus', 'Quel est l’intrus ? ✈️ 🚁 🐦 🚢', '🚢 Bateau', '✈️ Avion', '🚁 Hélicoptère', '🐦 Oiseau', 'Les trois autres volent !'),
      Q('Suites', 'Quelle lettre vient après ? A, B, C, D, ___', 'E', 'F', 'G', 'A', 'L’ordre de l’alphabet !'),
      Q('Devinettes', 'J’ai des aiguilles qui ne piquent pas et j’indique l’heure. Qui suis-je ?', 'Une horloge', 'Un ours en peluche', 'Un robot', 'Un miroir', 'Tic-tac !'),
      Q('Devinettes', 'Plus je sèche, plus je deviens mouillée ! Qui suis-je ?', 'Une serviette', 'Un gâteau', 'Un parapluie', 'Un livre', 'Après le bain !'),
      Q('Logique', 'Ali est plus grand que Sam. Sam est plus grand que Léo. Qui est le plus GRAND ?', 'Ali', 'Sam', 'Léo', 'Tous égaux', 'Ali > Sam > Léo !'),
      Q('Formes', 'Combien de sommets a un RECTANGLE ▭ ?', '4', '3', '5', '6', 'Quatre angles droits !'),
      Q('Calendrier', 'Si aujourd’hui c’est lundi, quel jour serons-nous DEMAIN ?', 'Mardi', 'Dimanche', 'Mercredi', 'Vendredi', 'Lundi → Mardi !'),
      Q('Calendrier', 'Combien y a-t-il de jours dans UNE semaine ?', '7', '5', '10', '12', 'Du lundi au dimanche !'),
      Q('Analogies', 'L’oiseau VOLE comme le poisson...', 'NAGE', 'MARCHE', 'SAUTE', 'GRIMPE', 'Façon de se déplacer !'),
      Q('Analogies', 'Le jour est au SOLEIL ce que la nuit est à la...', 'LUNE', 'PLUIE', 'NEIGE', 'TEMPÊTE', 'Dans le ciel !'),
      Q('Logique', 'Une boîte contient uniquement 3 billes rouges. Si tu en pioches une les yeux fermés, elle sera forcément...', 'Rouge', 'Bleue', 'Verte', 'Jaune', 'Il n’y a que des billes rouges !'),
      Q('Nombres', 'Quel nombre complète la suite ? 5, 10, 15, 20, ___', '25', '22', '30', '24', 'On ajoute 5 à chaque fois !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'logic_fr', 'age8_9', [
      Q('Devinettes', 'J’ai des touches sans serrure et une barre espace sans planète. Qui suis-je ?', 'Un clavier', 'Une maison', 'Un coffre', 'Une voiture', 'Pour taper à l’ordinateur !'),
      Q('Devinettes', 'J’ai des villes, des fleuves et des routes, mais aucun habitant. Qui suis-je ?', 'Une carte', 'Un désert', 'Un cinéma', 'Un train', 'Une carte de géographie !'),
      Q('Logique', 'Dans une course, tu doubles le 2e coureur. À quelle place es-tu maintenant ?', '2e place', '1re place', '3e place', '4e place', 'Tu prends la place du 2e !'),
      Q('Suites', 'Quel est le nombre suivant ? 1, 2, 4, 8, ___', '16', '10', '12', '14', 'On double à chaque étape !'),
      Q('Suites', 'Quel est le nombre suivant ? 1, 4, 9, 16, ___', '25', '20', '22', '32', 'Les carrés : 1², 2², 3², 4², 5² !'),
      Q('Formes', 'Combien de faces carrées possède un CUBE 🎲 ?', '6', '4', '8', '12', 'Comme un dé à jouer (1 à 6) !'),
      Q('Programmation', 'En informatique, répéter des instructions 5 fois s’appelle une...', 'Boucle', 'Erreur', 'Pixel', 'Police', 'Une boucle répète l’action !'),
      Q('Programmation', 'Chercher et corriger une erreur dans un programme, c’est...', 'Déboguer', 'Supprimer', 'Imprimer', 'Colorier', 'Enlever un « bug » !'),
      Q('Logique', 'Toutes les roses sont des fleurs. Certaines fleurs fanent vite. Toutes les roses fanent-elles forcément vite ?', 'Pas forcément', 'Oui, toujours', 'Aucune fleur ne fane', 'Les roses ne sont pas des fleurs', 'Seulement « certaines » fleurs !'),
      Q('Calendrier', 'Combien de mois dans l’année comptent 31 jours ?', '7', '6', '5', '8', 'Jan, Mar, Mai, Juil, Août, Oct, Déc !'),
      Q('Analogies', 'Le médecin est à l’HÔPITAL ce que l’enseignant est à l’...', 'ÉCOLE', 'AÉROPORT', 'BOULANGERIE', 'GARAGE', 'Lieu de travail !'),
      Q('Devinettes', 'Je te suis toujours au soleil mais je disparais dans le noir. Qui suis-je ?', 'Ton ombre', 'Ton sac', 'Le vent', 'L’écho', 'Créée quand tu bloques la lumière !')
    ]);
    addTo(window.QUEST_BANKS_EXTRA, 'logic_fr', 'age10_12', [
      Q('Suites', 'Suite de Fibonacci : 1, 1, 2, 3, 5, 8, ___', '13', '11', '12', '15', 'Additionne les deux précédents : 5 + 8 !'),
      Q('Binaire', 'En binaire (base 2), quel nombre décimal correspond à 101 ?', '5', '3', '6', '7', '4 + 0 + 1 = 5 !'),
      Q('Binaire', 'Comment s’écrit le nombre 6 en binaire ?', '110', '101', '111', '100', '4 + 2 + 0 = 6 !'),
      Q('Logique', 'Un berger a 17 moutons. Tous sauf 9 s’enfuient. Combien en RESTE-t-il ?', '9', '8', '17', '0', 'Lis bien : « tous SAUF 9 » !'),
      Q('Logique', '3 chats attrapent 3 souris en 3 minutes. Combien de temps met 1 chat pour 1 souris ?', '3 minutes', '1 minute', '9 minutes', '6 minutes', 'Ils chassent en même temps !'),
      Q('Programmation', 'Un bloc « SI / SINON » (IF / ELSE) sert à faire un...', 'Choix (Condition)', 'Boucle', 'Son', 'Image', 'Selon que la condition est vraie ou fausse !'),
      Q('Programmation', 'Une boîte nommée qui stocke un score en code est une...', 'Variable', 'Câble', 'Écran', 'Icône', 'Sa valeur peut varier !'),
      Q('Géométrie', 'Quelle est la somme des 3 angles intérieurs de N’IMPORTE QUEL triangle ?', '180°', '90°', '360°', '270°', 'Toujours 180 degrés !'),
      Q('Devinettes', 'Qu’est-ce qui grandit plus on lui enlève de matière ?', 'Un trou', 'Un gâteau', 'Une tirelire', 'Un ballon', 'En creusant, on enlève de la terre !'),
      Q('Déduction', 'Quatre amis en rang : A est à gauche de B, C à droite de B, D à droite de C. Qui est 2e depuis la gauche ?', 'B', 'A', 'C', 'D', 'Ordre : A - B - C - D !'),
      Q('Logique', 'S’il faut 5 minutes pour cuire 1 œuf dur, combien de temps pour cuire 4 œufs ensemble ?', '5 minutes', '20 minutes', '10 minutes', '4 minutes', 'Ils cuisent en même temps !'),
      Q('Codage', 'Si A=1, B=2, C=3, combien vaut B + C ?', '5', '4', '6', '3', '2 + 3 = 5 !')
    ]);
  }

  // =========================================================================
  // PART C: ISLAMIC_DATA (EN, AR, FR) — +264 brand-new questions (259 -> 523)
  // =========================================================================
  if (window.ISLAMIC_DATA) {
    // --- ISLAMIC EN (+100: 25 per tier) ---
    addTo(window.ISLAMIC_DATA, 'en', 'age4_5', [
      IQ('quran', 'Quran', '📖 Which language was the Noble Quran revealed in?', 'Arabic', 'French', 'Spanish', 'Japanese', 'We learn Arabic letters to read the Quran!'),
      IQ('quran', 'Quran', '📖 What do we say before starting to recite a Surah?', 'Bismillah', 'Good night', 'Thank you', 'Goodbye', 'In the name of Allah!'),
      IQ('quran', 'Quran', '📖 Which very short Surah begins with "Qul Huwa Allahu Ahad"?', 'Surah Al-Ikhlas', 'Surah Al-Baqarah', 'Surah Yusuf', 'Surah Yasin', 'It teaches that Allah is One!'),
      IQ('quran', 'Quran', '📖 What should we do with our hands before touching the Mushaf?', 'Make Wudu (be clean)', 'Paint them', 'Hide them', 'Clap them', 'We keep clean to respect Allah’s Book!'),
      IQ('hadith', 'Hadith', '🌟 Prophet Muhammad (ﷺ) taught us that smiling at your friend is...', 'A charity (Sadaqah)', 'Silly', 'A game only', 'Nothing', 'A kind smile brings reward from Allah!'),
      IQ('hadith', 'Hadith', '🌟 Which hand did the Prophet (ﷺ) teach us to eat with?', 'The right hand', 'The left hand', 'Neither hand', 'Behind our back', 'Say Bismillah and eat with your right hand!'),
      IQ('hadith', 'Hadith', '🌟 The Prophet (ﷺ) loved being kind to...', 'Animals & people', 'Only cars', 'Only toys', 'Nobody', 'Mercy to every living creature!'),
      IQ('dua', 'Daily Duas', '🤲 What do we say after sneezing?', 'Alhamdulillah', 'SubhanAllah', 'Allahu Akbar', 'InshaAllah', 'Praise be to Allah!'),
      IQ('dua', 'Daily Duas', '🤲 What do we say when we promise to do something later?', 'InshaAllah', 'Bismillah', 'Alhamdulillah', 'JazakAllah', 'If Allah wills!'),
      IQ('dua', 'Daily Duas', '🤲 What do we say when we see something amazing Allah made?', 'SubhanAllah / MashaAllah', 'Goodbye', 'Oops', 'Wait', 'Glory be to Allah!'),
      IQ('dua', 'Daily Duas', '🤲 What do we say to thank someone kindly in Islam?', 'JazakAllah Khair', 'Good morning', 'See you', 'Hello', 'May Allah reward you with goodness!'),
      IQ('aqidah', 'Aqidah', '✨ Who created the Sun, Moon, stars, and all of us?', 'Allah', 'Robots', 'Clouds', 'Mountains', 'Allah is the Creator of everything!'),
      IQ('aqidah', 'Aqidah', '✨ Who is the last and final Messenger of Allah?', 'Prophet Muhammad (ﷺ)', 'A king', 'A sailor', 'A knight', 'Peace and blessings be upon him!'),
      IQ('aqidah', 'Aqidah', '✨ How many Gods do Muslims worship?', 'One — Allah alone', 'Two', 'Three', 'Many', 'La ilaha illallah!'),
      IQ('pray', 'Wudu', '💧 Before we pray Salah, we wash cleanly with water. This is called...', 'Wudu', 'Nap', 'Picnic', 'Drawing', 'Ablution makes us clean for prayer!'),
      IQ('pray', 'How to Pray', '🕌 What is the name of the house where Muslims gather to pray?', 'Masjid (Mosque)', 'Garage', 'Cinema', 'Stadium', 'A peaceful place of worship!'),
      IQ('pray', 'How to Pray', '🕌 What do we say as we begin prayer and raise our hands?', 'Allahu Akbar', 'Alhamdulillah', 'Assalamu Alaikum', 'Ameen', 'Allah is the Greatest!'),
      IQ('pray', 'How to Pray', '🕌 Which prayer do we pray early at dawn before sunrise?', 'Fajr', 'Dhuhr', 'Asr', 'Isha', 'The very first prayer of the day!'),
      IQ('umrah', 'How to Umrah', '🕋 What is the name of the black cube house of Allah in Makkah?', 'The Kaaba', 'The Tower', 'The Pyramid', 'The Castle', 'Muslims face it in every prayer!'),
      IQ('umrah', 'How to Umrah', '💧 What blessed water do visitors drink in Makkah?', 'Zamzam water', 'Lemonade', 'Soda', 'Apple juice', 'A special spring near the Kaaba!'),
      IQ('umrah', 'How to Umrah', '🕋 Walking in circles around the Kaaba is called...', 'Tawaf', 'Sprinting', 'Jumping', 'Swimming', 'Pilgrims walk around 7 times!'),
      IQ('hajj', 'How to Hajj', '⛺ In which holy city does Hajj take place?', 'Makkah', 'London', 'Tokyo', 'Paris', 'The city of the Kaaba!'),
      IQ('hajj', 'How to Hajj', '🐑 Which joyful Eid comes right during Hajj season?', 'Eid al-Adha', 'New Year', 'Spring Day', 'Winter Fest', 'Eid of Sacrifice and sharing!'),
      IQ('manners', 'Manners', '💖 How should a Muslim child speak to Mom and Dad?', 'Kindly and respectfully', 'Shouting loudly', 'Ignoring them', 'Angrily', 'Allah loves kindness to parents!'),
      IQ('manners', 'Ramadan & Manners', '🌙 Which special month do Muslims fast from dawn to sunset?', 'Ramadan', 'January', 'July', 'October', 'The blessed month of Quran and fasting!')
    ]);
    addTo(window.ISLAMIC_DATA, 'en', 'age6_7', [
      IQ('quran', 'Quran', '📖 Which Surah is recited in EVERY rak’ah of every prayer?', 'Surah Al-Fatihah', 'Surah An-Nas', 'Surah Al-Falaq', 'Surah Al-Kawthar', 'The Opening Surah!'),
      IQ('quran', 'Quran', '📖 What is the VERY LAST Surah of the Noble Quran?', 'Surah An-Nas', 'Surah Al-Fatihah', 'Surah Al-Fil', 'Surah Quraysh', 'Surah number 114!'),
      IQ('quran', 'Quran', '📖 Which Surah mentions the army of the Elephant?', 'Surah Al-Fil', 'Surah Al-Asr', 'Surah Al-Ma’un', 'Surah Al-Qadr', 'Al-Fil means the Elephant!'),
      IQ('quran', 'Quran', '📖 Which angel brought the revelation of the Quran to Prophet Muhammad (ﷺ)?', 'Angel Jibril (AS)', 'Angel Mikail', 'Angel Israfil', 'Angel Malik', 'The angel of revelation!'),
      IQ('hadith', 'Hadith', '🌟 Complete the Hadith: "Cleanliness is half of..."', 'Faith (Iman)', 'Sleep', 'Playtime', 'Homework', 'Reported in Sahih Muslim!'),
      IQ('hadith', 'Hadith', '🌟 Prophet Muhammad (ﷺ) said: "The best among you are those who learn the Quran and..."', 'Teach it', 'Hide it', 'Forget it', 'Sell it', 'Reported in Sahih al-Bukhari!'),
      IQ('hadith', 'Hadith', '🌟 According to Hadith, when you enter a house, what greeting should you say?', 'Assalamu Alaikum', 'Hey there', 'Move aside', 'Quiet now', 'Peace be upon you!'),
      IQ('dua', 'Daily Duas', '🤲 What short dua asks Allah for more knowledge?', 'Rabbi zidni ilma', 'Subhana Rabbiyal A’la', 'Sami’Allahu liman hamidah', 'Allahu Akbar', 'My Lord, increase me in knowledge!'),
      IQ('dua', 'Daily Duas', '🤲 Which foot do we step in with when entering the Masjid?', 'The right foot', 'The left foot', 'Both hopping', 'Backwards', 'Right foot entering, left foot exiting!'),
      IQ('dua', 'Daily Duas', '🤲 What do we say when waking up to thank Allah for a new day?', 'Alhamdulillahilladhi ahyana...', 'Bismillah only', 'Astaghfirullah only', 'Ameen', 'Praise Allah who gave us life after sleep!'),
      IQ('dua', 'Daily Duas', '🤲 What do we say to ask Allah for forgiveness?', 'Astaghfirullah', 'MashaAllah', 'JazakAllah', 'InshaAllah', 'I seek forgiveness from Allah!'),
      IQ('aqidah', 'Aqidah', '✨ What is the FIRST Pillar of Islam (declaring faith)?', 'The Shahadah', 'Zakah', 'Hajj', 'Sawm', 'Testifying there is no god but Allah and Muhammad is His Messenger!'),
      IQ('aqidah', 'Aqidah', '✨ Which Prophet built the great Ark by Allah’s command?', 'Prophet Nuh (AS)', 'Prophet Musa (AS)', 'Prophet Yunus (AS)', 'Prophet Dawud (AS)', 'Saved the believers from the flood!'),
      IQ('aqidah', 'Aqidah', '✨ Which Prophet was swallowed by a huge whale and prayed inside it?', 'Prophet Yunus (AS)', 'Prophet Yusuf (AS)', 'Prophet Ibrahim (AS)', 'Prophet Isa (AS)', 'He prayed: La ilaha illa Anta Subhanaka!'),
      IQ('pray', 'Wudu', '💧 How many times do we usually wash our hands, face, and arms in Wudu?', '3 times each', '10 times each', '7 times each', '0 times', 'The complete Sunnah of Wudu is 3 times!'),
      IQ('pray', 'How to Pray', '🕌 How many obligatory (Fard) prayers do Muslims pray each day?', '5 prayers', '2 prayers', '4 prayers', '8 prayers', 'Fajr, Dhuhr, Asr, Maghrib, Isha!'),
      IQ('pray', 'How to Pray', '🕌 What do we say while bowing (Ruku) in prayer?', 'Subhana Rabbiyal Azim', 'Subhana Rabbiyal A’la', 'Assalamu Alaikum', 'Alhamdulillah', 'Glory to my Lord, the Almighty!'),
      IQ('pray', 'How to Pray', '🕌 What do we say while prostrating (Sujud) in prayer?', 'Subhana Rabbiyal A’la', 'Subhana Rabbiyal Azim', 'Bismillah', 'InshaAllah', 'Glory to my Lord, the Most High!'),
      IQ('umrah', 'How to Umrah', '🕋 How many circuits around the Kaaba make one complete Tawaf?', '7 circuits', '3 circuits', '5 circuits', '10 circuits', 'Starting from the Black Stone!'),
      IQ('umrah', 'How to Umrah', '⛰️ Between which two hills do pilgrims walk during Sa’i in Umrah?', 'Safa and Marwah', 'Uhud and Hira', 'Sinai and Nur', 'Arafah and Mina', 'Remembering Hajar (RA) searching for water!'),
      IQ('umrah', 'How to Umrah', '🤍 What is the special simple white garment men wear for Umrah and Hajj?', 'Ihram', 'Suit', 'Coat', 'Uniform', 'Shows everyone is equal before Allah!'),
      IQ('hajj', 'How to Hajj', '📅 In which Islamic lunar month is Hajj performed?', 'Dhul-Hijjah', 'Ramadan', 'Muharram', 'Safar', 'The 12th month of the Hijri calendar!'),
      IQ('hajj', 'How to Hajj', '⛰️ What is the most important day of Hajj when pilgrims stand praying?', 'Day of Arafah', 'Day of Ashura', 'First of Shawwal', 'Middle of Rajab', 'The 9th of Dhul-Hijjah!'),
      IQ('manners', 'Ramadan & Manners', '🌙 Which joyful Eid celebrates the end of the month of Ramadan?', 'Eid al-Fitr', 'Eid al-Adha', 'Ashura', 'Mawlid', 'Celebrated on the 1st of Shawwal!'),
      IQ('manners', 'Manners', '🤝 If you accidentally hurt someone’s feelings, what should you do?', 'Apologize kindly', 'Laugh at them', 'Blame others', 'Run away', 'Saying sorry shows strength and good character!')
    ]);
    addTo(window.ISLAMIC_DATA, 'en', 'age8_9', [
      IQ('quran', 'Quran', '📖 How many total Surahs (chapters) are in the Noble Quran?', '114 Surahs', '99 Surahs', '100 Surahs', '120 Surahs', 'From Al-Fatihah to An-Nas!'),
      IQ('quran', 'Quran', '📖 Which Surah is the LONGEST chapter in the Quran?', 'Surah Al-Baqarah', 'Surah Al-Imran', 'Surah An-Nisa', 'Surah Al-Kahf', '286 verses!'),
      IQ('quran', 'Quran', '📖 Which Surah is the SHORTEST chapter in the Quran (3 verses)?', 'Surah Al-Kawthar', 'Surah Al-Ikhlas', 'Surah Al-Fatihah', 'Surah Al-Falaq', 'Just three short powerful verses!'),
      IQ('quran', 'Quran', '📖 In which cave near Makkah did the first revelation ("Iqra") arrive?', 'Cave of Hira', 'Cave of Thawr', 'Cave of Uhud', 'Cave of Badr', 'On Jabal an-Nur!'),
      IQ('hadith', 'Hadith', '🌟 Complete the Hadith: "None of you truly believes until he loves for his brother..."', 'What he loves for himself', 'Only what is cheap', 'Nothing at all', 'More toys than himself', 'Sahih al-Bukhari & Muslim!'),
      IQ('hadith', 'Hadith', '🌟 Prophet Muhammad (ﷺ) said: "The strong person is not the wrestler, but the one who..."', 'Controls himself when angry', 'Shouts the loudest', 'Runs the fastest', 'Never sleeps', 'Self-control is true strength!'),
      IQ('hadith', 'Hadith', '🌟 Who did the Prophet (ﷺ) mention THREE times when asked who deserves our best companionship?', 'Your mother', 'Your neighbor', 'Your coach', 'Your classmate', 'Then your father fourth!'),
      IQ('dua', 'Daily Duas', '🤲 What is the response when someone sneezes and says "Alhamdulillah"?', 'YarhamukAllah', 'JazakAllah', 'InshaAllah', 'MashaAllah', 'May Allah have mercy on you!'),
      IQ('dua', 'Daily Duas', '🤲 What dua do we recite when starting a journey in a car or plane?', 'Subhanalladhi sakhkhara lana hadha...', 'Rabbi zidni ilma', 'Alhamdulillah after eating', 'Ameen', 'Glory to Him who subjected this transport to us!'),
      IQ('dua', 'Daily Duas', '🤲 Which famous Surah do Muslims recite on Fridays for light and blessing?', 'Surah Al-Kahf', 'Surah Al-Fil', 'Surah Al-Masad', 'Surah Quraysh', 'Recommended every Jumu’ah!'),
      IQ('dua', 'Daily Duas', '🤲 What dua do we say when entering the restroom to seek protection?', 'Allahumma inni a’udhu bika minal khubuthi wal khaba’ith', 'Bismillah ar-Rahman only', 'Allahu Akbar', 'SubhanAllah', 'Enter with the left foot!'),
      IQ('aqidah', 'Aqidah', '✨ How many Articles of Faith (Arkan al-Iman) are there?', '6 Articles', '4 Articles', '5 Articles', '8 Articles', 'Allah, Angels, Books, Messengers, Last Day, Qadr!'),
      IQ('aqidah', 'Aqidah', '✨ Which sacred book was revealed to Prophet Musa (AS)?', 'The Tawrah (Torah)', 'The Zabur', 'The Injil', 'The Quran', 'Revealed to Moses (AS)!'),
      IQ('aqidah', 'Aqidah', '✨ Which Prophet and his son Ismail (AS) raised the foundations of the Kaaba?', 'Prophet Ibrahim (AS)', 'Prophet Yusuf (AS)', 'Prophet Sulayman (AS)', 'Prophet Harun (AS)', 'Father of the Prophets!'),
      IQ('pray', 'How to Pray', '🕌 How many Fard rak’ahs are in Maghrib prayer?', '3 rak’ahs', '2 rak’ahs', '4 rak’ahs', '5 rak’ahs', 'Fajr=2, Dhuhr=4, Asr=4, Maghrib=3, Isha=4!'),
      IQ('pray', 'How to Pray', '🕌 What do we say when rising up from bowing (Ruku)?', 'Sami’Allahu liman hamidah', 'Allahu Akbar', 'Assalamu Alaikum', 'Bismillah', 'Allah hears whoever praises Him!'),
      IQ('pray', 'Wudu', '💧 If no water is available or it is unsafe to use, what dry purification replaces Wudu?', 'Tayammum', 'Ghusl', 'Sujud', 'Tawaf', 'Using clean earth/dust!'),
      IQ('pray', 'How to Pray', '🕌 Which special congregational prayer replaces Dhuhr on Fridays?', 'Salat al-Jumu’ah', 'Salat al-Eid', 'Salat al-Witir', 'Salat al-Duha', 'Includes two short sermons (Khutbah)!'),
      IQ('umrah', 'How to Umrah', '🕋 What is the chant pilgrims recite aloud after entering Ihram?', 'The Talbiyah (Labbayk Allahumma labbayk)', 'The Adhan', 'The Iqamah', 'Only silent reading', 'Here I am, O Allah, here I am!'),
      IQ('umrah', 'How to Umrah', '🕋 What is the final step that ends Ihram after completing Tawaf and Sa’i in Umrah?', 'Shaving or trimming the hair (Halq/Taqsir)', 'Taking a photo', 'Buying souvenirs', 'Washing shoes', 'Men shave/trim; women trim a fingertip length!'),
      IQ('umrah', 'How to Umrah', '📍 What is the boundary line pilgrims must not cross without entering Ihram?', 'The Miqat', 'The Qiblah', 'The Minbar', 'The Mihrab', 'Designated stations around Makkah!'),
      IQ('hajj', 'How to Hajj', '🪨 At which valley do pilgrims throw pebbles at the Jamarat during Hajj?', 'Mina', 'Madinah', 'Jeddah', 'Taif', 'Remembering Prophet Ibrahim (AS) rejecting Shaytan!'),
      IQ('hajj', 'How to Hajj', '🌙 Where do Hajj pilgrims spend the night under the open sky right after leaving Arafah?', 'Muzdalifah', 'Quba', 'Badr', 'Tabuk', 'Between Arafah and Mina!'),
      IQ('manners', 'Ramadan & Manners', '🌙 What is the pre-dawn meal eaten before starting the daily fast in Ramadan?', 'Suhoor', 'Iftar', 'Walimah', 'Aqiqah', 'The Prophet (ﷺ) said there is blessing in Suhoor!'),
      IQ('manners', 'Manners', '💰 Which Pillar of Islam asks able Muslims to give annual charity to the poor?', 'Zakah', 'Salah', 'Sawm', 'Shahadah', 'Purifies wealth and helps those in need!')
    ]);
    addTo(window.ISLAMIC_DATA, 'en', 'age10_12', [
      IQ('quran', 'Quran', '📖 Which single verse in Surah Al-Baqarah (2:255) is the greatest verse in the Quran?', 'Ayat al-Kursi', 'Ayat al-Dayn', 'First verse of Al-Falaq', 'Last verse of Al-Asr', 'The Verse of the Throne!'),
      IQ('quran', 'Quran', '📖 How many Juz (equal parts) is the Noble Quran divided into for easy monthly reading?', '30 Juz', '12 Juz', '20 Juz', '40 Juz', 'One Juz per day of Ramadan!'),
      IQ('quran', 'Quran', '📖 Which Surah is the ONLY Surah in the Quran that does NOT start with Bismillah?', 'Surah At-Tawbah', 'Surah Al-Anfal', 'Surah Al-Mulk', 'Surah Ar-Rahman', 'Surah number 9!'),
      IQ('quran', 'Quran', '📖 Which blessed night in the last ten nights of Ramadan is "better than a thousand months"?', 'Laylat al-Qadr', 'Night of Miraj', 'First night of Rajab', 'Eve of Ashura', 'Mentioned in Surah Al-Qadr (97)!'),
      IQ('hadith', 'Hadith', '🌟 Complete the foundational Hadith: "Actions are judged only by..."', 'Intentions (Niyyat)', 'Speed', 'Cost', 'Popularity', 'First Hadith in Sahih al-Bukhari!'),
      IQ('hadith', 'Hadith', '🌟 Which companion narrated the largest number of Hadiths from the Prophet (ﷺ)?', 'Abu Hurayrah (RA)', 'Bilal ibn Rabah (RA)', 'Khalid ibn Walid (RA)', 'Zayd ibn Harithah (RA)', 'Over 5,000 narrations!'),
      IQ('hadith', 'Hadith', '🌟 What are the two most authentic collections of Hadith called?', 'Sahih al-Bukhari & Sahih Muslim', 'Al-Muwatta & Al-Adab', 'Tafsir & Sirah', 'Fiqh & Usul', 'Known as the Sahihayn!'),
      IQ('dua', 'Daily Duas', '🤲 What is the special prayer of seeking Allah’s guidance when making an important decision?', 'Salat al-Istikharah', 'Salat al-Kusuf', 'Salat al-Istisqa', 'Salat al-Janazah', 'Asking Allah to choose what is best for you!'),
      IQ('dua', 'Daily Duas', '🤲 What is "Sayyid al-Istighfar"?', 'The master supplication for forgiveness', 'A prayer for rain', 'A travel greeting', 'A fasting rule', 'Recommended in the morning and evening!'),
      IQ('dua', 'Daily Duas', '🤲 During which moment in Salah is a servant closest to Allah to make Dua?', 'In Sujud (prostration)', 'While walking to the door', 'After leaving the Masjid', 'Before Wudu', 'Authentic Hadith in Sahih Muslim!'),
      IQ('dua', 'Daily Duas', '🤲 Which comprehensive Quranic dua asks for good in this world AND the Hereafter?', 'Rabbana atina fid-dunya hasanah...', 'Rabbi yassir only', 'Bismillah only', 'SubhanAllah only', 'Surah Al-Baqarah 2:201!'),
      IQ('aqidah', 'Aqidah', '✨ What does "Tawhid" mean in Islamic belief?', 'The absolute Oneness of Allah', 'Charity to neighbors', 'Fasting Mondays', 'Building mosques', 'Core foundation of Islam!'),
      IQ('aqidah', 'Aqidah', '✨ Which Prophet was given the Zabur (Psalms) and could soften iron?', 'Prophet Dawud (AS)', 'Prophet Nuh (AS)', 'Prophet Hud (AS)', 'Prophet Salih (AS)', 'Father of Prophet Sulayman (AS)!'),
      IQ('aqidah', 'Aqidah', '✨ What are the 99 beautiful names of Allah called in Arabic?', 'Al-Asma al-Husna', 'Al-Ahadith al-Qudsiyyah', 'Al-Arkan al-Khamsah', 'Al-Sunan al-Rawatib', 'Such as Ar-Rahman, Ar-Rahim, Al-Malik!'),
      IQ('pray', 'How to Pray', '🕌 What is the brief silent prayer done with 2 prostrations if you forget a part of Salah?', 'Sujud as-Sahw', 'Sujud at-Tilawah', 'Sujud ash-Shukr', 'Tahiyyat al-Masjid', 'Prostration of forgetfulness!'),
      IQ('pray', 'How to Pray', '🕌 What is the special night prayer performed during Ramadan after Isha?', 'Tarawih', 'Duha', 'Ishraq', 'Kusuf', 'Prayed in congregation or at home in Ramadan!'),
      IQ('pray', 'How to Pray', '🕌 Which two prayers may a traveler shorten from 4 rak’ahs to 2 rak’ahs (Qasr)?', 'Dhuhr, Asr, and Isha', 'Fajr and Maghrib', 'Only Fajr', 'Only Maghrib', 'Fajr (2) and Maghrib (3) are never shortened!'),
      IQ('pray', 'Wudu', '💧 Which action is an obligatory (Fard) part of Wudu mentioned in Surah Al-Ma’idah (5:6)?', 'Washing face, arms, wiping head, washing feet', 'Using scented soap', 'Washing shoulders', 'Brushing hair', 'Four core Fard steps of Wudu!'),
      IQ('umrah', 'How to Umrah', '🕋 What are the four main pillars/steps of Umrah in order?', 'Ihram → Tawaf → Sa’i → Halq/Taqsir', 'Tawaf → Arafah → Mina → Sa’i', 'Ihram → Muzdalifah → Tawaf → Wudu', 'Sa’i → Ihram → Tawaf → Eid', 'Start at Miqat, finish by trimming hair!'),
      IQ('umrah', 'How to Umrah', '🕋 Where do pilgrims pray 2 Sunnah rak’ahs right after finishing Tawaf?', 'Behind Maqam Ibrahim', 'Outside Makkah', 'On Mount Arafah', 'In Mina tents', 'The station where Prophet Ibrahim (AS) stood!'),
      IQ('umrah', 'How to Umrah', '🕋 In which direction do pilgrims walk during Tawaf around the Kaaba?', 'Counter-clockwise (Kaaba on the left)', 'Clockwise (Kaaba on the right)', 'Zig-zag', 'Any random direction', 'Starting from the Black Stone corner!'),
      IQ('hajj', 'How to Hajj', '⛺ What are the 3 types of Hajj a pilgrim can choose?', 'Tamattu’, Qiran, and Ifrad', 'Fard, Sunnah, and Nafl', 'Makki, Madani, and Shami', 'Small, Medium, and Large', 'Tamattu’ combines Umrah then Hajj!'),
      IQ('hajj', 'How to Hajj', '🕋 What is the obligatory Tawaf performed on or after the 10th of Dhul-Hijjah during Hajj?', 'Tawaf al-Ifadah', 'Tawaf al-Qudum', 'Tawaf al-Wada', 'Tawaf an-Nafl', 'One of the essential pillars of Hajj!'),
      IQ('manners', 'Ramadan & Manners', '🌙 What special charity is given before Eid al-Fitr prayer so everyone can celebrate?', 'Zakat al-Fitr', 'Kaffarah', 'Waqf', 'Mahr', 'Purifies the fast and feeds those in need!'),
      IQ('manners', 'Manners', '⚖️ In Islam, fulfilling promises and returning things kept in your care is called...', 'Amanah (Trustworthiness)', 'Ghibah', 'Hasad', 'Kibr', 'Prophet Muhammad (ﷺ) was known as Al-Amin!')
    ]);

    // --- ISLAMIC AR (+96: 24 per tier) ---
    addTo(window.ISLAMIC_DATA, 'ar', 'age4_5', [
      IQ('quran', 'القرآن الكريم', '📖 بأي لغة نزل القرآن الكريم؟', 'اللغة العربية', 'الفرنسية', 'الإسبانية', 'اليابانية', 'نتعلم العربية لنقرأ كتاب الله!'),
      IQ('quran', 'القرآن الكريم', '📖 كيف نجلس ونتأدب عندما نسمع تلاوة القرآن؟', 'نستمع وننصت بخشوع', 'نصرخ ونركض', 'نقاطع القارئ', 'نلعب بالكرة', 'وإذا قُرئ القرآن فاستمعوا له وأنصتوا!'),
      IQ('quran', 'القرآن الكريم', '📖 أي سورة قصيرة تبدأ بـ «قُلْ هُوَ اللَّهُ أَحَدٌ»؟', 'سورة الإخلاص', 'سورة البقرة', 'سورة يوسف', 'سورة يس', 'تعلمنا أن الله واحد أحد!'),
      IQ('hadith', 'الحديث النبوي', '🌟 علمنا النبي ﷺ أن الابتسامة في وجه أخيك...', 'صدقة', 'لعبة فقط', 'لا شيء', 'غضب', '«تبسمك في وجه أخيك لك صدقة»!'),
      IQ('hadith', 'الحديث النبوي', '🌟 بأي يد علمنا النبي ﷺ أن نأكل الطعام؟', 'اليد اليمنى', 'اليد اليسرى', 'بدون يدين', 'خلف الظهر', 'سمِّ الله وكل بيمينك!'),
      IQ('hadith', 'الحديث النبوي', '🌟 حثّنا النبي ﷺ على الرحمة بـ...', 'الناس والحيوانات', 'السيارات فقط', 'الألعاب فقط', 'لا أحد', 'الرحمة لكل مخلوق حي!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ماذا نقول عندما نعطس؟', 'الحمد لله', 'سبحان الله', 'الله أكبر', 'إن شاء الله', 'نحمد الله بعد العطاس!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ماذا نقول عندما ننوي فعل شيء في المستقبل؟', 'إن شاء الله', 'بسم الله', 'الحمد لله', 'جزاك الله خيراً', 'كل شيء بمشيئة الله!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ماذا نقول عندما نرى شيئاً جميلاً خلقه الله؟', 'سبحان الله / ما شاء الله', 'مع السلامة', 'انتظر', 'مرحباً', 'نسبّح الله خالق الجمال!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 بماذا نشكر من يساعدنا بدعاء جميل؟', 'جزاك الله خيراً', 'صباح الخير', 'أهلاً', 'إلى الغد', 'أجمل دعاء للشكر!'),
      IQ('aqidah', 'العقيدة', '✨ من الذي خلق الشمس والقمر والنجوم وخلقنا جميعاً؟', 'الله سبحانه وتعالى', 'الغيوم', 'الجبال', 'الروبوتات', 'الله خالق كل شيء!'),
      IQ('aqidah', 'العقيدة', '✨ من هو أول البشر وأبو الأنبياء عليه السلام؟', 'سيدنا آدم عليه السلام', 'ملك من الملائكة', 'بحار', 'شاعر', 'خلقه الله بيديه ونفخ فيه من روحه!'),
      IQ('aqidah', 'العقيدة', '✨ كم إلهاً يعبد المسلمون؟', 'إله واحد هو الله وحده', 'اثنان', 'ثلاثة', 'كثير', 'لا إله إلا الله!'),
      IQ('pray', 'الوضوء', '💧 قبل الصلاة نغسل أعضاءنا بالماء النظيف، ماذا يُسمى ذلك؟', 'الوضوء', 'النوم', 'النزهة', 'الرسم', 'الوضوء طهارة للصلاة!'),
      IQ('pray', 'الصلاة', '🕌 ما اسم بيت الله الذي يجتمع فيه المسلمون للصلاة؟', 'المسجد', 'الملعب', 'المتجر', 'المطار', 'مكان هادئ ومبارك للعبادة!'),
      IQ('pray', 'الصلاة', '🕌 ماذا نقول عند بدء الصلاة ورفع اليدين؟', 'الله أكبر', 'الحمد لله', 'السلام عليكم', 'آمين', 'تُسمى تكبيرة الإحرام!'),
      IQ('pray', 'الصلاة', '🕌 ما اسم الصلاة التي نصليها مبكراً قبل شروق الشمس؟', 'صلاة الفجر', 'صلاة الظهر', 'صلاة العصر', 'صلاة العشاء', 'أول صلاة في اليوم!'),
      IQ('umrah', 'العمرة', '🕋 ما اسم بيت الله الحرام المكعب في مكة المكرمة؟', 'الكعبة المشرفة', 'الهرم', 'البرج', 'القلعة', 'نتجه إليها في كل صلاة!'),
      IQ('umrah', 'العمرة', '💧 ما اسم الماء المبارك الذي نشربه في مكة المكرمة؟', 'ماء زمزم', 'عصير الليمون', 'الحليب', 'الشاي', 'بئر مباركة بجوار الكعبة!'),
      IQ('umrah', 'العمرة', '🕋 الدوران حول الكعبة المشرفة يُسمى...', 'الطواف', 'السباق', 'القفز', 'السباحة', 'نطوف حولها 7 أشواط!'),
      IQ('hajj', 'الحج', '⛺ في أي مدينة مقدسة يؤدي المسلمون فريضة الحج؟', 'مكة المكرمة', 'باريس', 'طوكيو', 'لندن', 'مدينة المسجد الحرام!'),
      IQ('hajj', 'الحج', '🐑 ما العيد السعيد الذي يأتي في موسم الحج؟', 'عيد الأضحى', 'يوم الربيع', 'رأس السنة', 'يوم الشجرة', 'عيد الأضحية ومشاركة الخير!'),
      IQ('manners', 'الصيام والأخلاق', '💖 كيف يجب أن يتحدث الطفل المسلم مع أمه وأبيه؟', 'بلطف واحترام وأدب', 'بصراخ عالٍ', 'بتجاهلهما', 'بغضب', 'بر الوالدين من أعظم الأعمال عند الله!'),
      IQ('manners', 'الصيام والأخلاق', '🌙 ما الشهر المبارك الذي يصوم فيه المسلمون من الفجر إلى المغرب؟', 'شهر رمضان', 'يناير', 'يوليو', 'أكتوبر', 'شهر القرآن والصيام والخير!')
    ]);
    addTo(window.ISLAMIC_DATA, 'ar', 'age6_7', [
      IQ('quran', 'القرآن الكريم', '📖 أي سورة نقرؤها في كل ركعة من كل صلاة؟', 'سورة الفاتحة', 'سورة الناس', 'سورة الفلق', 'سورة الكوثر', 'فاتحة الكتاب وأم القرآن!'),
      IQ('quran', 'القرآن الكريم', '📖 ما هي آخر سورة في المصحف الشريف؟', 'سورة الناس', 'سورة الفاتحة', 'سورة الفيل', 'سورة قريش', 'السورة رقم 114!'),
      IQ('quran', 'القرآن الكريم', '📖 أي سورة تحكي قصة أصحاب الفيل؟', 'سورة الفيل', 'سورة العصر', 'سورة الماعون', 'سورة القدر', 'ألم تر كيف فعل ربك بأصحاب الفيل!'),
      IQ('quran', 'القرآن الكريم', '📖 في أي شهر مبارك بدأ نزول القرآن الكريم؟', 'شهر رمضان', 'شهر صفر', 'شهر شعبان', 'شهر ربيع الآخر', 'شهر رمضان الذي أنزل فيه القرآن!'),
      IQ('hadith', 'الحديث النبوي', '🌟 أكمل الحديث الشريف: «الطُّهور شطرُ...»', 'الإيمان', 'النوم', 'اللعب', 'السفر', 'رواه الإمام مسلم!'),
      IQ('hadith', 'الحديث النبوي', '🌟 قال النبي ﷺ: «الكلمة الطيبة...»', 'صدقة', 'مضيعة وقت', 'سر', 'خطأ', 'الكلام اللطيف يؤجر عليه المسلم!'),
      IQ('hadith', 'الحديث النبوي', '🌟 ما التحية الإسلامية التي نقولها عند دخول البيت؟', 'السلام عليكم ورحمة الله', 'ابتعدوا', 'صمتاً', 'لا شيء', 'تحية السلام والبركة!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ما الدعاء القرآني القصير لطلب زيادة العلم؟', 'ربِّ زدني علماً', 'سبحان ربي الأعلى', 'سمع الله لمن حمده', 'الله أكبر', 'ورد في سورة طه!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 بأي قدم نبدأ عند دخول المسجد؟', 'القدم اليمنى', 'القدم اليسرى', 'بالقفز', 'للخلف', 'نقدم اليمنى دخولاً واليسرى خروجاً!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ماذا نقول لطلب المغفرة من الله تعالى؟', 'أستغفر الله', 'ما شاء الله', 'إن شاء الله', 'جزاك الله خيراً', 'الاستغفار يمحو الذنوب!'),
      IQ('aqidah', 'العقيدة', '✨ ما الركن الأول من أركان الإسلام الخمسة؟', 'شهادة أن لا إله إلا الله وأن محمداً رسول الله', 'الزكاة', 'الحج', 'الصوم', 'الشهادتان هما مفتاح الإسلام!'),
      IQ('aqidah', 'العقيدة', '✨ أي نبي بنى السفينة العظيمة بأمر الله تعالى؟', 'نوح عليه السلام', 'موسى عليه السلام', 'يونس عليه السلام', 'داود عليه السلام', 'نجّاه الله والمؤمنين من الطوفان!'),
      IQ('aqidah', 'العقيدة', '✨ أي نبي ابتلعه الحوت فدعا الله في بطنه ونجّاه؟', 'يونس عليه السلام', 'يوسف عليه السلام', 'إبراهيم عليه السلام', 'عيسى عليه السلام', 'دعا: لا إله إلا أنت سبحانك إني كنت من الظالمين!'),
      IQ('pray', 'الوضوء', '💧 كم مرة يُسنّ غسل اليدين والوجه والذراعين في الوضوء الكامل؟', '3 مرات', '10 مرات', '7 مرات', 'مرة واحدة فقط دائماً', 'السنة الكاملة في الوضوء ثلاثاً ثلاثاً!'),
      IQ('pray', 'الصلاة', '🕌 كم عدد الصلوات المفروضة في اليوم والليلة؟', '5 صلوات', 'صلاتان', '4 صلوات', '8 صلوات', 'الفجر، الظهر، العصر، المغرب، العشاء!'),
      IQ('pray', 'الصلاة', '🕌 ماذا نقول أثناء الركوع في الصلاة؟', 'سبحان ربي العظيم', 'سبحان ربي الأعلى', 'السلام عليكم', 'الحمد لله', 'نسبّح الله العظيم في الركوع!'),
      IQ('pray', 'الصلاة', '🕌 ماذا نقول أثناء السجود في الصلاة؟', 'سبحان ربي الأعلى', 'سبحان ربي العظيم', 'بسم الله', 'إن شاء الله', 'نسبّح الله الأعلى في السجود!'),
      IQ('umrah', 'العمرة', '🕋 كم شوطاً يطوف المعتمر حول الكعبة المشرفة؟', '7 أشواط', '3 أشواط', '5 أشواط', '10 أشواط', 'نبدأ من محاذاة الحجر الأسود!'),
      IQ('umrah', 'العمرة', '⛰️ بين أي جبلين يسعى المسلم في العمرة؟', 'الصفا والمروة', 'أحد وحراء', 'سيناء والنور', 'عرفة ومنى', 'اقتداءً بالسيدة هاجر رضي الله عنها!'),
      IQ('umrah', 'العمرة', '🤍 ما اسم اللباس الأبيض البسيط الذي يرتديه الرجل للعمرة والحج؟', 'الإحرام', 'البدلة', 'المعطف', 'الزي الرياضي', 'يرمز للمساواة والتواضع أمام الله!'),
      IQ('hajj', 'الحج', '📅 في أي شهر هجري تُؤدى فريضة الحج؟', 'ذو الحجة', 'رمضان', 'محرم', 'صفر', 'الشهر الثاني عشر من السنة الهجرية!'),
      IQ('hajj', 'الحج', '⛰️ ما أعظم يوم في الحج يقف فيه الحجاج للدعاء؟', 'يوم عرفة', 'يوم عاشوراء', 'أول شوال', 'منتصف رجب', 'التاسع من ذي الحجة!'),
      IQ('manners', 'الصيام والأخلاق', '🌙 ماذا نسمي الوجبة التي يتناولها الصائم عند غروب الشمس؟', 'الإفطار', 'السحور', 'الغداء', 'الوليمة', 'يُسنّ الإفطار على رطب أو تمر وماء!'),
      IQ('manners', 'الصيام والأخلاق', '🤝 إذا أخطأتَ في حق صديقك دون قصد، فماذا تفعل؟', 'أعتذر منه بلطف', 'أضحك عليه', 'ألوم غيري', 'أهرب', 'الاعتذار شجاعة وحسن خُلق!')
    ]);
    addTo(window.ISLAMIC_DATA, 'ar', 'age8_9', [
      IQ('quran', 'القرآن الكريم', '📖 كم عدد سور القرآن الكريم كاملة؟', '114 سورة', '99 سورة', '100 سورة', '120 سورة', 'من سورة الفاتحة إلى سورة الناس!'),
      IQ('quran', 'القرآن الكريم', '📖 أي سورة تُسمى قلب القرآن الكريم ويقرؤها المسلمون كثيراً؟', 'سورة يس', 'سورة المسد', 'سورة قريش', 'سورة التكاثر', 'سورة مكية عظيمة!'),
      IQ('quran', 'القرآن الكريم', '📖 ما هي أقصر سورة في القرآن الكريم (3 آيات)؟', 'سورة الكوثر', 'سورة الإخلاص', 'سورة الفاتحة', 'سورة الفلق', 'ثلاث آيات قصيرات عظيمات!'),
      IQ('quran', 'القرآن الكريم', '📖 في أي غار بمكة نزل أول وحي «اقرأ» على النبي ﷺ؟', 'غار حراء', 'غار ثور', 'جبل أحد', 'بدر', 'في جبل النور بمكة!'),
      IQ('hadith', 'الحديث النبوي', '🌟 أكمل الحديث: «لا يؤمن أحدكم حتى يحب لأخيه...»', 'ما يحب لنفسه', 'الشيء الرخيص فقط', 'لا شيء', 'ألعاباً أقل', 'متفق عليه (البخاري ومسلم)!'),
      IQ('hadith', 'الحديث النبوي', '🌟 قال النبي ﷺ: «ليس الشديد بالصُّرَعة، إنما الشديد الذي...»', 'يملك نفسه عند الغضب', 'يصرخ بقوة', 'يركض سريعاً', 'لا ينام', 'ضبط النفس هو القوة الحقيقية!'),
      IQ('hadith', 'الحديث النبوي', '🌟 من الذي كرره النبي ﷺ ثلاث مرات عندما سُئل عن أحق الناس بحسن الصحبة؟', 'أمك', 'جارك', 'مدربك', 'زميلك', 'ثم أبوك في الرابعة!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ماذا نقول لمن عطس وقال «الحمد لله»؟', 'يرحمك الله', 'جزاك الله خيراً', 'إن شاء الله', 'ما شاء الله', 'تشميت العاطس من حقوق المسلم!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ما الدعاء الذي نقوله عند ركوب السيارة أو الطائرة للسفر؟', 'سبحان الذي سخّر لنا هذا...', 'ربِّ زدني علماً', 'الحمد لله بعد الأكل', 'آمين', 'دعاء الركوب والسفر!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 أي سورة يُستحب قراءتها يوم الجمعة لنور ما بين الجمعتين؟', 'سورة الكهف', 'سورة الفيل', 'سورة المسد', 'سورة قريش', 'سنة مباركة كل يوم جمعة!'),
      IQ('aqidah', 'العقيدة', '✨ أي نبي أُنزل عليه كتاب الزبور وألان الله له الحديد؟', 'سيدنا داود عليه السلام', 'نوح عليه السلام', 'هود عليه السلام', 'صالح عليه السلام', 'والد النبي سليمان عليهما السلام!'),
      IQ('aqidah', 'العقيدة', '✨ ما الكتاب السماوي الذي أُنزل على سيدنا موسى عليه السلام؟', 'التوراة', 'الزبور', 'الإنجيل', 'القرآن', 'أُنزل على كليم الله موسى عليه السلام!'),
      IQ('aqidah', 'العقيدة', '✨ أي نبي رفع قواعد الكعبة المشرفة مع ابنه إسماعيل عليهما السلام؟', 'إبراهيم عليه السلام', 'يوسف عليه السلام', 'سليمان عليه السلام', 'هارون عليه السلام', 'خليل الرحمن وأبو الأنبياء!'),
      IQ('pray', 'الصلاة', '🕌 كم عدد ركعات صلاة المغرب المفروضة؟', '3 ركعات', 'ركعتان', '4 ركعات', '5 ركعات', 'الفجر 2، الظهر 4، العصر 4، المغرب 3، العشاء 4!'),
      IQ('pray', 'الصلاة', '🕌 ماذا نقول عند الرفع من الركوع في الصلاة؟', 'سمع الله لمن حمده', 'الله أكبر', 'السلام عليكم', 'بسم الله', 'ثم نقول: ربنا ولك الحمد!'),
      IQ('pray', 'الوضوء', '💧 إذا لم يوجد ماء أو تعذر استعماله، ما الطهارة البديلة للوضوء؟', 'التيمم', 'الغسل', 'السجود', 'الطواف', 'باستعمال الصعيد الطيب (التراب الطاهر)!'),
      IQ('pray', 'الصلاة', '🕌 ما الصلاة الجامعة التي تُصلى يوم الجمعة وتسبقها خطبتان؟', 'صلاة الجمعة', 'صلاة العيد', 'صلاة الوتر', 'صلاة الضحى', 'تحل محل الظهر يوم الجمعة!'),
      IQ('umrah', 'العمرة', '🕋 ما النداء الذي يردده المعتمر والحاج بعد الإحرام؟', 'التلبية (لبيك اللهم لبيك)', 'الأذان', 'الإقامة', 'الصمت التام', 'لبيك اللهم لبيك، لبيك لا شريك لك لبيك!'),
      IQ('umrah', 'العمرة', '🕋 ما الخطوة الأخيرة للتحلل من العمرة بعد الطواف والسعي؟', 'الحلق أو التقصير', 'التقاط الصور', 'شراء الهدايا', 'غسل الحذاء', 'للرجل الحلق أو التقصير، وللمرأة تقصير قدر أنملة!'),
      IQ('umrah', 'العمرة', '📍 ما المكان المحدد الذي لا يجوز تجاوزه لمن أراد العمرة أو الحج دون إحرام؟', 'الميقات', 'المحراب', 'المنبر', 'القبلة', 'مواقيت مكانية حددها النبي ﷺ!'),
      IQ('hajj', 'الحج', '🪨 في أي مشعر يرمي الحجاج الجمرات أيام الحج؟', 'مِنى', 'المدينة المنورة', 'جدة', 'الطائف', 'اقتداءً بنبي الله إبراهيم عليه السلام!'),
      IQ('hajj', 'الحج', '🌙 أين يبيت الحجاج ليلة العيد بعد الإفاضة من عرفة؟', 'مزدلفة', 'قباء', 'بدر', 'تبوك', 'تقع بين عرفة ومنى!'),
      IQ('manners', 'الصيام والأخلاق', '🌙 ما الوجبة التي يتناولها المسلم قبل الفجر استعداداً للصيام؟', 'السحور', 'الإفطار', 'الوليمة', 'العقيقة', 'قال ﷺ: «تسحروا فإن في السحور بركة»!'),
      IQ('manners', 'الصيام والأخلاق', '💰 أي ركن من أركان الإسلام يوجب إخراج جزء من المال للفقراء والمحتاجين؟', 'الزكاة', 'الصلاة', 'الصيام', 'الشهادتان', 'تطهر المال وتنشر التكافل!')
    ]);
    addTo(window.ISLAMIC_DATA, 'ar', 'age10_12', [
      IQ('quran', 'القرآن الكريم', '📖 ما أعظم آية في كتاب الله تعالى (في سورة البقرة 255)؟', 'آية الكرسي', 'آية الدين', 'أول آية في الفلق', 'آخر آية في العصر', 'الله لا إله إلا هو الحي القيوم!'),
      IQ('quran', 'القرآن الكريم', '📖 إلى كم جزء ينقسم القرآن الكريم لتسهيل ختمه في شهر؟', '30 جزءاً', '12 جزءاً', '20 جزءاً', '40 جزءاً', 'جزء واحد لكل يوم من رمضان!'),
      IQ('quran', 'القرآن الكريم', '📖 ما السورة الوحيدة في القرآن التي لا تبدأ بالبسملة؟', 'سورة التوبة', 'سورة الأنفال', 'سورة الملك', 'سورة الرحمن', 'السورة التاسعة في المصحف!'),
      IQ('quran', 'القرآن الكريم', '📖 ما أول كلمة نزلت من القرآن الكريم على النبي محمد ﷺ؟', 'اقرأ', 'اكتب', 'سافر', 'احسب', 'في سورة العلق: اقرأ باسم ربك الذي خلق!'),
      IQ('hadith', 'الحديث النبوي', '🌟 أكمل الحديث العظيم: «إنما الأعمال بال...»', 'النيات', 'السرعة', 'التكلفة', 'الشهرة', 'أول حديث في صحيح البخاري!'),
      IQ('hadith', 'الحديث النبوي', '🌟 من هو أكثر الصحابة روايةً للحديث النبوي الشريف؟', 'أبو هريرة رضي الله عنه', 'بلال بن رباح', 'خالد بن الوليد', 'زيد بن حارثة', 'روى أكثر من 5 آلاف حديث!'),
      IQ('hadith', 'الحديث النبوي', '🌟 ما أصح كتابين في الحديث النبوي بعد القرآن الكريم؟', 'صحيح البخاري وصحيح مسلم', 'الموطأ والأدب المفرد', 'التفسير والسيرة', 'الفقه والأصول', 'يُعرفان بالصحيحين!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ما الصلاة التي نطلب بها من الله أن يختار لنا الخير عند الحيرة في أمر مهم؟', 'صلاة الاستخارة', 'صلاة الكسوف', 'صلاة الاستسقاء', 'صلاة الجنازة', 'ركعتان ثم دعاء الاستخارة!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 في أي موضع من الصلاة يكون العبد أقرب ما يكون من ربه فيكثر فيه الدعاء؟', 'في السجود', 'أثناء المشي للباب', 'بعد الخروج من المسجد', 'قبل الوضوء', 'أقرب ما يكون العبد من ربه وهو ساجد!'),
      IQ('dua', 'الأدعية والأذكار', '🤲 ما الدعاء الجامع لخيري الدنيا والآخرة في سورة البقرة؟', 'ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة...', 'ربِّ يسّر فقط', 'بسم الله فقط', 'سبحان الله فقط', 'الآية 201 من سورة البقرة!'),
      IQ('aqidah', 'العقيدة', '✨ ماذا يعني «التوحيد» في العقيدة الإسلامية؟', 'إفراد الله تعالى بالعبادة والربوبية', 'التصدق على الجار', 'صيام يوم الإثنين', 'بناء المساجد', 'هو أصل الإسلام وأساسه!'),
      IQ('aqidah', 'العقيدة', '✨ من هم أولو العزم الخمسة من الرسل عليهم السلام؟', 'نوح وإبراهيم وموسى وعيسى ومحمد ﷺ', 'يوسف وداود ويونس وهود وصالح', 'آدم وإدريس ولوط وأيوب ويحيى', 'هارون وإسماعيل وإسحاق ويعقوب وإلياس', 'أعظم الرسل صبراً وثباتاً!'),
      IQ('aqidah', 'العقيدة', '✨ ماذا نسمي أسماء الله الحسنى التسعة والتسعين؟', 'الأسماء الحسنى', 'الأحاديث القدسية', 'الأركان الخمسة', 'السنن الرواتب', 'مثل الرحمن، الرحيم، الملك، القدوس!'),
      IQ('pray', 'الصلاة', '🕌 ما السجدتان اللتان نسجدهما عند نسيان شيء في الصلاة لجبرها؟', 'سجود السهو', 'سجود التلاوة', 'سجود الشكر', 'تحية المسجد', 'يصحّح النسيان في الصلاة!'),
      IQ('pray', 'الصلاة', '🕌 ما اسم صلاة القيام الخاصة التي تُصلى بعد العشاء في ليالي رمضان؟', 'صلاة التراويح', 'صلاة الضحى', 'صلاة الإشراق', 'صلاة الكسوف', 'سنة رمضانية عظيمة!'),
      IQ('pray', 'الصلاة', '🕌 ما الصلوات التي يجوز للمسافر قصرها من 4 ركعات إلى ركعتين؟', 'الظهر والعصر والعشاء', 'الفجر والمغرب', 'الفجر فقط', 'المغرب فقط', 'الفجر والمغرب لا يُقصران!'),
      IQ('pray', 'الوضوء', '💧 ما فروض الوضوء الأربعة المذكورة في آية الوضوء (المائدة: 6)؟', 'غسل الوجه واليدين للمرفقين ومسح الرأس وغسل الرجلين', 'استعمال الصابون المعطر', 'غسل الكتفين', 'تمشيط الشعر', 'أركان الوضوء الأساسية!'),
      IQ('umrah', 'العمرة', '🕋 ما ترتيب مناسك العمرة الأربعة الرئيسية؟', 'الإحرام ← الطواف ← السعي ← الحلق أو التقصير', 'الطواف ← عرفة ← منى ← السعي', 'الإحرام ← مزدلفة ← الطواف ← الوضوء', 'السعي ← الإحرام ← الطواف ← العيد', 'تبدأ من الميقات وتنتهي بالتقصير!'),
      IQ('umrah', 'العمرة', '🕋 أين يُسنّ للمعتمر أن يصلي ركعتين بعد إتمام الطواف؟', 'خلف مقام إبراهيم', 'خارج مكة', 'فوق جبل عرفة', 'في خيام منى', 'واتخذوا من مقام إبراهيم مصلى!'),
      IQ('umrah', 'العمرة', '🕋 في أي اتجاه يدور الطائف حول الكعبة المشرفة؟', 'عكس عقارب الساعة (الكعبة عن يساره)', 'مع عقارب الساعة', 'بشكل متعرج', 'بأي اتجاه عشوائي', 'يبدأ وينتهي عند الحجر الأسود!'),
      IQ('hajj', 'الحج', '⛺ ما هي أنساك الحج الثلاثة؟', 'التمتع، والقران، والإفراد', 'الفرض والسنة والنافلة', 'المكي والمدني والشامي', 'الصغير والمتوسط والكبير', 'التمتع يجمع العمرة ثم الحج!'),
      IQ('hajj', 'الحج', '🕋 ما اسم الطواف الذي يُعد ركناً أساسياً من أركان الحج يوم العيد وما بعده؟', 'طواف الإفاضة', 'طواف القدوم', 'طواف الوداع', 'طواف النافلة', 'لا يتم الحج إلا به!'),
      IQ('manners', 'الصيام والأخلاق', '🌙 ما الزكاة التي تُخرج قبل صلاة عيد الفطر لإغناء الفقراء يوم العيد؟', 'زكاة الفطر', 'الكفارة', 'الوقف', 'المهر', 'طهرة للصائم وطعمة للمساكين!'),
      IQ('manners', 'الصيام والأخلاق', '⚖️ الوفاء بالعهود وحفظ الودائع وردّها لأصحابها يُسمى في الإسلام...', 'الأمانة', 'الغيبة', 'الحسد', 'الكِبر', 'كان النبي ﷺ يُلقب بالصادق الأمين!')
    ]);

    // --- ISLAMIC FR (+68: 17 per tier) ---
    addTo(window.ISLAMIC_DATA, 'fr', 'age4_5', [
      IQ('quran', 'Coran', '📖 Dans quelle langue le Noble Coran a-t-il été révélé ?', 'En arabe', 'En français', 'En espagnol', 'En japonais', 'Nous apprenons l’arabe pour lire le Coran !'),
      IQ('quran', 'Coran', '📖 Que disons-nous avant de commencer à réciter une sourate ?', 'Bismillah', 'Bonne nuit', 'Au revoir', 'Bonjour', 'Au nom d’Allah !'),
      IQ('hadith', 'Hadith', '🌟 Le Prophète Muhammad (ﷺ) a enseigné que sourire à son frère est...', 'Une aumône (Sadaqa)', 'Inutile', 'Un jeu seulement', 'Interdit', 'Un joli sourire est récompensé par Allah !'),
      IQ('hadith', 'Hadith', '🌟 Avec quelle main le Prophète (ﷺ) nous a-t-il appris à manger ?', 'La main droite', 'La main gauche', 'Sans les mains', 'Derrière le dos', 'Dis Bismillah et mange de la main droite !'),
      IQ('dua', 'Invocations', '🤲 Que disons-nous juste après avoir éternué ?', 'Alhamdulillah', 'SubhanAllah', 'Allahu Akbar', 'InshaAllah', 'Louange à Allah !'),
      IQ('dua', 'Invocations', '🤲 Que disons-nous quand nous prévoyons de faire quelque chose plus tard ?', 'InshaAllah', 'Bismillah', 'Alhamdulillah', 'JazakAllah', 'Si Allah le veut !'),
      IQ('dua', 'Invocations', '🤲 Que disons-nous pour remercier gentiment quelqu’un en islam ?', 'JazakAllah Khair', 'Salut', 'À bientôt', 'Coucou', 'Qu’Allah te récompense en bien !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Qui a créé le Soleil, la Lune, les étoiles et nous tous ?', 'Allah', 'Les robots', 'Les nuages', 'Les montagnes', 'Allah est le Créateur de toute chose !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Qui est le dernier Messager d’Allah ?', 'Le Prophète Muhammad (ﷺ)', 'Un roi', 'Un marin', 'Un chevalier', 'Paix et bénédictions sur lui !'),
      IQ('pray', 'Ablutions', '💧 Comment s’appelle le fait de se laver avec de l’eau propre avant la prière ?', 'Le Wudu (les ablutions)', 'La sieste', 'Le goûter', 'Le dessin', 'On se purifie pour prier !'),
      IQ('pray', 'Prière & Wudu', '🕌 Comment s’appelle la maison d’Allah où les musulmans prient ensemble ?', 'La mosquée (Masjid)', 'Le garage', 'Le stade', 'Le cinéma', 'Un lieu paisible de prière !'),
      IQ('pray', 'Prière & Wudu', '🕌 Quelle prière faisons-nous tôt à l’aube avant le lever du soleil ?', 'Fajr', 'Dhuhr', 'Asr', 'Isha', 'La toute première prière de la journée !'),
      IQ('umrah', 'Omra', '🕋 Comment s’appelle la maison cubique d’Allah à La Mecque ?', 'La Kaaba', 'La pyramide', 'La tour', 'Le château', 'Les musulmans se tournent vers elle pour prier !'),
      IQ('umrah', 'Omra', '💧 Quelle eau bénie boivent les visiteurs à La Mecque ?', 'L’eau de Zamzam', 'De la limonade', 'Du soda', 'Du jus', 'Une source bénie près de la Kaaba !'),
      IQ('hajj', 'Hajj', '⛺ Dans quelle ville sainte se déroule le Hajj ?', 'La Mecque', 'Paris', 'Tokyo', 'Londres', 'La ville de la Kaaba !'),
      IQ('manners', 'Morale', '💖 Comment un enfant musulman doit-il parler à sa maman et son papa ?', 'Avec douceur et respect', 'En criant fort', 'En les ignorant', 'Avec colère', 'Allah aime la bonté envers les parents !'),
      IQ('manners', 'Ramadan & Morale', '🌙 Pendant quel mois béni les musulmans jeûnent-ils de l’aube au coucher du soleil ?', 'Le Ramadan', 'Janvier', 'Juillet', 'Octobre', 'Le mois du Coran et du partage !')
    ]);
    addTo(window.ISLAMIC_DATA, 'fr', 'age6_7', [
      IQ('quran', 'Coran', '📖 Quelle sourate récite-t-on dans CHAQUE rak’a de chaque prière ?', 'Sourate Al-Fatiha', 'Sourate An-Nas', 'Sourate Al-Falaq', 'Sourate Al-Kawthar', 'La sourate d’ouverture !'),
      IQ('quran', 'Coran', '📖 Quelle est la toute DERNIÈRE sourate du Noble Coran ?', 'Sourate An-Nas', 'Sourate Al-Fatiha', 'Sourate Al-Fil', 'Sourate Quraysh', 'La sourate n° 114 !'),
      IQ('quran', 'Coran', '📖 Quel ange a transmis le Coran au Prophète Muhammad (ﷺ) ?', 'L’ange Jibril (AS)', 'Mikail', 'Israfil', 'Malik', 'L’ange de la révélation !'),
      IQ('hadith', 'Hadith', '🌟 Complète le Hadith : « La propreté est la moitié de... »', 'La foi (Iman)', 'Le sommeil', 'La récréation', 'Les vacances', 'Rapporté par Muslim !'),
      IQ('hadith', 'Hadith', '🌟 Le Prophète (ﷺ) a dit : « Le meilleur d’entre vous est celui qui apprend le Coran et... »', 'L’enseigne', 'Le cache', 'L’oublie', 'Le vend', 'Rapporté par Al-Bukhari !'),
      IQ('dua', 'Invocations', '🤲 Quelle courte invocation demande à Allah d’augmenter notre savoir ?', 'Rabbi zidni ilma', 'Subhana Rabbiyal A’la', 'Sami’Allahu liman hamidah', 'Allahu Akbar', 'Ô mon Seigneur, accrois mes connaissances !'),
      IQ('dua', 'Invocations', '🤲 Que disons-nous pour demander pardon à Allah ?', 'Astaghfirullah', 'MashaAllah', 'InshaAllah', 'JazakAllah', 'Je demande pardon à Allah !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Quel est le PREMIER pilier de l’Islam (l’attestation de foi) ?', 'La Shahada', 'La Zakat', 'Le Hajj', 'Le Sawm', 'Attester qu’il n’y a de dieu qu’Allah et que Muhammad est Son Messager !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Quel Prophète a construit la grande Arche sur ordre d’Allah ?', 'Le Prophète Nuh (AS)', 'Musa (AS)', 'Yunus (AS)', 'Dawud (AS)', 'Il a sauvé les croyants du déluge !'),
      IQ('pray', 'Prière & Wudu', '🕌 Combien de prières obligatoires les musulmans accomplissent-ils chaque jour ?', '5 prières', '2 prières', '4 prières', '8 prières', 'Fajr, Dhuhr, Asr, Maghrib, Isha !'),
      IQ('pray', 'Prière & Wudu', '🕌 Que disons-nous en nous inclinant (Ruku) dans la prière ?', 'Subhana Rabbiyal Azim', 'Subhana Rabbiyal A’la', 'Assalamu Alaikum', 'Bismillah', 'Gloire à mon Seigneur, l’Immense !'),
      IQ('pray', 'Prière & Wudu', '🕌 Que disons-nous lors de la prosternation (Sujud) ?', 'Subhana Rabbiyal A’la', 'Subhana Rabbiyal Azim', 'InshaAllah', 'Bismillah', 'Gloire à mon Seigneur, le Très-Haut !'),
      IQ('umrah', 'Omra', '🕋 Combien de tours autour de la Kaaba forment un Tawaf complet ?', '7 tours', '3 tours', '5 tours', '10 tours', 'En commençant à la Pierre Noire !'),
      IQ('umrah', 'Omra', '⛰️ Entre quelles deux collines marche-t-on lors du Sa’i de l’Omra ?', 'Safa et Marwa', 'Uhud et Hira', 'Sinaï et Nur', 'Arafat et Mina', 'En souvenir de Hajar (RA) !'),
      IQ('hajj', 'Hajj', '📅 Pendant quel mois lunaire musulman accomplit-on le Hajj ?', 'Dhul-Hijja', 'Ramadan', 'Muharram', 'Safar', 'Le 12e mois du calendrier hégirien !'),
      IQ('hajj', 'Hajj', '⛰️ Quel est le jour le plus important du Hajj où les pèlerins invoquent Allah ?', 'Le jour d’Arafat', 'Achoura', 'Le 1er Shawwal', 'La mi-Rajab', 'Le 9 Dhul-Hijja !'),
      IQ('manners', 'Ramadan & Morale', '🌙 Comment s’appelle le repas pris au coucher du soleil pour rompre le jeûne ?', 'L’Iftar', 'Le Suhoor', 'Le déjeuner', 'Le goûter', 'Souvent rompu avec des dattes et de l’eau !')
    ]);
    addTo(window.ISLAMIC_DATA, 'fr', 'age8_9', [
      IQ('quran', 'Coran', '📖 Combien de sourates (chapitres) compte le Noble Coran ?', '114 sourates', '99 sourates', '100 sourates', '120 sourates', 'D’Al-Fatiha à An-Nas !'),
      IQ('quran', 'Coran', '📖 Quelle est la plus COURTE sourate du Coran (3 versets) ?', 'Sourate Al-Kawthar', 'Sourate Al-Baqara', 'Sourate Al-Kahf', 'Sourate Yusuf', 'Seulement trois courts versets !'),
      IQ('quran', 'Coran', '📖 Dans quelle grotte près de La Mecque a eu lieu la première révélation (« Iqra ») ?', 'La grotte de Hira', 'La grotte de Thawr', 'Uhud', 'Badr', 'Sur le mont Jabal an-Nur !'),
      IQ('hadith', 'Hadith', '🌟 Complète le Hadith : « Nul d’entre vous ne croit vraiment tant qu’il n’aime pas pour son frère... »', 'Ce qu’il aime pour lui-même', 'Uniquement ce qui ne sert plus', 'Rien du tout', 'Moins de jouets', 'Al-Bukhari et Muslim !'),
      IQ('hadith', 'Hadith', '🌟 Le Prophète (ﷺ) a dit : « Le fort n’est pas celui qui terrasse les gens, mais celui qui... »', 'Se maîtrise lors de la colère', 'Crie le plus fort', 'Court le plus vite', 'Ne dort jamais', 'La maîtrise de soi est la vraie force !'),
      IQ('dua', 'Invocations', '🤲 Que répond-on à quelqu’un qui éternue et dit « Alhamdulillah » ?', 'YarhamukAllah', 'JazakAllah', 'InshaAllah', 'MashaAllah', 'Qu’Allah te fasse miséricorde !'),
      IQ('dua', 'Invocations', '🤲 Quelle sourate est-il recommandé de lire chaque vendredi ?', 'Sourate Al-Kahf', 'Sourate Al-Fil', 'Sourate Al-Masad', 'Sourate Quraysh', 'Une lumière entre les deux vendredis !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Combien y a-t-il de piliers de la Foi (Arkan al-Iman) ?', '6 piliers', '4 piliers', '5 piliers', '8 piliers', 'Allah, Anges, Livres, Messagers, Jour dernier, Destin !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Quel Prophète a élevé les fondations de la Kaaba avec son fils Ismaïl (AS) ?', 'Le Prophète Ibrahim (AS)', 'Yusuf (AS)', 'Sulayman (AS)', 'Harun (AS)', 'L’ami intime d’Allah !'),
      IQ('pray', 'Prière & Wudu', '🕌 Combien de rak’as obligatoires compte la prière du Maghrib ?', '3 rak’as', '2 rak’as', '4 rak’as', '5 rak’as', 'Fajr=2, Dhuhr=4, Asr=4, Maghrib=3, Isha=4 !'),
      IQ('pray', 'Ablutions', '💧 En l’absence d’eau, quelle purification sèche remplace le Wudu ?', 'Le Tayammum', 'Le Ghusl', 'Le Sujud', 'Le Tawaf', 'Avec de la terre ou pierre propre !'),
      IQ('pray', 'Prière & Wudu', '🕌 Quelle prière collective remplace Dhuhr le vendredi ?', 'La prière de Jumu’a', 'L’Aïd', 'Le Witr', 'Le Duha', 'Précédée de deux courts sermons (Khutba) !'),
      IQ('umrah', 'Omra', '🕋 Comment s’appelle l’invocation récitée à voix haute après l’entrée en Ihram ?', 'La Talbiya (Labbayk Allahumma labbayk)', 'L’Adhan', 'L’Iqama', 'Le silence total', 'Me voici, ô Allah, me voici !'),
      IQ('umrah', 'Omra', '🕋 Quelle étape finale clôt l’Omra après le Tawaf et le Sa’i ?', 'Se raser ou couper une mèche de cheveux', 'Prendre une photo', 'Acheter des dattes', 'Laver ses sandales', 'Halq ou Taqsir !'),
      IQ('hajj', 'Hajj', '🪨 Dans quelle vallée les pèlerins lancent-ils les cailloux aux Jamarat ?', 'Mina', 'Médine', 'Djeddah', 'Taëf', 'En souvenir d’Ibrahim (AS) !'),
      IQ('hajj', 'Hajj', '🌙 Où passent les pèlerins la nuit après avoir quitté Arafat ?', 'À Muzdalifa', 'À Quba', 'À Badr', 'À Tabuk', 'Entre Arafat et Mina !'),
      IQ('manners', 'Ramadan & Morale', '🌙 Comment s’appelle le repas pris avant l’aube pour bien jeûner ?', 'Le Suhoor', 'L’Iftar', 'La Walima', 'L’Aqiqa', 'Il y a une bénédiction dans le Suhoor !')
    ]);
    addTo(window.ISLAMIC_DATA, 'fr', 'age10_12', [
      IQ('quran', 'Coran', '📖 Quel verset de la sourate Al-Baqara (2:255) est le plus grand verset du Coran ?', 'Ayat al-Kursi (Verset du Trône)', 'Ayat al-Dayn', '1er verset d’Al-Falaq', 'Dernier verset d’Al-Asr', 'Le célèbre Verset du Trône !'),
      IQ('quran', 'Coran', '📖 Quel est le tout PREMIER mot révélé du Noble Coran ?', 'Iqra (Lis)', 'Écris', 'Marche', 'Compte', 'Début de la sourate Al-Alaq (96) !'),
      IQ('quran', 'Coran', '📖 Quelle est la SEULE sourate du Coran qui ne commence pas par Bismillah ?', 'Sourate At-Tawba', 'Sourate Al-Anfal', 'Sourate Al-Mulk', 'Sourate Ar-Rahman', 'La sourate numéro 9 !'),
      IQ('hadith', 'Hadith', '🌟 Complète le Hadith fondamental : « Les actes ne valent que par... »', 'Les intentions (Niyyat)', 'La vitesse', 'Le prix', 'La célébrité', 'Premier Hadith de Sahih al-Bukhari !'),
      IQ('hadith', 'Hadith', '🌟 Quel compagnon a rapporté le plus grand nombre de Hadiths du Prophète (ﷺ) ?', 'Abou Hourayra (RA)', 'Bilal ibn Rabah (RA)', 'Khalid ibn Walid (RA)', 'Zayd ibn Haritha (RA)', 'Plus de 5 000 récits authentiques !'),
      IQ('dua', 'Invocations', '🤲 Quelle prière fait-on pour demander à Allah de nous guider dans un choix important ?', 'La prière de consultation (Istikhara)', 'La prière de l’éclipse', 'La prière de la pluie', 'La prière funéraire', 'Deux rak’as suivies de l’invocation d’Istikhara !'),
      IQ('dua', 'Invocations', '🤲 À quel moment de la prière le serviteur est-il le plus proche d’Allah pour invoquer ?', 'Pendant la prosternation (Sujud)', 'En sortant de la mosquée', 'Avant le Wudu', 'En marchant dehors', 'Hadith authentique dans Sahih Muslim !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Que signifie le « Tawhid » dans la croyance musulmane ?', 'L’Unicité absolue d’Allah', 'L’aumône au voisin', 'Le jeûne du lundi', 'La construction de mosquées', 'Le fondement central de l’islam !'),
      IQ('aqidah', 'Foi (Aqida)', '✨ Comment appelle-t-on les 99 beaux noms d’Allah ?', 'Al-Asma al-Husna', 'Al-Arkan al-Khamsa', 'Al-Sunan al-Rawatib', 'Al-Ahadith', 'Comme Ar-Rahman, Ar-Rahim, Al-Malik !'),
      IQ('pray', 'Prière & Wudu', '🕌 Comment s’appellent les 2 prosternations effectuées en cas d’oubli dans la prière ?', 'Sujud as-Sahw', 'Sujud at-Tilawa', 'Sujud ash-Shukr', 'Tahiyyat al-Masjid', 'Prosternation de l’oubli !'),
      IQ('pray', 'Prière & Wudu', '🕌 Comment s’appelle la prière nocturne spéciale des nuits de Ramadan ?', 'Tarawih', 'Duha', 'Ishraq', 'Kusuf', 'Priée après Isha durant le Ramadan !'),
      IQ('pray', 'Prière & Wudu', '🕌 Quelles prières le voyageur peut-il raccourcir de 4 à 2 rak’as (Qasr) ?', 'Dhuhr, Asr et Isha', 'Fajr et Maghrib', 'Seulement Fajr', 'Seulement Maghrib', 'Fajr (2) et Maghrib (3) ne changent jamais !'),
      IQ('umrah', 'Omra', '🕋 Dans quel ordre accomplit-on les 4 étapes de l’Omra ?', 'Ihram → Tawaf → Sa’i → Halq/Taqsir', 'Tawaf → Arafat → Mina → Sa’i', 'Ihram → Muzdalifa → Tawaf → Wudu', 'Sa’i → Ihram → Tawaf → Aïd', 'Du Miqat jusqu’à la coupe des cheveux !'),
      IQ('umrah', 'Omra', '🕋 Dans quel sens tourne-t-on autour de la Kaaba pendant le Tawaf ?', 'Sens inverse des aiguilles d’une montre', 'Sens des aiguilles d’une montre', 'En zigzag', 'Au hasard', 'En gardant la Kaaba à sa gauche !'),
      IQ('hajj', 'Hajj', '⛺ Quels sont les 3 types de Hajj existants ?', 'Tamattu’, Qiran et Ifrad', 'Fard, Sunna et Nafl', 'Petit, Moyen et Grand', 'Makki, Madani et Shami', 'Le Tamattu’ combine l’Omra puis le Hajj !'),
      IQ('hajj', 'Hajj', '🕋 Quel Tawaf est un pilier obligatoire du Hajj le 10 Dhul-Hijja ou après ?', 'Tawaf al-Ifada', 'Tawaf al-Qudum', 'Tawaf al-Wada', 'Tawaf Nafl', 'Sans lui, le Hajj n’est pas complet !'),
      IQ('manners', 'Ramadan & Morale', '🌙 Quelle aumône verse-t-on avant la prière de l’Aïd al-Fitr pour aider les plus démunis ?', 'Zakat al-Fitr', 'Kaffara', 'Waqf', 'Mahr', 'Elle purifie le jeûne et nourrit les pauvres !')
    ]);
  }

  // =========================================================================
  // PART D1: SPELLING_BANKS (EN, AR, FR) — +72 unique words (72 -> 144)
  // =========================================================================
  if (window.SPELLING_BANKS) {
    addTo(window.SPELLING_BANKS, 'en', 'age4_5', [
      { word: 'FOX', icon: '🦊', hint: 'A clever orange forest animal!' },
      { word: 'CUP', icon: '🥤', hint: 'You drink milk or water from it!' },
      { word: 'ANT', icon: '🐜', hint: 'A tiny hardworking insect!' },
      { word: 'OWL', icon: '🦉', hint: 'A night bird that says hoo-hoo!' },
      { word: 'PIG', icon: '🐷', hint: 'A pink farm animal!' },
      { word: 'BED', icon: '🛏️', hint: 'Where you sleep peacefully at night!' }
    ]);
    addTo(window.SPELLING_BANKS, 'en', 'age6_7', [
      { word: 'FROG', icon: '🐸', hint: 'A green jumper near the pond!' },
      { word: 'DUCK', icon: '🦆', hint: 'Swims on lakes and says quack!' },
      { word: 'BIRD', icon: '🐦', hint: 'Has wings and sings in trees!' },
      { word: 'BOAT', icon: '⛵', hint: 'Sails smoothly on the water!' },
      { word: 'CAKE', icon: '🎂', hint: 'A sweet birthday treat!' },
      { word: 'CLOUD', icon: '☁️', hint: 'Soft white puff floating in the sky!' }
    ]);
    addTo(window.SPELLING_BANKS, 'en', 'age8_9', [
      { word: 'TIGER', icon: '🐯', hint: 'A big striped wild cat!' },
      { word: 'RIVER', icon: '🏞️', hint: 'Fresh flowing water going to the sea!' },
      { word: 'FOREST', icon: '🌲', hint: 'A huge land covered in tall trees!' },
      { word: 'CASTLE', icon: '🏰', hint: 'A stone fortress with tall towers!' },
      { word: 'ISLAND', icon: '🏝️', hint: 'Land completely surrounded by water!' },
      { word: 'ROCKET', icon: '🚀', hint: 'Blasts astronauts into outer space!' }
    ]);
    addTo(window.SPELLING_BANKS, 'en', 'age10_12', [
      { word: 'DOLPHIN', icon: '🐬', hint: 'A smart, friendly ocean mammal!' },
      { word: 'PYRAMID', icon: '🔺', hint: 'Ancient geometric monument in Egypt!' },
      { word: 'HORIZON', icon: '🌅', hint: 'Where the sky seems to meet the sea!' },
      { word: 'CRYSTAL', icon: '💎', hint: 'A sparkling solid with flat faces!' },
      { word: 'CAPTAIN', icon: '⚓', hint: 'The leader who commands a ship!' },
      { word: 'HARVEST', icon: '🌾', hint: 'Gathering ripe crops from fields!' }
    ]);

    addTo(window.SPELLING_BANKS, 'ar', 'age4_5', [
      { word: 'بطة', icon: '🦆', hint: 'طائر يسبح في البحيرة!' },
      { word: 'جمل', icon: '🐪', hint: 'سفينة الصحراء الصبورة!' },
      { word: 'حوت', icon: '🐋', hint: 'أضخم حيوان في المحيط!' },
      { word: 'دب', icon: '🐻', hint: 'حيوان ضخم يحب العسل!' },
      { word: 'فيل', icon: '🐘', hint: 'له خرطوم طويل وأذنان كبيرتان!' },
      { word: 'ورد', icon: '🌹', hint: 'زهرة جميلة ذات رائحة عطرة!' }
    ]);
    addTo(window.SPELLING_BANKS, 'ar', 'age6_7', [
      { word: 'قلم', icon: '✏️', hint: 'نكتب به الدروس في الدفتر!' },
      { word: 'نهر', icon: '🏞️', hint: 'ماء عذب يجري نحو البحر!' },
      { word: 'جبل', icon: '🏔️', hint: 'أرض مرتفعة جداً نحو السماء!' },
      { word: 'خبز', icon: '🥖', hint: 'طعام أساسي يخبزه الخباز!' },
      { word: 'طير', icon: '🐦', hint: 'له جناحان ويحلق في الجو!' },
      { word: 'غيم', icon: '☁️', hint: 'يسبح في السماء وينزل المطر!' }
    ]);
    addTo(window.SPELLING_BANKS, 'ar', 'age8_9', [
      { word: 'فراشة', icon: '🦋', hint: 'حشرة جميلة بأجنحة ملونة!' },
      { word: 'سحابة', icon: '☁️', hint: 'تجمع قطرات الماء في السماء!' },
      { word: 'جزيرة', icon: '🏝️', hint: 'أرض يحيط بها الماء من كل جهة!' },
      { word: 'قلعة', icon: '🏰', hint: 'بناء تاريخي ضخم محصن!' },
      { word: 'صاروخ', icon: '🚀', hint: 'ينطلق برواد الفضاء نحو الكواكب!' },
      { word: 'زرافة', icon: '🦒', hint: 'أطول حيوان على وجه الأرض!' }
    ]);
    addTo(window.SPELLING_BANKS, 'ar', 'age10_12', [
      { word: 'دلفين', icon: '🐬', hint: 'كائن بحري ذكي ولطيف!' },
      { word: 'تاريخ', icon: '📜', hint: 'علم يدرس أحداث الماضي والحضارات!' },
      { word: 'مهندس', icon: '🏗️', hint: 'يصمم الجسور والمباني والآلات!' },
      { word: 'مستقبل', icon: '🌟', hint: 'الزمن القادم الذي نبنيه بالعلم!' },
      { word: 'شجاعة', icon: '🦁', hint: 'خُلق نبيل يعين على قول الحق!' },
      { word: 'عبقرية', icon: '🧠', hint: 'ذكاء وإبداع استثنائي في التفكير!' }
    ]);

    addTo(window.SPELLING_BANKS, 'fr', 'age4_5', [
      { word: 'LOUP', icon: '🐺', hint: 'Un animal sauvage de la forêt !' },
      { word: 'ROBE', icon: '👗', hint: 'Un joli vêtement !' },
      { word: 'VELO', icon: '🚲', hint: 'On pédale dessus avec deux roues !' },
      { word: 'OURS', icon: '🐻', hint: 'Un gros animal qui aime le miel !' },
      { word: 'COQ', icon: '🐓', hint: 'Il chante cocorico le matin !' },
      { word: 'BOL', icon: '🥣', hint: 'Pour le lait du petit déjeuner !' }
    ]);
    addTo(window.SPELLING_BANKS, 'fr', 'age6_7', [
      { word: 'LAPIN', icon: '🐰', hint: 'Il a de longues oreilles et saute !' },
      { word: 'TIGRE', icon: '🐯', hint: 'Un grand félin rayé !' },
      { word: 'POIRE', icon: '🍐', hint: 'Un fruit doux et juteux !' },
      { word: 'NEIGE', icon: '❄️', hint: 'Elle tombe toute blanche en hiver !' },
      { word: 'ROUGE', icon: '🔴', hint: 'La couleur des fraises !' },
      { word: 'TABLE', icon: '🪑', hint: 'On pose les assiettes dessus !' }
    ]);
    addTo(window.SPELLING_BANKS, 'fr', 'age8_9', [
      { word: 'FUSEE', icon: '🚀', hint: 'Elle décolle vers l’espace !' },
      { word: 'FORET', icon: '🌲', hint: 'Un grand espace rempli d’arbres !' },
      { word: 'RIVIERE', icon: '🏞️', hint: 'Un cours d’eau douce !' },
      { word: 'CHATEAU', icon: '🏰', hint: 'Une grande forteresse ancienne !' },
      { word: 'OISEAU', icon: '🐦', hint: 'Il vole avec ses plumes !' },
      { word: 'CHEVAL', icon: '🐴', hint: 'Un noble animal qui galope !' }
    ]);
    addTo(window.SPELLING_BANKS, 'fr', 'age10_12', [
      { word: 'DAUPHIN', icon: '🐬', hint: 'Un mammifère marin très intelligent !' },
      { word: 'PYRAMIDE', icon: '🔺', hint: 'Monument antique célèbre en Égypte !' },
      { word: 'BOUSSOLE', icon: '🧭', hint: 'Elle indique toujours le Nord !' },
      { word: 'HORIZON', icon: '🌅', hint: 'La ligne où le ciel touche la mer !' },
      { word: 'CRISTAL', icon: '💎', hint: 'Un minéral transparent et brillant !' },
      { word: 'HISTOIRE', icon: '📜', hint: 'L’étude des civilisations passées !' }
    ]);
  }

  // =========================================================================
  // PART D2: STORY_BANKS (EN, AR, FR) — +24 reading stories (24 -> 48)
  // =========================================================================
  if (window.STORY_BANKS) {
    addTo(window.STORY_BANKS, 'en', 'age4_5', [
      { story: '🦆 Pip the yellow duck swam across the blue pond to share three crunchy crackers with his friend Frog.', q: 'What color was Pip the duck?', ans: 'Yellow', opts: ['Yellow', 'Green', 'Purple', 'Black'], hint: 'Look at the very first words!' },
      { story: '🐝 Bella the little bee flew to five pink roses in the sunny garden and carried sweet nectar back to her hive.', q: 'Where did Bella carry the sweet nectar?', ans: 'Back to her hive', opts: ['Back to her hive', 'To the moon', 'Into a shoe', 'Under a car'], hint: 'Check the end of the story!' }
    ]);
    addTo(window.STORY_BANKS, 'en', 'age6_7', [
      { story: '🚲 On Saturday morning, Adam packed two apples and a water bottle in his backpack. He rode his blue bicycle with his father to the park near the lake.', q: 'When did Adam go to the park?', ans: 'Saturday morning', opts: ['Saturday morning', 'Monday night', 'Friday evening', 'Wednesday noon'], hint: 'Look at the first three words!' },
      { story: '🌱 Lina planted four sunflower seeds in small clay pots on her balcony. Every afternoon after school, she watered them gently until green sprouts popped up!', q: 'What kind of seeds did Lina plant?', ans: 'Sunflower seeds', opts: ['Sunflower seeds', 'Apple seeds', 'Pumpkin seeds', 'Cactus seeds'], hint: 'Check the first sentence!' }
    ]);
    addTo(window.STORY_BANKS, 'en', 'age8_9', [
      { story: '🔭 Every Friday night, Karim climbed to the rooftop with his brass telescope. Last week he spotted Jupiter’s four bright moons shining like tiny pearls beside the giant planet.', q: 'What did Karim spot beside Jupiter?', ans: 'Four bright moons', opts: ['Four bright moons', 'A red comet', 'Three rockets', 'A ring of gold'], hint: 'Read the second sentence carefully!' },
      { story: '📚 The school library announced a reading marathon. Maya read a biography about Marie Curie on Tuesday and a book about ocean coral reefs on Thursday, earning a golden bookmark.', q: 'What prize did Maya earn from the marathon?', ans: 'A golden bookmark', opts: ['A golden bookmark', 'A new bicycle', 'A telescope', 'A paint set'], hint: 'Look at the end of the paragraph!' }
    ]);
    addTo(window.STORY_BANKS, 'en', 'age10_12', [
      { story: '🧭 In the 14th century, the Moroccan explorer Ibn Battuta set out from Tangier at age 21. Over nearly thirty years, he traveled more than 117,000 kilometers across Africa, the Middle East, India, and China, dictating his observations in a famous travel book called the Rihla.', q: 'From which city did Ibn Battuta begin his famous journey?', ans: 'Tangier', opts: ['Tangier', 'Baghdad', 'Cairo', 'Samarkand'], hint: 'Check the first sentence!' },
      { story: '☀️ Solar panels convert sunlight directly into electricity using photovoltaic cells made mostly of silicon. Unlike coal or oil, solar energy produces no smoke while generating power, making it a key renewable resource for sunny countries.', q: 'What material are most photovoltaic solar cells made of?', ans: 'Silicon', opts: ['Silicon', 'Coal', 'Wood', 'Salt'], hint: 'Read the first sentence closely!' }
    ]);

    addTo(window.STORY_BANKS, 'ar', 'age4_5', [
      { story: '🦆 سبحت البطة الصفراء «لولو» في البحيرة الزرقاء لتتشارك ثلاث قطع بسكويت مع صديقها الضفدع الصغير.', q: 'ما لون البطة لولو؟', ans: 'صفراء', opts: ['صفراء', 'خضراء', 'بنفسجية', 'سوداء'], hint: 'انظر إلى بداية القصة!' },
      { story: '🐝 طارت النحلة النشيطة إلى خمس وردات وردية في الحديقة المشمسة، ثم حملت الرحيق الحلو عائدة إلى خليتها.', q: 'إلى أين حملت النحلة الرحيق الحلو؟', ans: 'إلى خليتها', opts: ['إلى خليتها', 'إلى القمر', 'إلى الحذاء', 'إلى البحر'], hint: 'اقرأ نهاية الجملة!' }
    ]);
    addTo(window.STORY_BANKS, 'ar', 'age6_7', [
      { story: '🚲 في صباح يوم السبت، وضع آدم تفاحتين وزجاجة ماء في حقيبته، ثم ركب دراجته الزرقاء مع والده إلى الحديقة القريبة من البحيرة.', q: 'متى ذهب آدم إلى الحديقة؟', ans: 'صباح يوم السبت', opts: ['صباح يوم السبت', 'مساء الإثنين', 'ليل الجمعة', 'ظهر الأربعاء'], hint: 'انظر أول كلمات القصة!' },
      { story: '🌱 زرعت لينا أربع بذور دوار الشمس في أُصُص فخارية صغيرة على الشرفة، وكانت تسقيها بلطف كل عصر حتى نبتت البراعم الخضراء!', q: 'ما نوع البذور التي زرعتها لينا؟', ans: 'بذور دوار الشمس', opts: ['بذور دوار الشمس', 'بذور التفاح', 'بذور اليقطين', 'بذور القمح'], hint: 'راجع الجملة الأولى!' }
    ]);
    addTo(window.STORY_BANKS, 'ar', 'age8_9', [
      { story: '🔭 كل ليلة جمعة يصعد كريم إلى السطح ومعه تلسكوبه النحاسي. وفي الأسبوع الماضي رصد أربعة أقمار لامعة تدور حول كوكب المشتري العملاق كأنها لآلئ صغيرة.', q: 'ماذا رصد كريم بجانب كوكب المشتري؟', ans: 'أربعة أقمار لامعة', opts: ['أربعة أقمار لامعة', 'مذنباً أحمر', 'ثلاثة صواريخ', 'حلقة ذهبية'], hint: 'اقرأ الجملة الثانية بدقة!' },
      { story: '📚 أعلنت مكتبة المدرسة عن مسابقة قراءة. قرأت مريم كتاباً عن العالم ابن الهيثم يوم الثلاثاء وكتاباً عن الشعاب المرجانية يوم الخميس، ففازت بفاصل كتب ذهبي.', q: 'ما الجائزة التي فازت بها مريم؟', ans: 'فاصل كتب ذهبي', opts: ['فاصل كتب ذهبي', 'دراجة جديدة', 'تلسكوب', 'علبة ألوان'], hint: 'انظر إلى آخر القصة!' }
    ]);
    addTo(window.STORY_BANKS, 'ar', 'age10_12', [
      { story: '🧭 في القرن الرابع عشر الميلادي انطلق الرحالة المغربي ابن بطوطة من مدينة طنجة وهو في الحادية والعشرين من عمره. وخلال نحو ثلاثين عاماً قطع أكثر من 117 ألف كيلومتر عبر إفريقيا والشرق الأوسط والهند والصين، ودوّن مشاهداته في كتابه الشهير «الرحلة».', q: 'من أي مدينة انطلق ابن بطوطة في رحلته الشهيرة؟', ans: 'طنجة', opts: ['طنجة', 'بغداد', 'القاهرة', 'سمرقند'], hint: 'اقرأ السطر الأول!' },
      { story: '☀️ تحوّل الألواح الشمسية ضوء الشمس مباشرة إلى كهرباء عبر خلايا كهروضوئية تُصنع غالباً من عنصر السيليكون. وعلى عكس الفحم والنفط، لا تُصدر الطاقة الشمسية دخاناً أثناء توليد الكهرباء مما يجعلها مصدراً متجدداً نظيفاً.', q: 'من أي عنصر تُصنع معظم الخلايا الشمسية الكهروضوئية؟', ans: 'السيليكون', opts: ['السيليكون', 'الفحم', 'الخشب', 'الملح'], hint: 'تأكد من الجملة الأولى!' }
    ]);

    addTo(window.STORY_BANKS, 'fr', 'age4_5', [
      { story: '🦆 Pip le petit canard jaune a traversé l’étang bleu pour partager trois biscuits croquants avec son amie la grenouille.', q: 'De quelle couleur est Pip le canard ?', ans: 'Jaune', opts: ['Jaune', 'Vert', 'Violet', 'Noir'], hint: 'Regarde le début de la phrase !' },
      { story: '🐝 Bella la petite abeille a visité cinq roses dans le jardin ensoleillé, puis a rapporté du doux nectar dans sa ruche.', q: 'Où Bella a-t-elle rapporté le nectar ?', ans: 'Dans sa ruche', opts: ['Dans sa ruche', 'Sur la Lune', 'Dans un bus', 'Sous un lit'], hint: 'Regarde la fin de l’histoire !' }
    ]);
    addTo(window.STORY_BANKS, 'fr', 'age6_7', [
      { story: '🚲 Samedi matin, Adam a mis deux pommes et une gourde d’eau dans son sac à dos. Il a pris son vélo bleu avec son papa pour aller au parc près du lac.', q: 'Quand Adam est-il allé au parc ?', ans: 'Samedi matin', opts: ['Samedi matin', 'Lundi soir', 'Vendredi nuit', 'Mercredi midi'], hint: 'Lis les deux premiers mots !' },
      { story: '🌱 Lina a planté quatre graines de tournesol dans de petits pots sur son balcon. Chaque après-midi après l’école, elle les arrosait doucement jusqu’à voir de jolies pousses vertes !', q: 'Quelles graines Lina a-t-elle plantées ?', ans: 'Des graines de tournesol', opts: ['Des graines de tournesol', 'Des graines de pomme', 'Des graines de cactus', 'Des graines de blé'], hint: 'Relis la première phrase !' }
    ]);
    addTo(window.STORY_BANKS, 'fr', 'age8_9', [
      { story: '🔭 Chaque vendredi soir, Karim montait sur le toit avec son télescope en laiton. La semaine dernière, il a observé quatre lunes brillantes tournant autour de la planète géante Jupiter.', q: 'Qu’a observé Karim autour de Jupiter ?', ans: 'Quatre lunes brillantes', opts: ['Quatre lunes brillantes', 'Une comète rouge', 'Trois fusées', 'Un anneau d’or'], hint: 'Relis la deuxième phrase !' },
      { story: '📚 La bibliothèque de l’école a organisé un défi lecture. Maya a lu une biographie de Marie Curie mardi et un livre sur les récifs coralliens jeudi, gagnant ainsi un marque-page doré.', q: 'Quel prix Maya a-t-elle gagné ?', ans: 'Un marque-page doré', opts: ['Un marque-page doré', 'Un vélo neuf', 'Un télescope', 'Une boîte de peinture'], hint: 'Regarde la fin du texte !' }
    ]);
    addTo(window.STORY_BANKS, 'fr', 'age10_12', [
      { story: '🧭 Au XIVe siècle, l’explorateur marocain Ibn Battuta est parti de Tanger à l’âge de 21 ans. Pendant près de trente ans, il a parcouru plus de 117 000 kilomètres à travers l’Afrique, le Moyen-Orient, l’Inde et la Chine, racontant ses découvertes dans la célèbre « Rihla ».', q: 'De quelle ville Ibn Battuta est-il parti ?', ans: 'Tanger', opts: ['Tanger', 'Bagdad', 'Le Caire', 'Samarcande'], hint: 'Relis la première phrase !' },
      { story: '☀️ Les panneaux solaires transforment directement la lumière du soleil en électricité grâce à des cellules photovoltaïques fabriquées surtout en silicium. Contrairement au charbon, l’énergie solaire ne produit pas de fumée en fonctionnant.', q: 'En quel matériau sont fabriquées la plupart des cellules photovoltaïques ?', ans: 'En silicium', opts: ['En silicium', 'En charbon', 'En bois', 'En sel'], hint: 'Relis la première phrase attentivement !' }
    ]);
  }

  // =========================================================================
  // PART D3: CURRICULUM_BANKS (All 9 Schools × EN/AR/FR) — +114 Qs (96 -> 210)
  // =========================================================================
  if (window.CURRICULUM_BANKS) {
    // --- TUNISIA (tn) (+6 per lang = +18) ---
    addTo(window.CURRICULUM_BANKS, 'tn', 'en', [
      CQ('🇹🇳 Tunisia', 'kg', '🇹🇳 What are the two colors of the Tunisian flag?', 'Red and White', 'Green and Blue', 'Yellow and Black', 'Orange and White', 'A red flag with a white circle, crescent & star!'),
      CQ('🇹🇳 Tunisia', 'g1', '🌿 Which golden oil is Tunisia famous worldwide for producing?', 'Olive oil', 'Maple syrup', 'Coconut oil', 'Palm oil', 'Millions of ancient olive trees!'),
      CQ('🇹🇳 Tunisia', 'g2', '💰 If a toy costs 500 millimes and you pay 1 Dinar (1,000 millimes), what is your change?', '500 millimes', '200 millimes', '100 millimes', '750 millimes', '1,000 - 500 = 500 millimes (half a Dinar)!'),
      CQ('🇹🇳 Tunisia', 'g3', '🏛️ Which famous Roman amphitheater stands in El Jem, Tunisia?', 'El Jem Amphitheater', 'The Parthenon', 'Stonehenge', 'Petra Treasury', 'One of the largest Roman arenas in the world!'),
      CQ('🇹🇳 Tunisia', 'g4', '🏜️ What is the huge salt flat in southern Tunisia near Tozeur called?', 'Chott el Djerid', 'Lake Victoria', 'Dead Sea', 'Red Sea', 'A famous shimmering salt lake!'),
      CQ('🇹🇳 Tunisia', 'g5', '📜 In what year did Tunisia gain independence (celebrated March 20)?', '1956', '1900', '1980', '1999', 'Independence Day is March 20, 1956!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'tn', 'ar', [
      CQ('🇹🇳 تونس', 'kg', '🇹🇳 ما هما لونا العلم التونسي؟', 'الأحمر والأبيض', 'الأخضر والأزرق', 'الأصفر والأسود', 'البرتقالي والأبيض', 'أحمر تتوسطه دائرة بيضاء فيها هلال ونجمة!'),
      CQ('🇹🇳 تونس', 'g1', '🌿 بأي زيت ذهبي تشتهر تونس عالمياً؟', 'زيت الزيتون', 'شراب القيقب', 'زيت جوز الهند', 'زيت النخيل', 'تونس من أكبر منتجي زيت الزيتون في العالم!'),
      CQ('🇹🇳 تونس', 'g2', '💰 إذا كان ثمن لعبة 500 مليم ودفعتَ ديناراً واحداً (1000 مليم)، فكم يرجع لك البائع؟', '500 مليم', '200 مليم', '100 مليم', '750 مليماً', '1000 - 500 = 500 مليم (نصف دينار)!'),
      CQ('🇹🇳 تونس', 'g3', '🏛️ أي مدرج روماني عظيم يقع في مدينة الجم التونسية؟', 'قصر الجم (المسرح الروماني)', 'البارثينون', 'البتراء', 'برج بيزا', 'من أكبر المدرجات الرومانية في العالم!'),
      CQ('🇹🇳 تونس', 'g4', '🏜️ ما اسم السبخة الملحية الكبرى في الجنوب التونسي قرب توزر؟', 'شط الجريد', 'بحيرة فيكتوريا', 'البحر الميت', 'البحر الأحمر', 'أكبر شط ملحي في شمال إفريقيا!'),
      CQ('🇹🇳 تونس', 'g5', '📜 في أي سنة نالت تونس استقلالها (عيد الاستقلال 20 مارس)؟', '1956', '1900', '1980', '1999', '20 مارس 1956!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'tn', 'fr', [
      CQ('🇹🇳 Tunisie', 'kg', '🇹🇳 Quelles sont les deux couleurs du drapeau tunisien ?', 'Rouge et Blanc', 'Vert et Bleu', 'Jaune et Noir', 'Orange et Blanc', 'Rouge avec un disque blanc, croissant et étoile !'),
      CQ('🇹🇳 Tunisie', 'g1', '🌿 Pour quelle huile dorée la Tunisie est-elle célèbre dans le monde ?', 'L’huile d’olive', 'Le sirop d’érable', 'L’huile de coco', 'L’huile de palme', 'Des millions d’oliviers !'),
      CQ('🇹🇳 Tunisie', 'g2', '💰 Si un jouet coûte 500 millimes et que tu paies 1 Dinar (1 000 millimes), combien te rend-on ?', '500 millimes', '200 millimes', '100 millimes', '750 millimes', '1 000 - 500 = 500 millimes !'),
      CQ('🇹🇳 Tunisie', 'g3', '🏛️ Quel célèbre amphithéâtre romain se trouve à El Jem en Tunisie ?', 'L’amphithéâtre d’El Jem', 'Le Parthénon', 'Stonehenge', 'Pétra', 'Un des plus grands amphithéâtres romains au monde !'),
      CQ('🇹🇳 Tunisie', 'g4', '🏜️ Comment s’appelle la grande plaine salée du sud tunisien près de Tozeur ?', 'Chott el-Jérid', 'Lac Victoria', 'Mer Morte', 'Mer Rouge', 'Un immense lac salé brillant !'),
      CQ('🇹🇳 Tunisie', 'g5', '📜 En quelle année la Tunisie a-t-elle obtenu son indépendance (20 mars) ?', '1956', '1900', '1980', '1999', 'Le 20 mars 1956 !')
    ]);

    // --- QATAR (qa) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'qa', 'en', [
      CQ('🇶🇦 Qatar', 'kg', '🇶🇦 What are the two colors of the Qatari flag?', 'Maroon and White', 'Blue and Yellow', 'Green and Black', 'Red and Green', 'Maroon (Al-Adaam) and white with 9 serrated points!'),
      CQ('🇶🇦 Qatar', 'g1', '💰 What is the official currency of Qatar?', 'Qatari Riyal (QAR)', 'Euro', 'Pound', 'Yen', '1 Qatari Riyal = 100 Dirhams!'),
      CQ('🇶🇦 Qatar', 'g3', '🏛️ Which world-famous Doha museum sits on its own island overlooking the Corniche?', 'Museum of Islamic Art (MIA)', 'The Louvre', 'British Museum', 'Prado Museum', 'Designed by architect I. M. Pei!'),
      CQ('🇶🇦 Qatar', 'g5', '🌊 Which famous inland sea in southern Qatar is a UNESCO natural wonder where desert dunes meet the sea?', 'Khor Al Adaid', 'Lake Geneva', 'Nile Delta', 'Dead Sea', 'Known as the Inland Sea!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'qa', 'ar', [
      CQ('🇶🇦 قطر', 'kg', '🇶🇦 ما هما لونا علم دولة قطر (الأدعم)؟', 'العنابي والأبيض', 'الأزرق والأصفر', 'الأخضر والأسود', 'الأحمر والأخضر', 'عنابي وأبيض بتسعة رؤوس مسنّنة!'),
      CQ('🇶🇦 قطر', 'g1', '💰 ما العملة الرسمية لدولة قطر؟', 'الريال القطري', 'اليورو', 'الجنيه', 'الين', 'الريال القطري يساوي 100 درهم!'),
      CQ('🇶🇦 قطر', 'g3', '🏛️ أي متحف عالمي شهير في الدوحة يقع على جزيرة مطلة على الكورنيش؟', 'متحف الفن الإسلامي', 'متحف اللوفر', 'المتحف البريطاني', 'متحف البرادو', 'تحفة معمارية على كورنيش الدوحة!'),
      CQ('🇶🇦 قطر', 'g5', '🌊 ما اسم البحر الداخلي الفريد في جنوب قطر حيث تلتقي الكثبان الرملية بالبحر؟', 'خور العديد', 'بحيرة جنيف', 'دلتا النيل', 'البحر الميت', 'محمية طبيعية رائعة في قطر!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'qa', 'fr', [
      CQ('🇶🇦 Qatar', 'kg', '🇶🇦 Quelles sont les deux couleurs du drapeau du Qatar ?', 'Bordeaux (marron) et Blanc', 'Bleu et Jaune', 'Vert et Noir', 'Rouge et Vert', 'Avec 9 pointes blanches dentelées !'),
      CQ('🇶🇦 Qatar', 'g1', '💰 Quelle est la monnaie officielle du Qatar ?', 'Le Riyal qatari (QAR)', 'L’Euro', 'La Livre', 'Le Yen', '1 Riyal = 100 Dirhams !'),
      CQ('🇶🇦 Qatar', 'g3', '🏛️ Quel célèbre musée de Doha se trouve sur son île face à la Corniche ?', 'Le Musée d’Art Islamique (MIA)', 'Le Louvre', 'Le British Museum', 'Le Prado', 'Conçu par l’architecte I. M. Pei !'),
      CQ('🇶🇦 Qatar', 'g5', '🌊 Comment s’appelle la mer intérieure du sud du Qatar où les dunes rejoignent l’océan ?', 'Khor Al Adaid', 'Lac Léman', 'Delta du Nil', 'Mer Morte', 'Un site naturel extraordinaire !')
    ]);

    // --- SAUDI ARABIA (sa) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'sa', 'en', [
      CQ('🇸🇦 Saudi Arabia', 'kg', '🇸🇦 What is the main color of the Saudi Arabian flag?', 'Green', 'Blue', 'Yellow', 'Orange', 'Green with the white Shahadah and sword!'),
      CQ('🇸🇦 Saudi Arabia', 'g2', '🌴 Which sweet fruit is a famous symbol on the Saudi national emblem?', 'Dates (Palm tree)', 'Apples', 'Bananas', 'Cherries', 'Two crossed swords and a palm tree!'),
      CQ('🇸🇦 Saudi Arabia', 'g3', '🌊 Which sea lies along the WESTERN coast of Saudi Arabia (near Jeddah)?', 'The Red Sea', 'The Baltic Sea', 'The North Sea', 'The Black Sea', 'Famous for colorful coral reefs!'),
      CQ('🇸🇦 Saudi Arabia', 'g5', '🏛️ Which historic UNESCO heritage site in northwestern Saudi Arabia is famous for Nabataean rock-carved tombs?', 'Hegra (AlUla / Madain Salih)', 'Carthage', 'Pompeii', 'Machu Picchu', 'Located in the AlUla region!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'sa', 'ar', [
      CQ('🇸🇦 السعودية', 'kg', '🇸🇦 ما اللون الرئيسي لعلم المملكة العربية السعودية؟', 'الأخضر', 'الأزرق', 'الأصفر', 'البرتقالي', 'أخضر تتوسطه الشهادتان والسيف!'),
      CQ('🇸🇦 السعودية', 'g2', '🌴 أي شجرة مباركة تظهر في شعار المملكة العربية السعودية مع السيفين؟', 'النخلة', 'شجرة التفاح', 'شجرة الموز', 'شجرة الصنوبر', 'سيفان متقاطعان تعلوهما نخلة!'),
      CQ('🇸🇦 السعودية', 'g3', '🌊 ما البحر الذي يحدّ المملكة العربية السعودية من جهة الغرب (قرب جدة)؟', 'البحر الأحمر', 'بحر البلطيق', 'بحر الشمال', 'البحر الأسود', 'مشهور بشعابه المرجانية الجميلة!'),
      CQ('🇸🇦 السعودية', 'g5', '🏛️ ما الموقع التراثي العالمي في شمال غرب السعودية المشهور بالواجهات المنحوتة في الصخر؟', 'الحِجر (العُلا / مدائن صالح)', 'قرطاج', 'بومبي', 'ماتشو بيتشو', 'أول موقع سعودي في قائمة اليونسكو!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'sa', 'fr', [
      CQ('🇸🇦 Arabie saoudite', 'kg', '🇸🇦 Quelle est la couleur principale du drapeau de l’Arabie saoudite ?', 'Vert', 'Bleu', 'Jaune', 'Orange', 'Vert avec la Shahada blanche et le sabre !'),
      CQ('🇸🇦 Arabie saoudite', 'g2', '🌴 Quel arbre figure sur l’emblème national de l’Arabie saoudite ?', 'Le palmier dattier', 'Le pommier', 'Le bananier', 'Le sapin', 'Deux sabres croisés et un palmier !'),
      CQ('🇸🇦 Arabie saoudite', 'g3', '🌊 Quelle mer borde la côte OUEST de l’Arabie saoudite (près de Djeddah) ?', 'La mer Rouge', 'La mer Baltique', 'La mer du Nord', 'La mer Noire', 'Célèbre pour ses coraux !'),
      CQ('🇸🇦 Arabie saoudite', 'g5', '🏛️ Quel site UNESCO du nord-ouest saoudien est célèbre pour ses tombeaux taillés dans la roche ?', 'Hégra (AlUla)', 'Carthage', 'Pompéi', 'Machu Picchu', 'Situé dans la région d’AlUla !')
    ]);

    // --- EGYPT (eg) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'eg', 'en', [
      CQ('🇪🇬 Egypt', 'kg', '🇪🇬 What is the official currency of Egypt?', 'Egyptian Pound (EGP)', 'Dollar', 'Euro', 'Riyal', '1 Egyptian Pound = 100 Piastres!'),
      CQ('🇪🇬 Egypt', 'g2', '📜 What picture-writing system did ancient Egyptians carve on temple walls?', 'Hieroglyphics', 'Morse code', 'Braille', 'Binary', 'Sacred carved symbols!'),
      CQ('🇪🇬 Egypt', 'g3', '📚 Which Egyptian coastal city on the Mediterranean is famous for its ancient Great Library?', 'Alexandria', 'Aswan', 'Luxor', 'Sharm El-Sheikh', 'Pearl of the Mediterranean!'),
      CQ('🇪🇬 Egypt', 'g5', '🏛️ Which southern Egyptian city is famous as the "World’s Greatest Open-Air Museum" with Karnak Temple?', 'Luxor', 'Port Said', 'Suez', 'Tanta', 'Ancient Thebes on the Nile!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'eg', 'ar', [
      CQ('🇪🇬 مصر', 'kg', '🇪🇬 ما العملة الرسمية لجمهورية مصر العربية؟', 'الجنيه المصري', 'الدولار', 'اليورو', 'الريال', 'الجنيه المصري يساوي 100 قرش!'),
      CQ('🇪🇬 مصر', 'g2', '📜 ما اسم الكتابة التصويرية القديمة التي نقشها المصريون القدماء على المعابد؟', 'الهيروغليفية', 'مورس', 'برايل', 'النظام الثنائي', 'رموز ورسوم تاريخية عريقة!'),
      CQ('🇪🇬 مصر', 'g3', '📚 أي مدينة مصرية ساحلية على المتوسط اشتهرت بمكتبتها العظيمة القديمة والحديثة؟', 'الإسكندرية', 'أسوان', 'الأقصر', 'شرم الشيخ', 'عروس البحر المتوسط!'),
      CQ('🇪🇬 مصر', 'g5', '🏛️ أي مدينة مصرية في الصعيد تضم معبد الكرنك وتُعرف بأكبر متحف مفتوح في العالم؟', 'الأقصر', 'بورسعيد', 'السويس', 'طنطا', 'طيبة القديمة على ضفاف النيل!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'eg', 'fr', [
      CQ('🇪🇬 Égypte', 'kg', '🇪🇬 Quelle est la monnaie officielle de l’Égypte ?', 'La Livre égyptienne (EGP)', 'Le Dollar', 'L’Euro', 'Le Riyal', '1 Livre = 100 Piastres !'),
      CQ('🇪🇬 Égypte', 'g2', '📜 Comment s’appelle l’écriture ancienne en images gravée sur les temples égyptiens ?', 'Les hiéroglyphes', 'Le morse', 'Le braille', 'Le binaire', 'L’écriture sacrée de l’Égypte antique !'),
      CQ('🇪🇬 Égypte', 'g3', '📚 Quelle ville côtière égyptienne est célèbre pour sa grande bibliothèque antique ?', 'Alexandrie', 'Assouan', 'Louxor', 'Charm el-Cheikh', 'Sur la mer Méditerranée !'),
      CQ('🇪🇬 Égypte', 'g5', '🏛️ Quelle ville du sud de l’Égypte abrite le grand temple de Karnak ?', 'Louxor', 'Port-Saïd', 'Suez', 'Tanta', 'L’antique Thèbes sur le Nil !')
    ]);

    // --- MOROCCO (ma) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'ma', 'en', [
      CQ('🇲🇦 Morocco', 'kg', '🇲🇦 What star appears in the center of Morocco’s red flag?', 'A green five-pointed star', 'A blue moon', 'A yellow sun', 'A white cross', 'Red flag with a green pentagram!'),
      CQ('🇲🇦 Morocco', 'g1', '💰 What is the official currency of Morocco?', 'Moroccan Dirham (MAD)', 'Euro', 'Dollar', 'Riyal', '1 Dirham = 100 Santimat!'),
      CQ('🇲🇦 Morocco', 'g3', '🕌 In which Moroccan coastal city is the majestic Hassan II Mosque built over the Atlantic?', 'Casablanca', 'Marrakesh', 'Oujda', 'Meknes', 'Its minaret is one of the tallest in the world!'),
      CQ('🇲🇦 Morocco', 'g5', '🏔️ What is the highest peak in Morocco and all of North Africa (4,167 m)?', 'Mount Toubkal', 'Mount Everest', 'Mont Blanc', 'Mount Fuji', 'Located in the High Atlas Mountains!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'ma', 'ar', [
      CQ('🇲🇦 المغرب', 'kg', '🇲🇦 ما الرمز الموجود في وسط العلم المغربي الأحمر؟', 'نجمة خماسية خضراء', 'هلال أزرق', 'شمس صفراء', 'مربع أبيض', 'علم أحمر تتوسطه نجمة خضراء خماسية!'),
      CQ('🇲🇦 المغرب', 'g1', '💰 ما العملة الرسمية للمملكة المغربية؟', 'الدرهم المغربي', 'اليورو', 'الدولار', 'الريال', 'الدرهم المغربي = 100 سنتيم!'),
      CQ('🇲🇦 المغرب', 'g3', '🕌 في أي مدينة مغربية ساحلية يقع مسجد الحسن الثاني المطل على المحيط الأطلسي؟', 'الدار البيضاء', 'مراكش', 'وجدة', 'مكناس', 'أكبر مدينة في المغرب!'),
      CQ('🇲🇦 المغرب', 'g5', '🏔️ ما أعلى قمة جبلية في المغرب وشمال إفريقيا (4167 متراً)؟', 'جبل توبقال', 'إيفرست', 'مون بلان', 'جبل فوجي', 'تقع في سلسلة جبال الأطلس الكبير!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'ma', 'fr', [
      CQ('🇲🇦 Maroc', 'kg', '🇲🇦 Quel symbole se trouve au centre du drapeau rouge du Maroc ?', 'Une étoile verte à 5 branches', 'Une lune bleue', 'Un soleil jaune', 'Un carré blanc', 'L’étoile verte sur fond rouge !'),
      CQ('🇲🇦 Maroc', 'g1', '💰 Quelle est la monnaie officielle du Maroc ?', 'Le Dirham marocain (MAD)', 'L’Euro', 'Le Dollar', 'Le Riyal', '1 Dirham = 100 Centimes !'),
      CQ('🇲🇦 Maroc', 'g3', '🕌 Dans quelle grande ville côtière marocaine se dresse la mosquée Hassan II ?', 'Casablanca', 'Marrakech', 'Oujda', 'Meknès', 'Au bord de l’océan Atlantique !'),
      CQ('🇲🇦 Maroc', 'g5', '🏔️ Quel est le plus haut sommet du Maroc et d’Afrique du Nord (4 167 m) ?', 'Le mont Toubkal', 'L’Everest', 'Le mont Blanc', 'Le mont Fuji', 'Dans le Haut Atlas !')
    ]);

    // --- ALGERIA (dz) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'dz', 'en', [
      CQ('🇩🇿 Algeria', 'kg', '🇩🇿 What are the colors of the Algerian flag?', 'Green, White, and Red', 'Blue and Yellow', 'Black and Orange', 'Purple and White', 'Green and white halves with red crescent & star!'),
      CQ('🇩🇿 Algeria', 'g1', '💰 What is the official currency of Algeria?', 'Algerian Dinar (DZD)', 'Euro', 'Pound', 'Dollar', '1 Algerian Dinar = 100 Centimes!'),
      CQ('🇩🇿 Algeria', 'g3', '🏜️ Which desert covers most of southern Algeria, including the Tassili n’Ajjer plateau?', 'The Sahara Desert', 'Gobi Desert', 'Atacama Desert', 'Kalahari Desert', 'Famous for ancient rock art!'),
      CQ('🇩🇿 Algeria', 'g5', '📜 In which year did Algeria celebrate its Independence Day (July 5)?', '1962', '1920', '1985', '2001', 'Independence Day is July 5, 1962!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'dz', 'ar', [
      CQ('🇩🇿 الجزائر', 'kg', '🇩🇿 ما هي ألوان العلم الجزائري؟', 'الأخضر والأبيض والأحمر', 'الأزرق والأصفر', 'الأسود والبرتقالي', 'البنفسجي والأبيض', 'أخضر وأبيض مع هلال ونجمة حمراء!'),
      CQ('🇩🇿 الجزائر', 'g1', '💰 ما العملة الرسمية للجمهورية الجزائرية؟', 'الدينار الجزائري', 'اليورو', 'الجنيه', 'الدولار', 'الدينار الجزائري يساوي 100 سنتيم!'),
      CQ('🇩🇿 الجزائر', 'g3', '🏜️ أي صحراء تغطي معظم جنوب الجزائر وتضم هضبة الطاسيلي ناجر؟', 'الصحراء الكبرى', 'صحراء غوبي', 'أتاكاما', 'كالاهاري', 'تشتهر بالنقوش الصخرية القديمة!'),
      CQ('🇩🇿 الجزائر', 'g5', '📜 في أي سنة استقلت الجزائر (عيد الاستقلال 5 جويلية / يوليو)؟', '1962', '1920', '1985', '2001', '5 جويلية 1962!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'dz', 'fr', [
      CQ('🇩🇿 Algérie', 'kg', '🇩🇿 Quelles sont les trois couleurs du drapeau algérien ?', 'Vert, Blanc et Rouge', 'Bleu et Jaune', 'Noir et Orange', 'Violet et Blanc', 'Vert et blanc avec croissant et étoile rouges !'),
      CQ('🇩🇿 Algérie', 'g1', '💰 Quelle est la monnaie officielle de l’Algérie ?', 'Le Dinar algérien (DZD)', 'L’Euro', 'La Livre', 'Le Dollar', '1 Dinar = 100 Centimes !'),
      CQ('🇩🇿 Algérie', 'g3', '🏜️ Quel immense désert couvre le sud de l’Algérie avec le massif du Tassili n’Ajjer ?', 'Le Sahara', 'Le Gobi', 'L’Atacama', 'Le Kalahari', 'Célèbre pour ses peintures rupestres !'),
      CQ('🇩🇿 Algérie', 'g5', '📜 En quelle année l’Algérie a-t-elle proclamé son indépendance (5 juillet) ?', '1962', '1920', '1985', '2001', 'Le 5 juillet 1962 !')
    ]);

    // --- FRANCE (fr) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'fr', 'en', [
      CQ('🇫🇷 France', 'kg', '🇫🇷 What are the three colors of the French Tricolore flag?', 'Blue, White, and Red', 'Green, White, and Orange', 'Black, Yellow, and Red', 'Blue and Yellow', 'Bleu, Blanc, Rouge!'),
      CQ('🇫🇷 France', 'g2', '🏛️ Which world-famous art museum in Paris is home to the Mona Lisa?', 'The Louvre', 'The Prado', 'The Colosseum', 'Big Ben', 'Features a famous glass pyramid!'),
      CQ('🇫🇷 France', 'g3', '🌊 What is the longest river flowing entirely within France?', 'The Loire', 'The Nile', 'The Thames', 'The Amazon', 'Famous for its Renaissance châteaux!'),
      CQ('🇫🇷 France', 'g5', '🎉 On which date is France’s National Day (Bastille Day) celebrated?', 'July 14', 'January 1', 'May 5', 'November 1', 'Commemorates July 14, 1789!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'fr', 'ar', [
      CQ('🇫🇷 فرنسا', 'kg', '🇫🇷 ما هي الألوان الثلاثة للعلم الفرنسي؟', 'الأزرق والأبيض والأحمر', 'الأخضر والأبيض والبرتقالي', 'الأسود والأصفر والأحمر', 'الأزرق والأصفر', 'العلم الفرنسي ثلاثي الألوان!'),
      CQ('🇫🇷 فرنسا', 'g2', '🏛️ أي متحف فني عالمي في باريس يضم لوحة الموناليزا الشهيرة؟', 'متحف اللوفر', 'متحف البرادو', 'الكولوسيوم', 'ساعة بيغ بن', 'يشتهر بهرمه الزجاجي في الساحة!'),
      CQ('🇫🇷 فرنسا', 'g3', '🌊 ما أطول نهر يجري بالكامل داخل الأراضي الفرنسية؟', 'نهر اللوار', 'نهر النيل', 'نهر التايمز', 'نهر الأمازون', 'يشتهر بقصوره التاريخية الرائعة!'),
      CQ('🇫🇷 فرنسا', 'g5', '🎉 في أي تاريخ تحتفل فرنسا بعيدها الوطني؟', '14 يوليو (جويلية)', '1 يناير', '5 مايو', '1 نوفمبر', 'ذكرى 14 يوليو 1789!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'fr', 'fr', [
      CQ('🇫🇷 France', 'kg', '🇫🇷 Quelles sont les trois couleurs du drapeau français ?', 'Bleu, Blanc, Rouge', 'Vert, Blanc, Orange', 'Noir, Jaune, Rouge', 'Bleu et Jaune', 'Le drapeau tricolore !'),
      CQ('🇫🇷 France', 'g2', '🏛️ Quel célèbre musée parisien expose la Joconde ?', 'Le musée du Louvre', 'Le Prado', 'Le Colisée', 'Big Ben', 'Reconnaissable à sa pyramide de verre !'),
      CQ('🇫🇷 France', 'g3', '🌊 Quel est le plus long fleuve coulant entièrement en France ?', 'La Loire', 'Le Nil', 'La Tamise', 'L’Amazone', 'Célèbre pour ses châteaux !'),
      CQ('🇫🇷 France', 'g5', '🎉 À quelle date célèbre-t-on la fête nationale française ?', 'Le 14 juillet', 'Le 1er janvier', 'Le 5 mai', 'Le 1er novembre', 'En souvenir du 14 juillet 1789 !')
    ]);

    // --- UNITED KINGDOM (uk) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'uk', 'en', [
      CQ('🇬🇧 UK', 'kg', '🇬🇧 What is the capital city of the United Kingdom?', 'London', 'Manchester', 'Edinburgh', 'Cardiff', 'Home of Big Ben and the River Thames!'),
      CQ('🇬🇧 UK', 'g2', '🪨 Which ancient circle of giant standing stones is in Wiltshire, England?', 'Stonehenge', 'The Colosseum', 'Acropolis', 'Great Wall', 'Built over 4,000 years ago!'),
      CQ('🇬🇧 UK', 'g4', '🏔️ What is the highest mountain in the United Kingdom (located in Scotland)?', 'Ben Nevis', 'Mont Blanc', 'Mount Everest', 'Mount Olympus', '1,345 meters high in the Scottish Highlands!'),
      CQ('🇬🇧 UK', 'g5', '🎭 Which famous English playwright from Stratford-upon-Avon wrote Romeo and Juliet?', 'William Shakespeare', 'Charles Dickens', 'Isaac Newton', 'Jules Verne', 'Known as the Bard of Avon!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'uk', 'ar', [
      CQ('🇬🇧 بريطانيا', 'kg', '🇬🇧 ما عاصمة المملكة المتحدة (بريطانيا)؟', 'لندن', 'مانشستر', 'إدنبرة', 'كارديف', 'تضم ساعة بيغ بن ونهر التايمز!'),
      CQ('🇬🇧 بريطانيا', 'g2', '🪨 ما الدائرة الحجرية الأثرية العملاقة الشهيرة في إنجلترا؟', 'ستونهنج', 'الكولوسيوم', 'الأكروبوليس', 'السور العظيم', 'بُنيت قبل أكثر من 4000 عام!'),
      CQ('🇬🇧 بريطانيا', 'g4', '🏔️ ما أعلى جبل في المملكة المتحدة (ويقع في إسكتلندا)؟', 'بن نيفيس', 'مون بلان', 'إيفرست', 'جبل أوليمبوس', 'ارتفاعه 1345 متراً في المرتفعات الإسكتلندية!'),
      CQ('🇬🇧 بريطانيا', 'g5', '🎭 من هو الكاتب المسرحي الإنجليزي الشهير الذي ألّف «روميو وجولييت»؟', 'وليام شكسبير', 'تشارلز ديكنز', 'إسحاق نيوتن', 'جول فيرن', 'أشهر كاتب مسرحي في اللغة الإنجليزية!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'uk', 'fr', [
      CQ('🇬🇧 Royaume-Uni', 'kg', '🇬🇧 Quelle est la capitale du Royaume-Uni ?', 'Londres', 'Manchester', 'Édimbourg', 'Cardiff', 'Traversée par la Tamise !'),
      CQ('🇬🇧 Royaume-Uni', 'g2', '🪨 Quel célèbre cercle antique de pierres géantes se trouve en Angleterre ?', 'Stonehenge', 'Le Colisée', 'L’Acropole', 'La Grande Muraille', 'Construit il y a plus de 4 000 ans !'),
      CQ('🇬🇧 Royaume-Uni', 'g4', '🏔️ Quelle est la plus haute montagne du Royaume-Uni (en Écosse) ?', 'Ben Nevis', 'Mont Blanc', 'Everest', 'Mont Olympe', '1 345 m dans les Highlands !'),
      CQ('🇬🇧 Royaume-Uni', 'g5', '🎭 Quel célèbre dramaturge anglais a écrit Roméo et Juliette ?', 'William Shakespeare', 'Charles Dickens', 'Isaac Newton', 'Jules Verne', 'Né à Stratford-upon-Avon !')
    ]);

    // --- UNITED STATES (us) (+4 per lang = +12) ---
    addTo(window.CURRICULUM_BANKS, 'us', 'en', [
      CQ('🇺🇸 USA', 'kg', '🦅 What majestic bird is the national bird of the United States?', 'Bald Eagle', 'Penguin', 'Flamingo', 'Ostrich', 'Featured on the Great Seal of the US!'),
      CQ('🇺🇸 USA', 'g2', '🗽 In which US city does the Statue of Liberty stand in the harbor?', 'New York City', 'Chicago', 'Miami', 'Seattle', 'A gift from France in 1886!'),
      CQ('🇺🇸 USA', 'g3', '🏞️ Which deep, colorful canyon in Arizona was carved by the Colorado River?', 'The Grand Canyon', 'Niagara Falls', 'Yellowstone', 'Everglades', 'Over a mile deep in places!'),
      CQ('🇺🇸 USA', 'g5', '📜 Who was the very FIRST President of the United States?', 'George Washington', 'Abraham Lincoln', 'Benjamin Franklin', 'Thomas Edison', 'Took office in 1789!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'us', 'ar', [
      CQ('🇺🇸 أمريكا', 'kg', '🦅 أي طائر عظيم يُعد الطائر الوطني للولايات المتحدة الأمريكية؟', 'العقاب الأصلع', 'البطريق', 'النعامة', 'الببغاء', 'يظهر على الشعار الوطني الأمريكي!'),
      CQ('🇺🇸 أمريكا', 'g2', '🗽 في أي مدينة أمريكية يقف تمثال الحرية في الميناء؟', 'نيويورك', 'شيكاغو', 'ميامي', 'سياتل', 'أهدته فرنسا عام 1886!'),
      CQ('🇺🇸 أمريكا', 'g3', '🏞️ ما الأخدود العميق الشهير في ولاية أريزونا الذي نحته نهر كولورادو؟', 'غراند كانيون (الأخدود العظيم)', 'شلالات نياغارا', 'يلوستون', 'إيفرغليدز', 'من أعجب التضاريس الطبيعية في العالم!'),
      CQ('🇺🇸 أمريكا', 'g5', '📜 من كان أول رئيس للولايات المتحدة الأمريكية؟', 'جورج واشنطن', 'أبراهام لينكولن', 'بنجامين فرانكلين', 'توماس إديسون', 'تولى الرئاسة عام 1789!')
    ]);
    addTo(window.CURRICULUM_BANKS, 'us', 'fr', [
      CQ('🇺🇸 États-Unis', 'kg', '🦅 Quel oiseau majestueux est l’emblème national des États-Unis ?', 'Le pygargue à tête blanche (aigle)', 'Le manchot', 'Le flamant rose', 'L’autruche', 'Il figure sur le Grand Sceau américain !'),
      CQ('🇺🇸 États-Unis', 'g2', '🗽 Dans quelle ville américaine se trouve la statue de la Liberté ?', 'New York', 'Chicago', 'Miami', 'Seattle', 'Offerte par la France en 1886 !'),
      CQ('🇺🇸 États-Unis', 'g3', '🏞️ Quel immense canyon en Arizona a été creusé par le fleuve Colorado ?', 'Le Grand Canyon', 'Les chutes du Niagara', 'Yellowstone', 'Les Everglades', 'Une merveille géologique !'),
      CQ('🇺🇸 États-Unis', 'g5', '📜 Qui a été le tout PREMIER président des États-Unis ?', 'George Washington', 'Abraham Lincoln', 'Benjamin Franklin', 'Thomas Edison', 'Élu en 1789 !')
    ]);
  }
})();
