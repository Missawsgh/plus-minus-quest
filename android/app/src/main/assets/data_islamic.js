/* Islamic Studies Question Banks & Step-by-Step Illustrated Guides (EN / AR / FR) for Kids Brain Quest v5.0.0 */
/* 8 Sub-sections: quran, hadith, dua, aqidah, pray, umrah, hajj, manners */
window.ISLAMIC_SUBS = ['quran', 'hadith', 'dua', 'aqidah', 'pray', 'umrah', 'hajj', 'manners'];

window.ISLAMIC_DATA = {
  en: {
    age4_5: [
      // Quran
      { sec: 'quran', sub: 'Quran', q: '📖 What is the holy book of Muslims called?', ans: 'The Quran', opts: ['The Quran', 'Dictionary', 'Storybook', 'Atlas'], hint: 'Allah revealed it to Prophet Muhammad (ﷺ).' },
      { sec: 'quran', sub: 'Quran', q: '📖 What is the very first Surah in the Quran?', ans: 'Al-Fatihah', opts: ['Al-Fatihah', 'Al-Nas', 'Al-Falaq', 'Al-Kawthar'], hint: 'We recite it in every prayer!' },
      { sec: 'quran', sub: 'Quran', q: '📖 Which phrase do we say before reading the Quran?', ans: 'Bismillah', opts: ['Bismillah', 'Good night', 'Hello', 'See you'], hint: 'It means: In the name of Allah!' },
      // Hadith
      { sec: 'hadith', sub: 'Hadith', q: '😊 Prophet Muhammad (ﷺ) taught us that smiling at someone is...', ans: 'Charity (Sadaqah)', opts: ['Charity (Sadaqah)', 'Silly', 'Not allowed', 'Only for adults'], hint: 'A kind smile earns good deeds!' },
      { sec: 'hadith', sub: 'Hadith', q: '💧 Prophet Muhammad (ﷺ) said: Cleanliness is half of...', ans: 'Faith (Iman)', opts: ['Faith (Iman)', 'Playtime', 'Sleep', 'Lunch'], hint: 'Muslims love staying clean and tidy!' },
      { sec: 'hadith', sub: 'Hadith', q: '🤝 How do Muslims greet each other?', ans: 'Assalamu Alaikum', opts: ['Assalamu Alaikum', 'Goodbye', 'Good luck', 'Hooray'], hint: 'It means: Peace be upon you!' },
      // Dua
      { sec: 'dua', sub: 'Daily Duas', q: '🍽️ What do we say before eating food?', ans: 'Bismillah', opts: ['Bismillah', 'Alhamdulillah', 'SubhanAllah', 'Ameen'], hint: 'We start eating in the name of Allah!' },
      { sec: 'dua', sub: 'Daily Duas', q: '🙏 What do we say after finishing our meal?', ans: 'Alhamdulillah', opts: ['Alhamdulillah', 'Bismillah', 'Goodbye', 'Good morning'], hint: 'Praise and thanks be to Allah!' },
      { sec: 'dua', sub: 'Daily Duas', q: '🤧 What do we say right after we sneeze?', ans: 'Alhamdulillah', opts: ['Alhamdulillah', 'Bismillah', 'Allahu Akbar', 'Welcome'], hint: 'And others reply: Yarhamukallah!' },
      // Aqidah
      { sec: 'aqidah', sub: 'Aqidah', q: '🌟 Who created the sun, moon, trees, and all of us?', ans: 'Allah', opts: ['Allah', 'Angels', 'Kings', 'Robots'], hint: 'Allah is Al-Khaliq, the Creator of everything!' },
      { sec: 'aqidah', sub: 'Aqidah', q: '🕌 Who is the last Prophet of Allah?', ans: 'Prophet Muhammad (ﷺ)', opts: ['Prophet Muhammad (ﷺ)', 'Prophet Adam', 'Prophet Nuh', 'Prophet Musa'], hint: 'He brought the Quran to the world.' },
      { sec: 'aqidah', sub: 'Aqidah', q: '☝️ How many gods are there in Islam?', ans: 'Only One (Allah)', opts: ['Only One (Allah)', 'Two', 'Three', 'Ten'], hint: 'La ilaha illallah — there is no god but Allah!' },
      // Pray & Wudu
      { sec: 'pray', sub: 'How to Pray', q: '🕌 How many daily prayers do Muslims pray each day?', ans: '5 prayers', opts: ['5 prayers', '2 prayers', '3 prayers', '10 prayers'], hint: 'Fajr, Dhuhr, Asr, Maghrib, and Isha!' },
      { sec: 'pray', sub: 'Wudu', q: '💧 What do Muslims do with clean water before praying?', ans: 'Wudu', opts: ['Wudu', 'Paint', 'Run', 'Sing'], hint: 'Washing hands, mouth, nose, face, arms, head, and feet!' },
      { sec: 'pray', sub: 'How to Pray', q: '🧭 Which special house do Muslims face when praying?', ans: 'The Kaaba', opts: ['The Kaaba', 'A school', 'A bridge', 'A mountain'], hint: 'It is in Makkah — our Qiblah!' },
      // Umrah
      { sec: 'umrah', sub: 'How to Umrah', q: '🕋 In which holy city is the Kaaba located?', ans: 'Makkah', opts: ['Makkah', 'Cairo', 'Paris', 'London'], hint: 'Muslims travel to Makkah for Umrah and Hajj!' },
      { sec: 'umrah', sub: 'How to Umrah', q: '🔄 In Umrah, how many times do we walk around the Kaaba?', ans: '7 times', opts: ['7 times', '2 times', '4 times', '12 times'], hint: 'Walking around the Kaaba 7 times is called Tawaf!' },
      { sec: 'umrah', sub: 'How to Umrah', q: '💧 What is the blessed water in Makkah called?', ans: 'Zamzam', opts: ['Zamzam', 'Lemonade', 'Milk', 'Juice'], hint: 'Pilgrims love drinking Zamzam water!' },
      // Hajj
      { sec: 'hajj', sub: 'How to Hajj', q: '🕋 Hajj is one of the 5 Pillars of...', ans: 'Islam', opts: ['Islam', 'Sports', 'Music', 'Art'], hint: 'The 5th Pillar of Islam!' },
      { sec: 'hajj', sub: 'How to Hajj', q: '🎉 Which happy Eid comes during Hajj?', ans: 'Eid al-Adha', opts: ['Eid al-Adha', 'New Year', 'Birthday', 'Spring Day'], hint: 'The Eid of Sacrifice on the 10th of Dhul-Hijjah!' },
      { sec: 'hajj', sub: 'How to Hajj', q: '🤍 What color is the simple Ihram cloth men wear in Hajj?', ans: 'White', opts: ['White', 'Red', 'Blue', 'Green'], hint: 'Two clean white cloths showing everyone is equal!' },
      // Ramadan & Manners
      { sec: 'manners', sub: 'Ramadan & Manners', q: '🌙 In which special month do Muslims fast?', ans: 'Ramadan', opts: ['Ramadan', 'January', 'March', 'July'], hint: 'The month of fasting, Quran, and kindness!' },
      { sec: 'manners', sub: 'Manners', q: '✋ Which hand does Islam teach us to eat with?', ans: 'Right hand', opts: ['Right hand', 'Left hand', 'Both feet', 'Elbows'], hint: 'Eat with your right hand and say Bismillah!' },
      { sec: 'manners', sub: 'Manners', q: '❤️ Who should we always be kind and respectful to?', ans: 'Our parents', opts: ['Our parents', 'Only toys', 'Nobody', 'Only pets'], hint: 'Allah commands us to honor our mother and father!' }
    ],
    age6_7: [
      // Quran
      { sec: 'quran', sub: 'Quran', q: '📖 How many Surahs (chapters) are in the Holy Quran?', ans: '114', opts: ['114', '50', '99', '30'], hint: 'From Surah Al-Fatihah (1) to Surah Al-Nas (114).' },
      { sec: 'quran', sub: 'Quran', q: '📖 Which is the shortest Surah in the Quran?', ans: 'Al-Kawthar', opts: ['Al-Kawthar', 'Al-Baqarah', 'Yasin', 'Al-Mulk'], hint: 'It has only 3 short verses!' },
      { sec: 'quran', sub: 'Quran', q: '📖 In which language was the Quran revealed?', ans: 'Arabic', opts: ['Arabic', 'English', 'French', 'Turkish'], hint: 'Muslims worldwide recite the Quran in Arabic.' },
      { sec: 'quran', sub: 'Quran', q: '📖 Which angel brought the Quran to Prophet Muhammad (ﷺ)?', ans: 'Angel Jibreel', opts: ['Angel Jibreel', 'Angel Mikael', 'Angel Israfil', 'Angel Malik'], hint: 'Jibreel (Gabriel) delivered Allah’s revelation.' },
      // Hadith
      { sec: 'hadith', sub: 'Hadith', q: '📜 What is a Hadith?', ans: 'Sayings & actions of the Prophet (ﷺ)', opts: ['Sayings & actions of the Prophet (ﷺ)', 'A type of food', 'A desert animal', 'A month name'], hint: 'Hadith teaches us how Prophet Muhammad (ﷺ) lived!' },
      { sec: 'hadith', sub: 'Hadith', q: '📖 The Prophet (ﷺ) said: "The best among you are those who learn the Quran and..."', ans: 'Teach it', opts: ['Teach it', 'Hide it', 'Forget it', 'Sell it'], hint: 'Learning and sharing the Quran is a huge blessing!' },
      { sec: 'hadith', sub: 'Hadith', q: '🗣️ The Prophet (ﷺ) taught: "Speak good, or..."', ans: 'Remain silent', opts: ['Remain silent', 'Shout louder', 'Argue', 'Run away'], hint: 'Only say kind and truthful words!' },
      // Dua
      { sec: 'dua', sub: 'Daily Duas', q: '📚 What does "Rabbi zidni ilma" mean?', ans: 'My Lord, increase me in knowledge', opts: ['My Lord, increase me in knowledge', 'Give me food', 'Good morning', 'Let us play'], hint: 'A wonderful Quranic dua to say before studying!' },
      { sec: 'dua', sub: 'Daily Duas', q: '😴 What do we say before going to sleep?', ans: 'Bismika Allahumma amutu wa ahya', opts: ['Bismika Allahumma amutu wa ahya', 'Bismillah', 'Yarhamukallah', 'Eid Mubarak'], hint: 'In Your name, O Allah, I die and I live.' },
      { sec: 'dua', sub: 'Daily Duas', q: '🕌 Which foot do we step with when entering the Masjid?', ans: 'Right foot', opts: ['Right foot', 'Left foot', 'Jump in', 'Backwards'], hint: 'Right foot entering, left foot leaving!' },
      // Aqidah
      { sec: 'aqidah', sub: 'Aqidah', q: '☝️ How many Pillars of Islam are there?', ans: '5', opts: ['5', '3', '6', '7'], hint: 'Shahadah, Salah, Zakah, Sawm, and Hajj.' },
      { sec: 'aqidah', sub: 'Aqidah', q: '✨ How many Pillars of Iman (Faith) are there?', ans: '6', opts: ['6', '4', '5', '8'], hint: 'Allah, Angels, Books, Messengers, Last Day, Qadr.' },
      { sec: 'aqidah', sub: 'Aqidah', q: '🌟 How many Beautiful Names of Allah (Asma ul Husna) are famously taught?', ans: '99', opts: ['99', '10', '40', '12'], hint: 'Like Ar-Rahman (Most Merciful) and Al-Khaliq (Creator)!' },
      { sec: 'aqidah', sub: 'Aqidah', q: '🚢 Which Prophet built the big Ark by Allah’s command?', ans: 'Prophet Nuh (AS)', opts: ['Prophet Nuh (AS)', 'Prophet Dawud (AS)', 'Prophet Yusuf (AS)', 'Prophet Yunus (AS)'], hint: 'He invited his people to worship Allah for many years.' },
      // Pray & Wudu
      { sec: 'pray', sub: 'How to Pray', q: '🌅 What is the name of the early morning dawn prayer?', ans: 'Fajr', opts: ['Fajr', 'Dhuhr', 'Asr', 'Isha'], hint: 'Fajr has 2 Rak’ahs before sunrise!' },
      { sec: 'pray', sub: 'How to Pray', q: '🌇 Which prayer is prayed right after sunset?', ans: 'Maghrib', opts: ['Maghrib', 'Fajr', 'Dhuhr', 'Asr'], hint: 'Maghrib has 3 Rak’ahs!' },
      { sec: 'pray', sub: 'How to Pray', q: '🙇 What is bowing down with hands on knees in prayer called?', ans: 'Ruku', opts: ['Ruku', 'Sujud', 'Qiyam', 'Wudu'], hint: 'In Ruku we say: Subhana Rabbiyal Adheem!' },
      { sec: 'pray', sub: 'How to Pray', q: '🤲 What is putting forehead, nose, palms, knees, and toes on the ground called?', ans: 'Sujud', opts: ['Sujud', 'Ruku', 'Tawaf', 'Adhan'], hint: 'In Sujud we say: Subhana Rabbiyal A’la!' },
      // Umrah
      { sec: 'umrah', sub: 'How to Umrah', q: '🔄 Walking 7 times around the Kaaba counter-clockwise is called...', ans: 'Tawaf', opts: ['Tawaf', 'Sa’i', 'Wudu', 'Sujud'], hint: 'Start and end each round at the Black Stone (Hajar al-Aswad)!' },
      { sec: 'umrah', sub: 'How to Umrah', q: '⛰️ Walking 7 times between the hills of Safa and Marwah is called...', ans: 'Sa’i', opts: ['Sa’i', 'Tawaf', 'Ihram', 'Qiyam'], hint: 'It reminds us of Hajar searching for water for baby Ismail (AS)!' },
      { sec: 'umrah', sub: 'How to Umrah', q: '✂️ What is the final step to finish Umrah?', ans: 'Shaving or trimming hair', opts: ['Shaving or trimming hair', 'Sleeping', 'Clapping', 'Running home'], hint: 'Halq (shaving) or Taqsir (trimming hair) completes Umrah!' },
      // Hajj
      { sec: 'hajj', sub: 'How to Hajj', q: '📅 In which Islamic month does Hajj take place?', ans: 'Dhul-Hijjah', opts: ['Dhul-Hijjah', 'Ramadan', 'Muharram', 'Safar'], hint: 'The 12th and final month of the Islamic calendar!' },
      { sec: 'hajj', sub: 'How to Hajj', q: '⛰️ Standing in prayer at which plain is the most important day of Hajj?', ans: 'Mount Arafat', opts: ['Mount Arafat', 'Mount Everest', 'Mount Sinai', 'Mount Uhud'], hint: 'The Prophet (ﷺ) said: "Hajj is Arafat!" (9th Dhul-Hijjah)' },
      { sec: 'hajj', sub: 'How to Hajj', q: '📣 What famous chant do pilgrims say during Hajj & Umrah?', ans: 'Labbayk Allahumma Labbayk', opts: ['Labbayk Allahumma Labbayk', 'Assalamu Alaikum', 'Alhamdulillah', 'Bismillah'], hint: 'This chant is called the Talbiyah!' },
      // Ramadan & Manners
      { sec: 'manners', sub: 'Ramadan', q: '🌙 What is the meal Muslims eat at sunset to break their fast?', ans: 'Iftar', opts: ['Iftar', 'Suhoor', 'Lunch', 'Picnic'], hint: 'We break our fast with dates and water!' },
      { sec: 'manners', sub: 'Ramadan', q: '🌅 What is the pre-dawn meal eaten before Fajr in Ramadan?', ans: 'Suhoor', opts: ['Suhoor', 'Iftar', 'Dinner', 'Snack'], hint: 'The Prophet (ﷺ) said there is blessing in Suhoor!' },
      { sec: 'manners', sub: 'Seerah', q: '🏙️ To which city did Prophet Muhammad (ﷺ) migrate (Hijrah)?', ans: 'Madinah', opts: ['Madinah', 'Doha', 'Baghdad', 'Damascus'], hint: 'The home of Al-Masjid an-Nabawi!' }
    ],
    age8_9: [
      // Quran
      { sec: 'quran', sub: 'Quran', q: '📖 How many Juz (equal parts) is the Holy Quran divided into?', ans: '30', opts: ['30', '10', '50', '114'], hint: 'Many Muslims read 1 Juz each day of Ramadan!' },
      { sec: 'quran', sub: 'Quran', q: '📖 Which is the longest Surah in the Holy Quran?', ans: 'Al-Baqarah', opts: ['Al-Baqarah', 'Al-Fatihah', 'Al-Ikhlas', 'Al-Kahf'], hint: 'It has 286 verses and contains Ayat al-Kursi!' },
      { sec: 'quran', sub: 'Quran', q: '📖 Surah Al-Ikhlas equals one-third of the Quran in reward. What is its main theme?', ans: 'Oneness of Allah (Tawhid)', opts: ['Oneness of Allah (Tawhid)', 'Stories of kings', 'Rules of trade', 'Astronomy'], hint: 'Qul Huwa Allahu Ahad — Say: He is Allah, the One!' },
      // Hadith
      { sec: 'hadith', sub: 'Hadith', q: '❤️ "None of you truly believes until he loves for his brother what he loves for..."', ans: 'Himself', opts: ['Himself', 'Gold', 'Only himself', 'Nobody'], hint: 'A famous Hadith from Sahih al-Bukhari & Muslim!' },
      { sec: 'hadith', sub: 'Hadith', q: '💪 "The strong person is not the one who wrestles well, but the one who controls himself when..."', ans: 'Angry', opts: ['Angry', 'Sleepy', 'Hungry', 'Running'], hint: 'Controlling anger is true strength in Islam!' },
      { sec: 'hadith', sub: 'Hadith', q: '🌱 "If a Muslim plants a tree and a bird or person eats from it, it counts as..."', ans: 'Charity (Sadaqah)', opts: ['Charity (Sadaqah)', 'Waste', 'A debt', 'Nothing'], hint: 'Islam encourages caring for nature and animals!' },
      // Dua
      { sec: 'dua', sub: 'Daily Duas', q: '👨‍👩‍👧 What does "Rabbir hamhuma kama rabbayani saghira" ask Allah for?', ans: 'Mercy for our parents', opts: ['Mercy for our parents', 'Rain', 'New toys', 'Fast travel'], hint: 'My Lord, have mercy on them as they raised me when I was small.' },
      { sec: 'dua', sub: 'Daily Duas', q: '🚗 When traveling, we say "Subhanalladhi sakhkhara lana hadha..." to thank Allah for...', ans: 'Making the journey easy', opts: ['Making the journey easy', 'Food on the table', 'Waking up', 'Rain'], hint: 'The authentic Dua of Travel (Dua al-Safar)!' },
      { sec: 'dua', sub: 'Daily Duas', q: '🌅 What do we say when entering the bathroom?', ans: 'Allahumma inni a’udhu bika minal khubuthi wal khaba’ith', opts: ['Allahumma inni a’udhu bika minal khubuthi wal khaba’ith', 'Ghufranaka', 'Bismika amutu', 'Alhamdulillah'], hint: 'And when leaving with the right foot, we say "Ghufranaka"!' },
      // Aqidah
      { sec: 'aqidah', sub: 'Aqidah', q: '📖 Which scripture was revealed to Prophet Musa (AS)?', ans: 'The Tawrat (Torah)', opts: ['The Tawrat (Torah)', 'The Zabur', 'The Injil', 'The Quran'], hint: 'Zabur → Dawud, Injil → Isa, Tawrat → Musa, Quran → Muhammad (ﷺ).' },
      { sec: 'aqidah', sub: 'Aqidah', q: '🐳 Which Prophet prayed "La ilaha illa Anta Subhanaka..." inside the whale?', ans: 'Prophet Yunus (AS)', opts: ['Prophet Yunus (AS)', 'Prophet Ibrahim (AS)', 'Prophet Ismail (AS)', 'Prophet Yusuf (AS)'], hint: 'Allah accepted his heartfelt dua and saved him!' },
      { sec: 'aqidah', sub: 'Aqidah', q: '🕋 Which Prophet and his son rebuilt the Kaaba in Makkah?', ans: 'Ibrahim & Ismail (AS)', opts: ['Ibrahim & Ismail (AS)', 'Musa & Harun (AS)', 'Yaqub & Yusuf (AS)', 'Dawud & Sulayman (AS)'], hint: 'They prayed for Makkah to be a city of peace!' },
      // Pray & Wudu
      { sec: 'pray', sub: 'How to Pray', q: '🕌 How many obligatory (Fard) Rak’ahs are in the 5 daily prayers combined?', ans: '17', opts: ['17', '10', '15', '20'], hint: 'Fajr (2) + Dhuhr (4) + Asr (4) + Maghrib (3) + Isha (4) = 17!' },
      { sec: 'pray', sub: 'Wudu', q: '💧 Which body part is wiped with wet hands (not washed 3 times) during Wudu?', ans: 'The head (Masah)', opts: ['The head (Masah)', 'The face', 'The arms', 'The feet'], hint: 'We wipe over the head and ears once with wet hands!' },
      { sec: 'pray', sub: 'How to Pray', q: '🗣️ What do we say to end our prayer while turning right and left?', ans: 'Assalamu Alaikum wa Rahmatullah', opts: ['Assalamu Alaikum wa Rahmatullah', 'Allahu Akbar', 'Bismillah', 'Sami’Allahu liman hamidah'], hint: 'This closing greeting is called the Taslim!' },
      // Umrah
      { sec: 'umrah', sub: 'How to Umrah', q: '📍 What is the boundary point called where pilgrims enter Ihram for Umrah or Hajj?', ans: 'Miqat', opts: ['Miqat', 'Minbar', 'Mihrab', 'Mina'], hint: 'Pilgrims make Niyyah and wear Ihram before crossing the Miqat!' },
      { sec: 'umrah', sub: 'How to Umrah', q: '🕌 After finishing 7 rounds of Tawaf, how many Rak’ahs do we pray near Maqam Ibrahim?', ans: '2 Rak’ahs', opts: ['2 Rak’ahs', '4 Rak’ahs', '7 Rak’ahs', '1 Rak’ah'], hint: 'Then we drink Zamzam water and head to Safa!' },
      { sec: 'umrah', sub: 'How to Umrah', q: '⛰️ On which hill does Sa’i begin, and on which hill does it end?', ans: 'Starts at Safa, ends at Marwah', opts: ['Starts at Safa, ends at Marwah', 'Starts at Marwah, ends at Safa', 'Starts at Mina, ends at Arafat', 'Starts at Uhud, ends at Safa'], hint: 'Safa → Marwah is lap 1; lap 7 ends at Marwah!' },
      // Hajj
      { sec: 'hajj', sub: 'How to Hajj', q: '⛺ On the 8th of Dhul-Hijjah (Yawm al-Tarwiyah), where do pilgrims stay first?', ans: 'Mina', opts: ['Mina', 'Madinah', 'Jeddah', 'Taif'], hint: 'Mina is famous as the City of Tents!' },
      { sec: 'hajj', sub: 'How to Hajj', q: '🌙 After sunset on the Day of Arafat (9th Dhul-Hijjah), where do pilgrims go to sleep and collect pebbles?', ans: 'Muzdalifah', opts: ['Muzdalifah', 'Safa', 'Cave Hira', 'Badr'], hint: 'Pilgrims pray Maghrib & Isha combined and gather small pebbles there!' },
      { sec: 'hajj', sub: 'How to Hajj', q: '🪨 On the 10th of Dhul-Hijjah, what symbolic ritual do pilgrims perform in Mina?', ans: 'Stoning Jamrat al-Aqabah', opts: ['Stoning Jamrat al-Aqabah', 'Fasting all day', 'Climbing Cave Hira', 'Sailing a ship'], hint: 'Throwing 7 small pebbles remembering Prophet Ibrahim rejecting Shaytan!' },
      // Ramadan & Manners
      { sec: 'manners', sub: 'Ramadan', q: '✨ Which blessed night in the last 10 nights of Ramadan is "better than a thousand months"?', ans: 'Laylatul Qadr', opts: ['Laylatul Qadr', 'Day of Ashura', 'First of Muharram', 'Mid-Sha’ban'], hint: 'The night the Holy Quran first began to be revealed!' },
      { sec: 'manners', sub: 'Manners', q: '💰 What is the charity given before Eid al-Fitr prayer so everyone can celebrate?', ans: 'Zakat al-Fitr', opts: ['Zakat al-Fitr', 'A fine', 'Rent', 'A loan'], hint: 'It purifies the fast and helps families in need enjoy Eid!' },
      { sec: 'manners', sub: 'Seerah', q: '⛰️ In which cave did Prophet Muhammad (ﷺ) receive the very first revelation ("Iqra!")?', ans: 'Cave Hira', opts: ['Cave Hira', 'Cave Thawr', 'Mount Safa', 'Mount Marwah'], hint: 'Located on Jabal al-Noor near Makkah!' }
    ],
    age10_12: [
      // Quran
      { sec: 'quran', sub: 'Quran', q: '📖 Which verse in Surah Al-Baqarah (2:255) is known as the greatest verse in the Quran?', ans: 'Ayat al-Kursi', opts: ['Ayat al-Kursi', 'First verse of Al-Falaq', 'Last verse of Al-Masad', 'First verse of Al-Fil'], hint: 'The Verse of the Throne — describing Allah’s majesty and knowledge!' },
      { sec: 'quran', sub: 'Quran', q: '📖 Which Surah is recommended to recite every Friday (Jumu’ah) for spiritual light?', ans: 'Surah Al-Kahf', opts: ['Surah Al-Kahf', 'Surah Al-Quraish', 'Surah Al-Ma’un', 'Surah Al-Humazah'], hint: 'Chapter 18 — The Cave!' },
      { sec: 'quran', sub: 'Quran', q: '📖 What is the science of reciting the Quran with proper pronunciation and rules called?', ans: 'Tajweed', opts: ['Tajweed', 'Fiqh', 'Seerah', 'Tafsir'], hint: 'Giving every Arabic letter its right and due!' },
      // Hadith
      { sec: 'hadith', sub: 'Hadith', q: '🎯 The famous first Hadith in Sahih al-Bukhari states: "Actions are judged by..."', ans: 'Intentions (Niyyah)', opts: ['Intentions (Niyyah)', 'Wealth', 'Speed', 'Popularity'], hint: 'Innama al-a’malu bin-niyyat!' },
      { sec: 'hadith', sub: 'Hadith', q: '📖 Which two books are known as the "Sahihayn" (two most authentic Hadith collections)?', ans: 'Sahih al-Bukhari & Sahih Muslim', opts: ['Sahih al-Bukhari & Sahih Muslim', 'Tafsir & Fiqh', 'Quran & Injil', 'Muwatta & Seerah'], hint: 'Compiled by Imam al-Bukhari and Imam Muslim!' },
      { sec: 'hadith', sub: 'Hadith', q: '⏳ In Hadith, what are the 3 deeds that continue rewarding a person even after passing away (Sadaqah Jariyah)?', ans: 'Ongoing charity, beneficial knowledge, righteous child praying', opts: ['Ongoing charity, beneficial knowledge, righteous child praying', 'Big house, fast car, gold coins', 'Fame, trophies, crowns', 'Travel, sleep, games'], hint: 'Knowledge that benefits others keeps earning rewards!' },
      // Dua
      { sec: 'dua', sub: 'Daily Duas', q: '🤲 What comprehensive Quranic dua asks for good in this world AND the Hereafter?', ans: 'Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah', opts: ['Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah', 'Bismillah', 'Ghufranaka', 'Yarhamukallah'], hint: 'Surah Al-Baqarah 2:201 — the Prophet’s (ﷺ) most frequent dua!' },
      { sec: 'dua', sub: 'Daily Duas', q: '🌙 What dua is specifically recommended to recite on Laylatul Qadr?', ans: 'Allahumma innaka Afuwwun tuhibbul afwa fa’fu anni', opts: ['Allahumma innaka Afuwwun tuhibbul afwa fa’fu anni', 'Subhana Rabbiyal Adheem', 'Sami’Allahu liman hamidah', 'Labbayk Allahumma'], hint: 'O Allah, You are Most Forgiving and love to forgive, so forgive me!' },
      { sec: 'dua', sub: 'Daily Duas', q: '⚖️ What is the prayer of seeking Allah’s guidance before making an important choice called?', ans: 'Salat al-Istikharah', opts: ['Salat al-Istikharah', 'Salat al-Eid', 'Salat al-Kusuf', 'Salat al-Tarawih'], hint: 'Pray 2 voluntary Rak’ahs and recite the Dua of Istikharah!' },
      // Aqidah
      { sec: 'aqidah', sub: 'Aqidah', q: '⭐ Who are the 5 Messengers of Strong Resolve (Ulul Azm)?', ans: 'Nuh, Ibrahim, Musa, Isa, Muhammad', opts: ['Nuh, Ibrahim, Musa, Isa, Muhammad', 'Adam, Idris, Hud, Salih, Lut', 'Yusuf, Dawud, Sulayman, Yunus, Ayyub', 'Harun, Zakariya, Yahya, Ilyas, Ismail'], hint: 'Peace and blessings be upon all Prophets of Allah!' },
      { sec: 'aqidah', sub: 'Aqidah', q: '✨ What does "Ihsan" mean according to the Hadith of Jibreel?', ans: 'Worshipping Allah as if you see Him', opts: ['Worshipping Allah as if you see Him', 'Only fasting on Mondays', 'Reading fast', 'Traveling far'], hint: 'And even though you do not see Him, know that He sees you!' },
      { sec: 'aqidah', sub: 'Aqidah', q: '🌟 Which pillar of Iman means believing in Allah’s divine decree (both good and trials)?', ans: 'Belief in Al-Qadr', opts: ['Belief in Al-Qadr', 'Belief in Angels', 'Belief in Books', 'Zakah'], hint: 'The 6th Pillar of Iman!' },
      // Pray & Wudu
      { sec: 'pray', sub: 'How to Pray', q: '🕌 What is the special Friday congregational prayer with a Khutbah (sermon) called?', ans: 'Salat al-Jumu’ah', opts: ['Salat al-Jumu’ah', 'Salat al-Witr', 'Salat al-Duha', 'Salat al-Fajr'], hint: 'It replaces Dhuhr on Fridays (2 Rak’ahs in congregation)!' },
      { sec: 'pray', sub: 'Wudu', q: '🏜️ If clean water is unavailable or harmful, what dry purification replaces Wudu?', ans: 'Tayammum', opts: ['Tayammum', 'Ghusl', 'Tawaf', 'Qasr'], hint: 'Lightly striking clean earth/dust and wiping face and hands!' },
      { sec: 'pray', sub: 'How to Pray', q: '✈️ What is shortening 4-Rak’ah prayers (Dhuhr, Asr, Isha) to 2 Rak’ahs while traveling called?', ans: 'Qasr', opts: ['Qasr', 'Witr', 'Sujud Sahw', 'Tahajjud'], hint: 'A mercy from Allah for travelers!' },
      // Umrah
      { sec: 'umrah', sub: 'How to Umrah', q: '🕋 What are the 3 main pillars (Arkan) of Umrah?', ans: 'Ihram, Tawaf, and Sa’i', opts: ['Ihram, Tawaf, and Sa’i', 'Arafat, Mina, and Muzdalifah', 'Suhoor, Iftar, and Eid', 'Adhan, Iqamah, and Khutbah'], hint: 'Followed by Halq or Taqsir to exit Ihram!' },
      { sec: 'umrah', sub: 'How to Umrah', q: '🟢 Between the green lights during Sa’i, what do men do in memory of Hajar (AS)?', ans: 'Walk briskly / jog lightly', opts: ['Walk briskly / jog lightly', 'Sit down', 'Stop talking', 'Turn back'], hint: 'Women continue walking at a normal, comfortable pace.' },
      { sec: 'umrah', sub: 'How to Umrah', q: '🚫 Which action is NOT allowed while in the state of Ihram?', ans: 'Applying perfume or cutting nails/hair', opts: ['Applying perfume or cutting nails/hair', 'Drinking Zamzam', 'Making Dua', 'Reciting Quran'], hint: 'Ihram teaches humility, simplicity, and peace!' },
      // Hajj
      { sec: 'hajj', sub: 'How to Hajj', q: '🕋 What are the 3 types of Hajj pilgrims can choose?', ans: 'Tamattu’, Qiran, and Ifrad', opts: ['Tamattu’, Qiran, and Ifrad', 'Fajr, Dhuhr, and Asr', 'Safa, Marwah, and Mina', 'Wudu, Ghusl, and Tayammum'], hint: 'Tamattu’ combines Umrah first, then Hajj with a break in between!' },
      { sec: 'hajj', sub: 'How to Hajj', q: '🔄 Which Tawaf is an essential pillar of Hajj performed on or after the 10th of Dhul-Hijjah?', ans: 'Tawaf al-Ifadah', opts: ['Tawaf al-Ifadah', 'Tawaf al-Qudum', 'Sa’i', 'Ruku'], hint: 'Without Tawaf al-Ifadah, Hajj is not complete!' },
      { sec: 'hajj', sub: 'How to Hajj', q: '👋 What is the final Tawaf performed right before leaving Makkah after Hajj?', ans: 'Tawaf al-Wada’ (Farewell Tawaf)', opts: ['Tawaf al-Wada’ (Farewell Tawaf)', 'Tawaf al-Qudum', 'Talbiyah', 'Ihram'], hint: 'Saying a heartfelt farewell to the House of Allah!' },
      // Ramadan & Manners
      { sec: 'manners', sub: 'Ramadan', q: '💰 What is the standard annual rate of Zakah on eligible savings kept for one lunar year?', ans: '2.5%', opts: ['2.5%', '10%', '25%', '50%'], hint: 'One-fortieth (1/40) to purify wealth and support the needy!' },
      { sec: 'manners', sub: 'Seerah', q: '🤝 Who was the first Caliph of Islam and the Prophet’s (ﷺ) companion in Cave Thawr?', ans: 'Abu Bakr al-Siddiq (RA)', opts: ['Abu Bakr al-Siddiq (RA)', 'Umar ibn al-Khattab (RA)', 'Uthman ibn Affan (RA)', 'Ali ibn Abi Talib (RA)'], hint: 'Called Al-Siddiq (the Truthful)!' },
      { sec: 'manners', sub: 'Manners', q: '⚖️ What is the Islamic concept of keeping promises and returning things trusted to you?', ans: 'Amanah (Trustworthiness)', opts: ['Amanah (Trustworthiness)', 'Pride', 'Laziness', 'Anger'], hint: 'Even before Prophethood, Muhammad (ﷺ) was called Al-Amin (the Trustworthy)!' }
    ]
  },

  ar: {
    age4_5: [
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما اسم كتاب الله المنزل على نبينا محمد ﷺ؟', ans: 'القرآن الكريم', opts: ['القرآن الكريم', 'القاموس', 'القصة', 'الأطلس'], hint: 'نقرؤه كل يوم ونحفظ منه سوراً جميلة!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما هي أول سورة في القرآن الكريم؟', ans: 'سورة الفاتحة', opts: ['سورة الفاتحة', 'سورة الناس', 'سورة الفلق', 'سورة الكوثر'], hint: 'نقرؤها في كل ركعة من الصلاة!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ماذا نقول قبل أن نبدأ قراءة القرآن؟', ans: 'بسم الله', opts: ['بسم الله', 'تصبح على خير', 'إلى اللقاء', 'شكراً'], hint: 'نستعيذ بالله ثم نقول بسم الله الرحمن الرحيم!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '😊 علّمنا النبي ﷺ أن تبسمك في وجه أخيك...', ans: 'صدقة', opts: ['صدقة', 'لعب', 'نوم', 'غضب'], hint: 'الابتسامة اللطيفة تكسبنا حسنات!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '💧 قال النبي ﷺ: الطهور (النظافة) شطر...', ans: 'الإيمان', opts: ['الإيمان', 'اللعب', 'الأكل', 'السفر'], hint: 'المسلم يحب النظافة دائماً!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '🤝 ما هي تحية الإسلام الجميلة؟', ans: 'السلام عليكم', opts: ['السلام عليكم', 'مع السلامة', 'مرحباً فقط', 'إلى اللقاء'], hint: 'ونرد عليها: وعليكم السلام ورحمة الله!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🍽️ ماذا نقول قبل الأكل؟', ans: 'بسم الله', opts: ['بسم الله', 'الحمد لله', 'سبحان الله', 'آمين'], hint: 'نبدأ طعامنا باسم الله!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🙏 ماذا نقول بعد أن ننتهي من الطعام؟', ans: 'الحمد لله', opts: ['الحمد لله', 'بسم الله', 'تصبح على خير', 'أهلاً'], hint: 'نشكر الله على نعمه!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🤧 ماذا يقول المسلم عندما يعطس؟', ans: 'الحمد لله', opts: ['الحمد لله', 'بسم الله', 'الله أكبر', 'أهلاً'], hint: 'فيقول له من سمعه: يرحمك الله!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '🌟 من خلق الشمس والقمر والأشجار والناس؟', ans: 'الله سبحانه وتعالى', opts: ['الله سبحانه وتعالى', 'الملوك', 'الأشجار', 'الروبوتات'], hint: 'الله هو الخالق لكل شيء!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '🕌 من هو خاتم الأنبياء والمرسلين؟', ans: 'نبينا محمد ﷺ', opts: ['نبينا محمد ﷺ', 'آدم عليه السلام', 'نوح عليه السلام', 'موسى عليه السلام'], hint: 'أرسله الله رحمة للعالمين!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '☝️ كم إلهاً نعبد في الإسلام؟', ans: 'إله واحد هو الله', opts: ['إله واحد هو الله', 'اثنان', 'ثلاثة', 'أربعة'], hint: 'لا إله إلا الله وحده لا شريك له!' },
      { sec: 'pray', sub: 'الوضوء والصلاة', q: '🕌 كم صلاة مفروضة نصليها في اليوم والليلة؟', ans: '5 صلوات', opts: ['5 صلوات', 'صلاتان', '3 صلوات', '10 صلوات'], hint: 'الفجر والظهر والعصر والمغرب والعشاء!' },
      { sec: 'pray', sub: 'الوضوء', q: '💧 ماذا نفعل بالماء النظيف قبل أن نصلي؟', ans: 'نتوضأ', opts: ['نتوضأ', 'نرسم', 'نركض', 'ننام'], hint: 'الوضوء يطهرنا قبل الصلاة!' },
      { sec: 'pray', sub: 'الصلاة', q: '🧭 إلى أين نتجه عندما نصلي؟', ans: 'الكعبة المشرفة', opts: ['الكعبة المشرفة', 'المدرسة', 'الحديقة', 'الجبل'], hint: 'الكعبة في مكة المكرمة هي قبلتنا!' },
      { sec: 'umrah', sub: 'العمرة', q: '🕋 في أي مدينة تقع الكعبة المشرفة؟', ans: 'مكة المكرمة', opts: ['مكة المكرمة', 'القاهرة', 'باريس', 'لندن'], hint: 'يسافر المسلمون إليها لأداء العمرة والحج!' },
      { sec: 'umrah', sub: 'العمرة', q: '🔄 كم شوطاً نطوف حول الكعبة في العمرة؟', ans: '7 أشواط', opts: ['7 أشواط', 'شوطان', '4 أشواط', '10 أشواط'], hint: 'نطوف حول الكعبة 7 مرات!' },
      { sec: 'umrah', sub: 'العمرة', q: '💧 ما اسم الماء المبارك في مكة المكرمة؟', ans: 'ماء زمزم', opts: ['ماء زمزم', 'عصير', 'حليب', 'شاي'], hint: 'ماء مبارك نشربه في الحرم المكي!' },
      { sec: 'hajj', sub: 'الحج', q: '🕋 الحج هو الركن الخامس من أركان...', ans: 'الإسلام', opts: ['الإسلام', 'الرياضة', 'الرسم', 'الشتاء'], hint: 'لمن استطاع إليه سبيلاً!' },
      { sec: 'hajj', sub: 'الحج', q: '🎉 ما اسم العيد السعيد الذي يأتي في موسم الحج؟', ans: 'عيد الأضحى', opts: ['عيد الأضحى', 'يوم الشجرة', 'رأس السنة', 'عيد الربيع'], hint: 'يأتي في اليوم العاشر من ذي الحجة!' },
      { sec: 'hajj', sub: 'الحج', q: '🤍 ما لون ثياب الإحرام البسيطة التي يرتديها الرجال في الحج؟', ans: 'أبيض', opts: ['أبيض', 'أحمر', 'أزرق', 'أخضر'], hint: 'ثوبان أبيضان يدلان على المساواة والصفاء!' },
      { sec: 'manners', sub: 'الصيام والأخلاق', q: '🌙 في أي شهر مبارك يصوم المسلمون؟', ans: 'شهر رمضان', opts: ['شهر رمضان', 'يناير', 'مارس', 'يوليو'], hint: 'شهر الصيام والقرآن والخير!' },
      { sec: 'manners', sub: 'الأخلاق', q: '✋ بأي يد علّمنا الإسلام أن نأكل؟', ans: 'اليد اليمنى', opts: ['اليد اليمنى', 'اليد اليسرى', 'كلتا القدمين', 'بلا يد'], hint: 'سمِّ الله وكل بيمينك!' },
      { sec: 'manners', sub: 'الأخلاق', q: '❤️ من هم أحق الناس ببرّنا وطاعتنا واحترامنا؟', ans: 'الوالدان (أمي وأبي)', opts: ['الوالدان (أمي وأبي)', 'الألعاب فقط', 'لا أحد', 'الدمى'], hint: 'وبالوالدين إحساناً!' }
    ],
    age6_7: [
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 كم عدد سور القرآن الكريم؟', ans: '114 سورة', opts: ['114 سورة', '50 سورة', '99 سورة', '30 سورة'], hint: 'من سورة الفاتحة إلى سورة الناس!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما هي أقصر سورة في القرآن الكريم؟', ans: 'سورة الكوثر', opts: ['سورة الكوثر', 'سورة البقرة', 'سورة يس', 'سورة الملك'], hint: 'تتكون من 3 آيات فقط!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 من هو الملك الذي نزل بالقرآن على النبي محمد ﷺ؟', ans: 'جبريل عليه السلام', opts: ['جبريل عليه السلام', 'ميكائيل', 'إسرافيل', 'مالك'], hint: 'هو أمين الوحي!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '📖 قال النبي ﷺ: «خيركم من تعلّم القرآن و...»', ans: 'علّمه', opts: ['علّمه', 'نسيه', 'خبّأه', 'تركه'], hint: 'تعلم القرآن وتعليمه أعظم خير!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '🗣️ علّمنا النبي ﷺ: «من كان يؤمن بالله واليوم الآخر فليقل خيراً أو...»', ans: 'ليصمت', opts: ['ليصمت', 'ليصرخ', 'ليغضب', 'ليهرب'], hint: 'نقول الكلام الطيب فقط!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '📜 ما معنى كلمة «الحديث النبوي»؟', ans: 'أقوال وأفعال النبي ﷺ', opts: ['أقوال وأفعال النبي ﷺ', 'اسم مدينة', 'نوع طعام', 'فصل من السنة'], hint: 'نتعلم منه سيرة وأخلاق نبينا ﷺ!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '📚 ما الدعاء القرآني الجميل الذي نقوله قبل المذاكرة؟', ans: 'ربِّ زدني علماً', opts: ['ربِّ زدني علماً', 'الحمد لله', 'يرحمك الله', 'عيد مبارك'], hint: 'نطلب من الله أن يزيدنا علماً نافعاً!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '😴 ماذا نقول قبل النوم؟', ans: 'باسمك اللهم أموت وأحيا', opts: ['باسمك اللهم أموت وأحيا', 'غفرانك', 'لبيك اللهم لبيك', 'يرحمك الله'], hint: 'وعند الاستيقاظ نقول: الحمد لله الذي أحيانا...' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🕌 بأي قدم ندخل المسجد؟', ans: 'القدم اليمنى', opts: ['القدم اليمنى', 'القدم اليسرى', 'بالقفز', 'للخلف'], hint: 'ندخل باليمنى ونقول: اللهم افتح لي أبواب رحمتك!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '☝️ كم عدد أركان الإسلام؟', ans: '5 أركان', opts: ['5 أركان', '3 أركان', '6 أركان', '8 أركان'], hint: 'الشهادتان، الصلاة، الزكاة، الصوم، الحج!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '✨ كم عدد أركان الإيمان؟', ans: '6 أركان', opts: ['6 أركان', '4 أركان', '5 أركان', '7 أركان'], hint: 'الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '🚢 من هو النبي الذي صنع السفينة بأمر الله؟', ans: 'نوح عليه السلام', opts: ['نوح عليه السلام', 'داود عليه السلام', 'يوسف عليه السلام', 'يونس عليه السلام'], hint: 'دعا قومه إلى توحيد الله طويلاً!' },
      { sec: 'pray', sub: 'الوضوء والصلاة', q: '🌅 ما اسم صلاة الفجر وكم عدد ركعاتها؟', ans: 'الفجر · ركعتان', opts: ['الفجر · ركعتان', 'الفجر · 4 ركعات', 'المغرب · ركعتان', 'العشاء · ركعة'], hint: 'نصليها قبل شروق الشمس!' },
      { sec: 'pray', sub: 'الصلاة', q: '🌇 كم عدد ركعات صلاة المغرب؟', ans: '3 ركعات', opts: ['3 ركعات', 'ركعتان', '4 ركعات', '5 ركعات'], hint: 'نصليها بعد غروب الشمس مباشرة!' },
      { sec: 'pray', sub: 'الصلاة', q: '🙇 ماذا نقول في الركوع؟', ans: 'سبحان ربي العظيم', opts: ['سبحان ربي العظيم', 'سبحان ربي الأعلى', 'السلام عليكم', 'الله أكبر فقط'], hint: 'وفي السجود نقول: سبحان ربي الأعلى!' },
      { sec: 'umrah', sub: 'العمرة', q: '🔄 ما اسم الدوران حول الكعبة 7 أشواط؟', ans: 'الطواف', opts: ['الطواف', 'السعي', 'الوضوء', 'الركوع'], hint: 'نبدأ كل شوط من عند الحجر الأسود!' },
      { sec: 'umrah', sub: 'العمرة', q: '⛰️ ما اسم المشي 7 أشواط بين الصفا والمروة؟', ans: 'السعي', opts: ['السعي', 'الطواف', 'الإحرام', 'التسليم'], hint: 'يذكرنا بالسيدة هاجر رضي الله عنها!' },
      { sec: 'umrah', sub: 'العمرة', q: '✂️ ما هي الخطوة الأخيرة للتحلل من العمرة؟', ans: 'الحلق أو التقصير', opts: ['الحلق أو التقصير', 'النوم', 'القفز', 'الأكل'], hint: 'يحلق الرجل شعره أو يقصره، والمرأة تقص قدر أنملة!' },
      { sec: 'hajj', sub: 'الحج', q: '📅 في أي شهر هجري يكون الحج؟', ans: 'ذو الحجة', opts: ['ذو الحجة', 'رمضان', 'محرم', 'صفر'], hint: 'الشهر الثاني عشر في التقويم الهجري!' },
      { sec: 'hajj', sub: 'الحج', q: '⛰️ ما هو أعظم ركن في الحج قال عنه النبي ﷺ «الحج عرفة»؟', ans: 'الوقوف بعرفة', opts: ['الوقوف بعرفة', 'زيارة السوق', 'ركوب السفينة', 'الصيام'], hint: 'يكون في اليوم التاسع من ذي الحجة!' },
      { sec: 'hajj', sub: 'الحج', q: '📣 ما هي التلبية التي يرددها الحجاج والمعتمرون؟', ans: 'لبيك اللهم لبيك', opts: ['لبيك اللهم لبيك', 'السلام عليكم', 'بسم الله', 'غفرانك'], hint: 'لبيك اللهم لبيك، لبيك لا شريك لك لبيك!' },
      { sec: 'manners', sub: 'رمضان', q: '🌙 ما اسم الوجبة التي نفطر عليها عند غروب الشمس في رمضان؟', ans: 'الإفطار', opts: ['الإفطار', 'السحور', 'الغداء', 'الرحلة'], hint: 'السنة أن نفطر على التمر والماء!' },
      { sec: 'manners', sub: 'رمضان', q: '🌅 ما اسم الوجبة المباركة التي نأكلها قبل الفجر في رمضان؟', ans: 'السحور', opts: ['السحور', 'الإفطار', 'العشاء', 'الضيافة'], hint: 'قال النبي ﷺ: تسحروا فإن في السحور بركة!' },
      { sec: 'manners', sub: 'السيرة', q: '🏙️ إلى أي مدينة هاجر النبي محمد ﷺ؟', ans: 'المدينة المنورة', opts: ['المدينة المنورة', 'الدوحة', 'القاهرة', 'دمشق'], hint: 'فيها المسجد النبوي الشريف!' }
    ],
    age8_9: [
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 إلى كم جزءاً ينقسم القرآن الكريم؟', ans: '30 جزءاً', opts: ['30 جزءاً', '10 أجزاء', '50 جزءاً', '114 جزءاً'], hint: 'كثير من المسلمين يقرؤون جزءاً كل يوم في رمضان!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما هي أطول سورة في القرآن الكريم؟', ans: 'سورة البقرة', opts: ['سورة البقرة', 'سورة الفاتحة', 'سورة الإخلاص', 'سورة الكهف'], hint: 'عدد آياتها 286 آية وفيها آية الكرسي!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما السورة التي تعدل ثلث القرآن في الأجر؟', ans: 'سورة الإخلاص', opts: ['سورة الإخلاص', 'سورة المسد', 'سورة الفيل', 'سورة قريش'], hint: 'قل هو الله أحد!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '❤️ قال النبي ﷺ: «لا يؤمن أحدكم حتى يحب لأخيه ما يحب...»', ans: 'لنفسه', opts: ['لنفسه', 'للذهب', 'للمال فقط', 'لا أحد'], hint: 'حديث عظيم في المحبة والأخوة!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '💪 قال النبي ﷺ: «ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند...»', ans: 'الغضب', opts: ['الغضب', 'النوم', 'الجوع', 'السباق'], hint: 'ضبط النفس عند الغضب قوة حقيقية!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '🌱 من غرس شجرة فأكل منها طير أو إنسان كان له بها...', ans: 'صدقة', opts: ['صدقة', 'خسارة', 'دين', 'لا شيء'], hint: 'الإسلام يشجع على الإحسان للطبيعة والكائنات!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '👨‍👩‍👧 لمن ندعو بقولنا «ربِّ ارحمهما كما ربياني صغيراً»؟', ans: 'للوالدين', opts: ['للوالدين', 'للأمطار', 'للسفر', 'للطعام'], hint: 'من أجمل الأدعية للوالدين في القرآن!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🚗 متى نقول «سبحان الذي سخّر لنا هذا وما كنا له مقرنين»؟', ans: 'عند ركوب السيارة والسفر', opts: ['عند ركوب السيارة والسفر', 'عند الأكل', 'عند النوم', 'عند العطاس'], hint: 'دعاء الركوب والسفر المأثور!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🚪 ماذا نقول عند الخروج من الخلاء (الحمام) بالقدم اليمنى؟', ans: 'غفرانك', opts: ['غفرانك', 'لبيك', 'يرحمك الله', 'باسمك أموت'], hint: 'ندخل باليسرى ونخرج باليمنى ونقول: غفرانك!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '📖 ما الكتاب الذي أنزله الله على نبيه موسى عليه السلام؟', ans: 'التوراة', opts: ['التوراة', 'الزبور', 'الإنجيل', 'القرآن'], hint: 'الزبور لداود، والإنجيل لعيسى، والتوراة لموسى!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '🐳 من النبي الذي دعا «لا إله إلا أنت سبحانك إني كنت من الظالمين» في بطن الحوت؟', ans: 'يونس عليه السلام', opts: ['يونس عليه السلام', 'إبراهيم عليه السلام', 'يوسف عليه السلام', 'إسماعيل عليه السلام'], hint: 'فاستجاب الله له ونجّاه من الغم!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '🕋 من هما النبيان اللذان رفعا قواعد الكعبة المشرفة؟', ans: 'إبراهيم وإسماعيل عليهما السلام', opts: ['إبراهيم وإسماعيل عليهما السلام', 'موسى وهارون', 'داود وسليمان', 'يعقوب ويوسف'], hint: 'ودعوا الله أن يجعل مكة بلداً آمناً!' },
      { sec: 'pray', sub: 'الصلاة', q: '🕌 ما مجموع ركعات الصلوات الخمس المفروضة في اليوم والليلة؟', ans: '17 ركعة', opts: ['17 ركعة', '10 ركعات', '15 ركعة', '20 ركعة'], hint: '2 فجر + 4 ظهر + 4 عصر + 3 مغرب + 4 عشاء = 17!' },
      { sec: 'pray', sub: 'الوضوء', q: '💧 أي عضو يُمسح بالماء ولا يُغسل 3 مرات في الوضوء؟', ans: 'الرأس', opts: ['الرأس', 'الوجه', 'اليدان', 'القدمان'], hint: 'نمسح الرأس والأذنين مرة واحدة بالماء!' },
      { sec: 'pray', sub: 'الصلاة', q: '🗣️ ماذا نقول في ختام الصلاة عند الالتفات يميناً ويساراً؟', ans: 'السلام عليكم ورحمة الله', opts: ['السلام عليكم ورحمة الله', 'الله أكبر', 'سمع الله لمن حمده', 'بسم الله'], hint: 'هذا يسمى التسليم!' },
      { sec: 'umrah', sub: 'العمرة', q: '📍 ما اسم المكان الذي يحرم منه المعتمر أو الحاج قبل دخول مكة؟', ans: 'الميقات', opts: ['الميقات', 'المنبر', 'المحراب', 'منى'], hint: 'ننوي الإحرام قبل تجاوز الميقات!' },
      { sec: 'umrah', sub: 'العمرة', q: '🕌 بعد إتمام 7 أشواط من الطواف، كم ركعة نصلي خلف مقام إبراهيم؟', ans: 'ركعتان', opts: ['ركعتان', '4 ركعات', '7 ركعات', 'ركعة واحدة'], hint: 'ثم نشرب ماء زمزم ونتجه إلى الصفا!' },
      { sec: 'umrah', sub: 'العمرة', q: '⛰️ من أين يبدأ السعي وأين ينتهي؟', ans: 'يبدأ بالصفا وينتهي بالمروة', opts: ['يبدأ بالصفا وينتهي بالمروة', 'يبدأ بالمروة وينتهي بالصفا', 'يبدأ بمنى وينتهي بعرفة', 'يبدأ بأحد وينتهي بالصفا'], hint: 'من الصفا إلى المروة شوط واحد، والشوط السابع ينتهي بالمروة!' },
      { sec: 'hajj', sub: 'الحج', q: '⛺ أين يبيت الحجاج في اليوم الثامن من ذي الحجة (يوم التروية)؟', ans: 'منى', opts: ['منى', 'المدينة', 'جدة', 'الطائف'], hint: 'تُعرف منى بمدينة الخيام!' },
      { sec: 'hajj', sub: 'الحج', q: '🌙 بعد غروب شمس يوم عرفة، أين يبيت الحجاج ويجمعون الحصى؟', ans: 'مزدلفة', opts: ['مزدلفة', 'الصفا', 'غار حراء', 'بدر'], hint: 'يصلون فيها المغرب والعشاء جمعاً وقصراً!' },
      { sec: 'hajj', sub: 'الحج', q: '🪨 ما النسك الذي يؤديه الحجاج في منى يوم العيد (10 ذي الحجة)؟', ans: 'رمي جمرة العقبة بـ 7 حصيات', opts: ['رمي جمرة العقبة بـ 7 حصيات', 'صيام اليوم كاملاً', 'صعود غار حراء', 'ركوب السفينة'], hint: 'اقتداءً بسيدنا إبراهيم عليه السلام!' },
      { sec: 'manners', sub: 'رمضان', q: '✨ ما الليلة المباركة في العشر الأواخر من رمضان التي هي خير من ألف شهر؟', ans: 'ليلة القدر', opts: ['ليلة القدر', 'يوم عاشوراء', 'أول محرم', 'نصف شعبان'], hint: 'إنا أنزلناه في ليلة القدر!' },
      { sec: 'manners', sub: 'رمضان', q: '💰 ما الزكاة التي نخرجها قبل صلاة عيد الفطر لإسعاد الفقراء؟', ans: 'زكاة الفطر', opts: ['زكاة الفطر', 'غرامة', 'إيجار', 'قرض'], hint: 'طُهرة للصائم وطُعمة للمساكين!' },
      { sec: 'manners', sub: 'السيرة', q: '⛰️ في أي غار نزل أول الوحي «اقرأ» على النبي محمد ﷺ؟', ans: 'غار حراء', opts: ['غار حراء', 'غار ثور', 'جبل الصفا', 'جبل المروة'], hint: 'في جبل النور بمكة المكرمة!' }
    ],
    age10_12: [
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما هي أعظم آية في القرآن الكريم وتقع في سورة البقرة؟', ans: 'آية الكرسي', opts: ['آية الكرسي', 'أول سورة الفلق', 'آخر سورة المسد', 'أول سورة الفيل'], hint: 'الله لا إله إلا هو الحي القيوم!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما السورة التي يُستحب قراءتها كل يوم جمعة؟', ans: 'سورة الكهف', opts: ['سورة الكهف', 'سورة قريش', 'سورة الماعون', 'سورة الهمزة'], hint: 'تضيء للمسلم نوراً ما بين الجمعتين!' },
      { sec: 'quran', sub: 'القرآن الكريم', q: '📖 ما العلم الذي يضبط مخارج الحروف وتلاوة القرآن بشكل صحيح؟', ans: 'علم التجويد', opts: ['علم التجويد', 'علم الجغرافيا', 'علم الفلك', 'علم الحساب'], hint: 'ورتّل القرآن ترتيلاً!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '🎯 أول حديث في صحيح البخاري: «إنما الأعمال...»', ans: 'بالنيات', opts: ['بالنيات', 'بالمال', 'بالسرعة', 'بالشهرة'], hint: 'وإنما لكل امرئ ما نوى!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '📖 ما هما الكتابان المعروفان بالصحيحين في الحديث النبوي؟', ans: 'صحيح البخاري وصحيح مسلم', opts: ['صحيح البخاري وصحيح مسلم', 'التفسير والفقه', 'السيرة والتاريخ', 'الأدب والنحو'], hint: 'أصح الكتب بعد كتاب الله تعالى!' },
      { sec: 'hadith', sub: 'الحديث النبوي', q: '⏳ أي الأعمال الثلاثة لا ينقطع أجرها بعد الموت؟', ans: 'صدقة جارية، علم ينتفع به، ولد صالح يدعو له', opts: ['صدقة جارية، علم ينتفع به، ولد صالح يدعو له', 'بيت كبير ومال كثير وذهب', 'شهرة وكؤوس وتيجان', 'سفر ولعب ونوم'], hint: 'حديث الصدقة الجارية المشهور!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🤲 ما الدعاء الجامع لخيري الدنيا والآخرة الذي كان يكثر منه النبي ﷺ؟', ans: 'ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار', opts: ['ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار', 'بسم الله فقط', 'غفرانك', 'يرحمك الله'], hint: 'من سورة البقرة آية 201!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '🌙 ما الدعاء المستحب في ليلة القدر؟', ans: 'اللهم إنك عفو تحب العفو فاعفُ عني', opts: ['اللهم إنك عفو تحب العفو فاعفُ عني', 'سبحان ربي العظيم', 'سمع الله لمن حمده', 'لبيك اللهم'], hint: 'علّمه النبي ﷺ للسيدة عائشة رضي الله عنها!' },
      { sec: 'dua', sub: 'الأدعية والأذكار', q: '⚖️ ما الصلاة التي نصليها لطلب خيرة الله عند اتخاذ قرار مهم؟', ans: 'صلاة الاستخارة', opts: ['صلاة الاستخارة', 'صلاة العيد', 'صلاة الكسوف', 'صلاة التراويح'], hint: 'ركعتان من غير الفريضة ثم دعاء الاستخارة!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '⭐ من هم الأنبياء الخمسة «أولو العزم» من الرسل؟', ans: 'نوح وإبراهيم وموسى وعيسى ومحمد', opts: ['نوح وإبراهيم وموسى وعيسى ومحمد', 'آدم وإدريس وهود وصالح ولوط', 'يوسف وداود وسليمان ويونس وأيوب', 'هارون وزكريا ويحيى وإلياس وإسماعيل'], hint: 'عليهم جميعاً أفضل الصلاة والسلام!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '✨ ما معنى «الإحسان» في حديث جبريل عليه السلام؟', ans: 'أن تعبد الله كأنك تراه', opts: ['أن تعبد الله كأنك تراه', 'صيام الإثنين فقط', 'القراءة بسرعة', 'السفر الطويل'], hint: 'فإن لم تكن تراه فإنه يراك!' },
      { sec: 'aqidah', sub: 'العقيدة', q: '🌟 ما الركن السادس من أركان الإيمان؟', ans: 'الإيمان بالقدر خيره وشره', opts: ['الإيمان بالقدر خيره وشره', 'الزكاة', 'الصيام', 'الحج'], hint: 'أن نؤمن بأن كل شيء بقدر الله وحكمته!' },
      { sec: 'pray', sub: 'الصلاة', q: '🕌 ما الصلاة الأسبوعية التي تسبقها خطبتان وتُصلّى ركعتين جماعة؟', ans: 'صلاة الجمعة', opts: ['صلاة الجمعة', 'صلاة الوتر', 'صلاة الضحى', 'صلاة الفجر'], hint: 'عيد الأسبوع للمسلمين!' },
      { sec: 'pray', sub: 'الطهارة', q: '🏜️ ماذا نفعل بدلاً من الوضوء إذا لم نجد الماء أو تضررنا باستعماله؟', ans: 'التيمم', opts: ['التيمم', 'الطواف', 'القصر', 'السعي'], hint: 'ضربة خفيفة على الصعيد الطاهر ومسح الوجه والكفين!' },
      { sec: 'pray', sub: 'الصلاة', q: '✈️ ما اسم تقصير الصلاة الرباعية إلى ركعتين أثناء السفر؟', ans: 'القصر', opts: ['القصر', 'الوتر', 'سجود السهو', 'التهجد'], hint: 'رخصة ورحمة من الله للمسافر!' },
      { sec: 'umrah', sub: 'العمرة', q: '🕋 ما هي أركان العمرة الثلاثة الأساسية؟', ans: 'الإحرام والطواف والسعي', opts: ['الإحرام والطواف والسعي', 'عرفة ومنى ومزدلفة', 'السحور والإفطار والعيد', 'الأذان والإقامة والخطبة'], hint: 'ثم التحلل بالحلق أو التقصير!' },
      { sec: 'umrah', sub: 'العمرة', q: '🟢 ماذا يفعل الرجال بين العلمين الأخضرين أثناء السعي؟', ans: 'الهرولة (المشي السريع)', opts: ['الهرولة (المشي السريع)', 'الجلوس', 'التوقف تماماً', 'الرجوع للخلف'], hint: 'بينما تمشي النساء مشياً عادياً!' },
      { sec: 'umrah', sub: 'العمرة', q: '🚫 أي مما يلي يُعد من محظورات الإحرام؟', ans: 'وضع الطيب (العطر) أو قص الأظافر', opts: ['وضع الطيب (العطر) أو قص الأظافر', 'شرب ماء زمزم', 'الدعاء', 'قراءة القرآن'], hint: 'الإحرام يعلّمنا التواضع والسكينة!' },
      { sec: 'hajj', sub: 'الحج', q: '🕋 ما هي أنواع الحج (الأنساك) الثلاثة؟', ans: 'التمتع والقِران والإفراد', opts: ['التمتع والقِران والإفراد', 'الفجر والظهر والعصر', 'الصفا والمروة ومنى', 'الوضوء والغسل والتيمم'], hint: 'التمتع: عمرة ثم تحلل ثم حج!' },
      { sec: 'hajj', sub: 'الحج', q: '🔄 ما الطواف الذي يُعد ركناً لا يتم الحج إلا به يوم العيد أو بعده؟', ans: 'طواف الإفاضة', opts: ['طواف الإفاضة', 'طواف القدوم', 'السعي', 'الركوع'], hint: 'ثم طواف الوداع عند مغادرة مكة!' },
      { sec: 'hajj', sub: 'الحج', q: '👋 ما اسم الطواف الأخير قبل مغادرة مكة بعد انتهاء الحج؟', ans: 'طواف الوداع', opts: ['طواف الوداع', 'طواف القدوم', 'التلبية', 'الإحرام'], hint: 'ليكون آخر عهد الحاج بالبيت الحرام!' },
      { sec: 'manners', sub: 'الزكاة', q: '💰 كم نسبة الزكاة الواجبة في المال المدّخر إذا بلغ النصاب وحال عليه الحول؟', ans: '2.5% (ربع العشر)', opts: ['2.5% (ربع العشر)', '10%', '25%', '50%'], hint: 'تطهر المال وتعين الفقراء والمحتاجين!' },
      { sec: 'manners', sub: 'السيرة', q: '🤝 من هو أول الخلفاء الراشدين ورفيق النبي ﷺ في غار ثور؟', ans: 'أبو بكر الصديق رضي الله عنه', opts: ['أبو بكر الصديق رضي الله عنه', 'عمر بن الخطاب', 'عثمان بن عفان', 'علي بن أبي طالب'], hint: 'لُقّب بالصدّيق لشدة تصديقه!' },
      { sec: 'manners', sub: 'الأخلاق', q: '⚖️ بأي لقب جميل عُرف النبي محمد ﷺ في مكة قبل البعثة؟', ans: 'الصادق الأمين', opts: ['الصادق الأمين', 'الملك القوي', 'التاجر الغني', 'الشاعر'], hint: 'كان الناس يثقون به ويحفظون أماناتهم عنده!' }
    ]
  },

  fr: {
    age4_5: [
      { sec: 'quran', sub: 'Coran', q: '📖 Quel est le livre sacré des musulmans ?', ans: 'Le Coran', opts: ['Le Coran', 'Un dictionnaire', 'Un atlas', 'Un album'], hint: 'Révélé au Prophète Muhammad (ﷺ) !' },
      { sec: 'quran', sub: 'Coran', q: '📖 Quelle est la toute première sourate du Coran ?', ans: 'Al-Fatiha', opts: ['Al-Fatiha', 'An-Nas', 'Al-Falaq', 'Al-Kawthar'], hint: 'On la récite dans chaque prière !' },
      { sec: 'hadith', sub: 'Hadith', q: '😊 Le Prophète (ﷺ) a enseigné que sourire à quelqu’un est...', ans: 'Une aumône (Sadaqa)', opts: ['Une aumône (Sadaqa)', 'Interdit', 'Inutile', 'Pour dormir'], hint: 'Un joli sourire apporte des bonnes actions !' },
      { sec: 'hadith', sub: 'Hadith', q: '🤝 Comment les musulmans se saluent-ils ?', ans: 'Assalamu Alaikum', opts: ['Assalamu Alaikum', 'Au revoir', 'Bonne nuit', 'Bravo'], hint: 'Cela signifie : Que la paix soit sur vous !' },
      { sec: 'dua', sub: 'Invocations', q: '🍽️ Que dit-on avant de manger ?', ans: 'Bismillah', opts: ['Bismillah', 'Alhamdulillah', 'SubhanAllah', 'Amine'], hint: 'Au nom d’Allah !' },
      { sec: 'dua', sub: 'Invocations', q: '🙏 Que dit-on après avoir mangé ou éternué ?', ans: 'Alhamdulillah', opts: ['Alhamdulillah', 'Bismillah', 'Bonsoir', 'Bonjour'], hint: 'Louange à Allah !' },
      { sec: 'aqidah', sub: 'Foi (Aqida)', q: '🌟 Qui a créé le soleil, la lune, les arbres et les humains ?', ans: 'Allah', opts: ['Allah', 'Les rois', 'Les robots', 'Les nuages'], hint: 'Allah est le Créateur de tout !' },
      { sec: 'aqidah', sub: 'Foi (Aqida)', q: '🕌 Qui est le dernier Prophète d’Allah ?', ans: 'Le Prophète Muhammad (ﷺ)', opts: ['Le Prophète Muhammad (ﷺ)', 'Adam', 'Nouh', 'Moussa'], hint: 'Le Messager d’Allah !' },
      { sec: 'pray', sub: 'Prière & Wudu', q: '🕌 Combien de prières obligatoires y a-t-il par jour ?', ans: '5 prières', opts: ['5 prières', '2 prières', '3 prières', '10 prières'], hint: 'Fajr, Dhuhr, Asr, Maghrib et Isha !' },
      { sec: 'pray', sub: 'Ablutions', q: '💧 Que fait-on avec de l’eau propre avant de prier ?', ans: 'Les ablutions (Wudu)', opts: ['Les ablutions (Wudu)', 'Dessiner', 'Courir', 'Dormir'], hint: 'On se lave les mains, le visage, les bras, la tête et les pieds !' },
      { sec: 'umrah', sub: 'Omra', q: '🕋 Dans quelle ville sainte se trouve la Kaaba ?', ans: 'La Mecque', opts: ['La Mecque', 'Paris', 'Le Caire', 'Londres'], hint: 'Les musulmans se tournent vers La Mecque pour prier !' },
      { sec: 'umrah', sub: 'Omra', q: '🔄 Combien de tours fait-on autour de la Kaaba pendant la Omra ?', ans: '7 tours', opts: ['7 tours', '2 tours', '4 tours', '12 tours'], hint: 'Cela s’appelle le Tawaf !' },
      { sec: 'hajj', sub: 'Hajj', q: '🎉 Quelle belle fête a lieu pendant le Hajj ?', ans: 'Aïd al-Adha', opts: ['Aïd al-Adha', 'Nouvel An', 'Printemps', 'Anniversaire'], hint: 'La fête du Sacrifice !' },
      { sec: 'hajj', sub: 'Hajj', q: '🤍 De quelle couleur est le vêtement d’Ihram des hommes ?', ans: 'Blanc', opts: ['Blanc', 'Rouge', 'Bleu', 'Vert'], hint: 'Deux tissus blancs simples !' },
      { sec: 'manners', sub: 'Ramadan & Morale', q: '🌙 Pendant quel mois sacré les musulmans jeûnent-ils ?', ans: 'Ramadan', opts: ['Ramadan', 'Janvier', 'Mars', 'Juillet'], hint: 'Le mois du jeûne et du Coran !' },
      { sec: 'manners', sub: 'Morale', q: '✋ Avec quelle main l’Islam enseigne-t-il de manger ?', ans: 'La main droite', opts: ['La main droite', 'La main gauche', 'Les pieds', 'Les coudes'], hint: 'Dis Bismillah et mange de la main droite !' }
    ],
    age6_7: [
      { sec: 'quran', sub: 'Coran', q: '📖 Combien de sourates compte le Saint Coran ?', ans: '114', opts: ['114', '50', '99', '30'], hint: 'De Al-Fatiha jusqu’à An-Nas !' },
      { sec: 'quran', sub: 'Coran', q: '📖 Quel ange a transmis le Coran au Prophète (ﷺ) ?', ans: 'L’Ange Jibril', opts: ['L’Ange Jibril', 'Mikaïl', 'Israfil', 'Malik'], hint: 'L’ange de la révélation !' },
      { sec: 'hadith', sub: 'Hadith', q: '💧 Le Prophète (ﷺ) a dit : « La propreté est la moitié de... »', ans: 'La foi (Iman)', opts: ['La foi (Iman)', 'La nuit', 'La classe', 'La course'], hint: 'Rester propre fait partie de la foi !' },
      { sec: 'hadith', sub: 'Hadith', q: '🗣️ Le Prophète (ﷺ) a dit : « Dis du bien ou... »', ans: 'Garde le silence', opts: ['Garde le silence', 'Crie fort', 'Cours vite', 'Oublie'], hint: 'Parlons toujours avec gentillesse !' },
      { sec: 'dua', sub: 'Invocations', q: '📚 Que signifie l’invocation « Rabbi zidni ilma » ?', ans: 'Seigneur, augmente ma science', opts: ['Seigneur, augmente ma science', 'Bonne nuit', 'Donne-moi un jouet', 'Allons jouer'], hint: 'Idéal à dire avant d’étudier !' },
      { sec: 'dua', sub: 'Invocations', q: '🕌 Par quel pied entre-t-on dans la mosquée ?', ans: 'Le pied droit', opts: ['Le pied droit', 'Le pied gauche', 'En sautant', 'À reculons'], hint: 'Pied droit pour entrer, pied gauche pour sortir !' },
      { sec: 'aqidah', sub: 'Aqida', q: '☝️ Combien y a-t-il de Piliers de l’Islam ?', ans: '5', opts: ['5', '3', '6', '8'], hint: 'Shahada, Salat, Zakat, Sawm et Hajj !' },
      { sec: 'aqidah', sub: 'Aqida', q: '✨ Combien y a-t-il de Piliers de la Foi (Iman) ?', ans: '6', opts: ['6', '4', '5', '9'], hint: 'Allah, Anges, Livres, Messagers, Jour Dernier, Destin !' },
      { sec: 'pray', sub: 'Prière', q: '🌅 Quelle est la prière de l’aube (2 rak’ats) ?', ans: 'Fajr', opts: ['Fajr', 'Dhuhr', 'Asr', 'Isha'], hint: 'Avant le lever du soleil !' },
      { sec: 'pray', sub: 'Prière', q: '🙇 Comment s’appelle la prosternation dans la prière ?', ans: 'Sujud', opts: ['Sujud', 'Ruku', 'Tawaf', 'Wudu'], hint: 'On dit : Subhana Rabbiyal A’la !' },
      { sec: 'umrah', sub: 'Omra', q: '⛰️ Comment s’appellent les 7 allers-retours entre Safa et Marwah ?', ans: 'Le Sa’i', opts: ['Le Sa’i', 'Le Tawaf', 'L’Ihram', 'Le Wudu'], hint: 'En souvenir de Hajar cherchant de l’eau pour Ismaïl !' },
      { sec: 'umrah', sub: 'Omra', q: '💧 Comment s’appelle l’eau bénie de La Mecque ?', ans: 'Zamzam', opts: ['Zamzam', 'Nil', 'Seine', 'Pluie'], hint: 'Les pèlerins en boivent après le Tawaf !' },
      { sec: 'hajj', sub: 'Hajj', q: '📅 Pendant quel mois islamique a lieu le Hajj ?', ans: 'Dhul-Hijjah', opts: ['Dhul-Hijjah', 'Ramadan', 'Muharram', 'Safar'], hint: 'Le 12e mois du calendrier lunaire !' },
      { sec: 'hajj', sub: 'Hajj', q: '⛰️ Quel est le jour le plus important du Hajj ?', ans: 'Le jour d’Arafat', opts: ['Le jour d’Arafat', 'Le lundi', 'Le 1er janvier', 'L’hiver'], hint: 'Le 9 Dhul-Hijjah !' },
      { sec: 'manners', sub: 'Ramadan', q: '🌙 Comment s’appelle le repas qui rompt le jeûne au coucher du soleil ?', ans: 'Iftar', opts: ['Iftar', 'Suhoor', 'Goûter', 'Déjeuner'], hint: 'On rompt le jeûne avec des dattes et de l’eau !' },
      { sec: 'manners', sub: 'Sira', q: '🏙️ Vers quelle ville le Prophète (ﷺ) a-t-il émigré (Hégire) ?', ans: 'Médine', opts: ['Médine', 'Doha', 'Le Caire', 'Tunis'], hint: 'La ville de la Mosquée du Prophète !' }
    ],
    age8_9: [
      { sec: 'quran', sub: 'Coran', q: '📖 En combien de Juz (parties égales) le Coran est-il divisé ?', ans: '30', opts: ['30', '10', '50', '114'], hint: '1 Juz par jour pendant le mois de Ramadan !' },
      { sec: 'quran', sub: 'Coran', q: '📖 Quelle est la plus longue sourate du Coran ?', ans: 'Al-Baqarah', opts: ['Al-Baqarah', 'Al-Fatiha', 'Al-Ikhlas', 'Al-Kawthar'], hint: '286 versets, incluant Ayat al-Kursi !' },
      { sec: 'hadith', sub: 'Hadith', q: '❤️ « Nul ne croit vraiment tant qu’il n’aime pas pour son frère ce qu’il aime pour... »', ans: 'Lui-même', opts: ['Lui-même', 'De l’or', 'Personne', 'Un jeu'], hint: 'Un célèbre hadith sur la fraternité !' },
      { sec: 'hadith', sub: 'Hadith', q: '💪 Selon le Hadith, le véritable homme fort est celui qui se maîtrise quand il est...', ans: 'En colère', opts: ['En colère', 'Fatigué', 'En vacances', 'Rapide'], hint: 'Maîtriser sa colère est une grande force !' },
      { sec: 'dua', sub: 'Invocations', q: '👨‍👩‍👧 Pour qui prie-t-on dans « Rabbir hamhuma kama rabbayani saghira » ?', ans: 'Nos parents', opts: ['Nos parents', 'La pluie', 'Les jouets', 'Le voyage'], hint: 'Seigneur, fais-leur miséricorde comme ils m’ont élevé petit !' },
      { sec: 'dua', sub: 'Invocations', q: '🚪 Que dit-on en sortant des toilettes du pied droit ?', ans: 'Ghufranaka', opts: ['Ghufranaka', 'Labbayk', 'Yarhamukallah', 'Bismillah'], hint: 'Je Te demande pardon, ô Allah !' },
      { sec: 'aqidah', sub: 'Aqida', q: '🐳 Quel Prophète a prié dans le ventre de la baleine ?', ans: 'Le Prophète Younous (AS)', opts: ['Le Prophète Younous (AS)', 'Ibrahim (AS)', 'Moussa (AS)', 'Youssouf (AS)'], hint: 'La ilaha illa Anta Subhanaka...' },
      { sec: 'aqidah', sub: 'Aqida', q: '🕋 Qui a reconstruit la Kaaba avec son fils Ismaïl ?', ans: 'Le Prophète Ibrahim (AS)', opts: ['Le Prophète Ibrahim (AS)', 'Moussa (AS)', 'Dawoud (AS)', 'Nouh (AS)'], hint: 'Ibrahim et Ismaïl (paix sur eux) !' },
      { sec: 'pray', sub: 'Prière', q: '🕌 Combien de rak’ats obligatoires y a-t-il au total dans les 5 prières ?', ans: '17', opts: ['17', '10', '15', '20'], hint: '2 + 4 + 4 + 3 + 4 = 17 !' },
      { sec: 'pray', sub: 'Ablutions', q: '💧 Quelle partie du corps essuie-t-on une fois avec les mains mouillées pendant le Wudu ?', ans: 'La tête', opts: ['La tête', 'Le visage', 'Les bras', 'Les pieds'], hint: 'On essuie la tête et les oreilles une seule fois !' },
      { sec: 'umrah', sub: 'Omra', q: '📍 Comment s’appelle la limite où le pèlerin entre en état d’Ihram ?', ans: 'Le Miqat', opts: ['Le Miqat', 'Le Minbar', 'Le Mihrab', 'Mina'], hint: 'On y fait l’intention de la Omra ou du Hajj !' },
      { sec: 'umrah', sub: 'Omra', q: '⛰️ Où commence le Sa’i et où se termine-t-il ?', ans: 'Commence à Safa, finit à Marwah', opts: ['Commence à Safa, finit à Marwah', 'Commence à Marwah, finit à Safa', 'Commence à Mina, finit à Arafat', 'Autour de la Kaaba'], hint: '7 trajets : Safa → Marwah est le 1er !' },
      { sec: 'hajj', sub: 'Hajj', q: '⛺ Où campent les pèlerins le 8 Dhul-Hijjah (ville des tentes) ?', ans: 'À Mina', opts: ['À Mina', 'À Médine', 'À Djeddah', 'À Taïf'], hint: 'Avant de partir pour Arafat le 9 !' },
      { sec: 'hajj', sub: 'Hajj', q: '🌙 Où dorment les pèlerins après Arafat pour ramasser les petits cailloux ?', ans: 'À Muzdalifah', opts: ['À Muzdalifah', 'À Safa', 'À la grotte Hira', 'À Badr'], hint: 'Le soir du 9 Dhul-Hijjah !' },
      { sec: 'manners', sub: 'Ramadan', q: '✨ Quelle nuit bénie de Ramadan est « meilleure que mille mois » ?', ans: 'Laylatul Qadr', opts: ['Laylatul Qadr', 'Achoura', 'Le 1er Muharram', 'Le vendredi'], hint: 'Dans les 10 dernières nuits de Ramadan !' },
      { sec: 'manners', sub: 'Sira', q: '⛰️ Dans quelle grotte le Prophète (ﷺ) a-t-il reçu la première révélation (« Iqra ») ?', ans: 'La grotte Hira', opts: ['La grotte Hira', 'La grotte Thawr', 'Le mont Safa', 'Le mont Uhud'], hint: 'Sur le mont de la Lumière (Jabal an-Nour) !' }
    ],
    age10_12: [
      { sec: 'quran', sub: 'Coran', q: '📖 Quel est le plus grand verset du Coran (Sourate Al-Baqarah 2:255) ?', ans: 'Ayat al-Kursi', opts: ['Ayat al-Kursi', 'Le 1er verset d’Al-Falaq', 'Al-Masad', 'Al-Fil'], hint: 'Le Verset du Trône !' },
      { sec: 'quran', sub: 'Coran', q: '📖 Quelle science enseigne les règles de prononciation correcte du Coran ?', ans: 'Le Tajwid', opts: ['Le Tajwid', 'La géographie', 'Le commerce', 'L’algèbre'], hint: 'Donner à chaque lettre arabe son droit !' },
      { sec: 'hadith', sub: 'Hadith', q: '🎯 Premier hadith de Sahih al-Bukhari : « Les actes ne valent que par... »', ans: 'Les intentions (Niyyah)', opts: ['Les intentions (Niyyah)', 'La richesse', 'La vitesse', 'La taille'], hint: 'Innama al-a’malu bin-niyyat !' },
      { sec: 'hadith', sub: 'Hadith', q: '📖 Quels sont les deux recueils de hadiths les plus authentiques ?', ans: 'Sahih al-Bukhari & Sahih Muslim', opts: ['Sahih al-Bukhari & Sahih Muslim', 'Tafsir & Fiqh', 'Atlas & Sira', 'Coran & Zabur'], hint: 'Les deux Sahihs !' },
      { sec: 'dua', sub: 'Invocations', q: '⚖️ Comment s’appelle la prière de consultation pour demander guidance à Allah ?', ans: 'Salat al-Istikharah', opts: ['Salat al-Istikharah', 'Salat al-Aïd', 'Salat al-Kusuf', 'Tarawih'], hint: '2 rak’ats suivies de l’invocation d’Istikhara !' },
      { sec: 'dua', sub: 'Invocations', q: '🌙 Quelle invocation est spécialement recommandée durant Laylatul Qadr ?', ans: 'Allahumma innaka Afuwwun tuhibbul afwa fa’fu anni', opts: ['Allahumma innaka Afuwwun tuhibbul afwa fa’fu anni', 'Subhana Rabbiyal Adheem', 'Ghufranaka', 'Labbayk'], hint: 'Ô Allah, Tu es Pardonneur et Tu aimes pardonner, pardonne-moi !' },
      { sec: 'aqidah', sub: 'Aqida', q: '✨ Que signifie « Al-Ihsan » (l’excellence spirituelle) ?', ans: 'Adorer Allah comme si tu Le voyais', opts: ['Adorer Allah comme si tu Le voyais', 'Jeûner seulement le lundi', 'Lire très vite', 'Voyager loin'], hint: 'Car même si tu ne Le vois pas, Lui te voit !' },
      { sec: 'aqidah', sub: 'Aqida', q: '⭐ Qui sont les 5 Messagers de la ferme résolution (Ulul Azm) ?', ans: 'Nouh, Ibrahim, Moussa, Issa, Muhammad', opts: ['Nouh, Ibrahim, Moussa, Issa, Muhammad', 'Adam, Idris, Houd, Salih, Lout', 'Youssouf, Dawoud, Sulayman, Younous, Ayyoub', 'Haroun, Zakariya, Yahya, Ilyas, Ismaïl'], hint: 'Que la paix soit sur eux tous !' },
      { sec: 'pray', sub: 'Purification', q: '🏜️ Quelle purification sèche remplace le Wudu en l’absence d’eau ?', ans: 'Le Tayammum', opts: ['Le Tayammum', 'Le Ghusl', 'Le Tawaf', 'Le Qasr'], hint: 'Avec de la terre ou pierre pure !' },
      { sec: 'pray', sub: 'Prière', q: '✈️ Comment appelle-t-on le fait de raccourcir les prières de 4 rak’ats à 2 en voyage ?', ans: 'Le Qasr', opts: ['Le Qasr', 'Le Witr', 'Le Sujud Sahw', 'Le Tahajjud'], hint: 'Une facilité offerte par Allah aux voyageurs !' },
      { sec: 'umrah', sub: 'Omra', q: '🕋 Quels sont les 3 piliers essentiels de la Omra ?', ans: 'Ihram, Tawaf et Sa’i', opts: ['Ihram, Tawaf et Sa’i', 'Arafat, Mina et Muzdalifah', 'Suhoor, Iftar et Aïd', 'Adhan, Iqamah et Khutbah'], hint: 'Suivis du rasage ou de la coupe des cheveux !' },
      { sec: 'umrah', sub: 'Omra', q: '🚫 Qu’est-ce qui est interdit en état d’Ihram ?', ans: 'Se parfumer ou couper ongles/cheveux', opts: ['Se parfumer ou couper ongles/cheveux', 'Boire Zamzam', 'Faire des invocations', 'Lire le Coran'], hint: 'L’Ihram apprend l’humilité et la paix !' },
      { sec: 'hajj', sub: 'Hajj', q: '🔄 Quel Tawaf est un pilier obligatoire du Hajj accompli dès le 10 Dhul-Hijjah ?', ans: 'Tawaf al-Ifadah', opts: ['Tawaf al-Ifadah', 'Tawaf al-Qudum', 'Le Sa’i', 'Le Ruku'], hint: 'Sans lui, le Hajj n’est pas complet !' },
      { sec: 'hajj', sub: 'Hajj', q: '👋 Quel est le dernier Tawaf accompli juste avant de quitter La Mecque ?', ans: 'Tawaf al-Wada’ (d’adieu)', opts: ['Tawaf al-Wada’ (d’adieu)', 'Tawaf al-Qudum', 'La Talbiyah', 'L’Ihram'], hint: 'Un dernier adieu à la Maison d’Allah !' },
      { sec: 'manners', sub: 'Zakat', q: '💰 Quel est le taux annuel standard de la Zakat sur l’épargne éligible ?', ans: '2,5 %', opts: ['2,5 %', '10 %', '25 %', '50 %'], hint: 'Un quarantième pour purifier ses biens et aider les nécessiteux !' },
      { sec: 'manners', sub: 'Sira', q: '🤝 Quel surnom portait le Prophète (ﷺ) avant la Révélation ?', ans: 'Al-Amin (le Digne de confiance)', opts: ['Al-Amin (le Digne de confiance)', 'Le Roi', 'Le Poète', 'Le Riche'], hint: 'Tout le monde lui confiait ses biens en sécurité !' }
    ]
  }
};

/* Interactive Step-by-Step Illustrated Guides with 1-Tap Voice Read-Aloud */
window.ISLAMIC_GUIDES = {
  wudu: {
    icon: '💧',
    title: { en: 'How to Make Wudu (Ablution)', ar: 'كيف نتوضأ خطوة بخطوة', fr: 'Comment faire les Ablutions (Wudu)' },
    steps: [
      { n: 1, icon: '❤️', ar: 'النية وقول: بسم الله', en: 'Make intention (Niyyah) in your heart and say "Bismillah".', arDesc: 'أنوي الوضوء في قلبي وأقول: بسم الله.', fr: 'Fais l’intention dans ton cœur et dis « Bismillah ».' },
      { n: 2, icon: '🤲', ar: 'غسل الكفين 3 مرات', en: 'Wash both hands up to the wrists 3 times (between fingers too!).', arDesc: 'أغسل كفّيّ ثلاث مرات وأخلّل بين الأصابع.', fr: 'Lave tes deux mains jusqu’aux poignets 3 fois.' },
      { n: 3, icon: '👄', ar: 'المضمضة والاستنشاق 3 مرات', en: 'Rinse your mouth 3 times and gently rinse your nose 3 times.', arDesc: 'أتمضمض ثلاث مرات وأستنشق الماء وأستنثر ثلاث مرات.', fr: 'Rince ta bouche 3 fois puis ton nez doucement 3 fois.' },
      { n: 4, icon: '😊', ar: 'غسل الوجه 3 مرات', en: 'Wash your whole face 3 times from forehead to chin, ear to ear.', arDesc: 'أغسل وجهي كاملاً ثلاث مرات من منبت الشعر إلى الذقن.', fr: 'Lave tout ton visage 3 fois, du front au menton.' },
      { n: 5, icon: '💪', ar: 'غسل اليدين إلى المرفقين 3 مرات', en: 'Wash your right arm up to the elbow 3 times, then your left arm 3 times.', arDesc: 'أغسل يدي اليمنى إلى المرفق 3 مرات، ثم اليسرى 3 مرات.', fr: 'Lave ton bras droit jusqu’au coude 3 fois, puis le gauche.' },
      { n: 6, icon: '💆', ar: 'مسح الرأس والأذنين مرة واحدة', en: 'Wipe your wet hands over your head once (front to back) and wipe your ears.', arDesc: 'أمسح رأسي وأذنيّ بالماء مرة واحدة.', fr: 'Passe tes mains mouillées sur ta tête et tes oreilles 1 fois.' },
      { n: 7, icon: '🦶', ar: 'غسل القدمين إلى الكعبين 3 مرات', en: 'Wash your right foot up to the ankle 3 times, then your left foot 3 times.', arDesc: 'أغسل قدمي اليمنى إلى الكعبين 3 مرات، ثم اليسرى 3 مرات.', fr: 'Lave ton pied droit jusqu’à la cheville 3 fois, puis le gauche.' },
      { n: 8, icon: '✨', ar: 'أشهد أن لا إله إلا الله وأن محمداً عبده ورسوله', en: 'Finish with the Dua: "Ash-hadu an la ilaha illallah wa ash-hadu anna Muhammadan abduhu wa rasuluh."', arDesc: 'أختم بدعاء الوضوء: أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله.', fr: 'Termine par : « Ash-hadu an la ilaha illallah wa ash-hadu anna Muhammadan abduhu wa rasuluh. »' }
    ]
  },
  pray: {
    icon: '🕌',
    title: { en: 'How to Pray (Salah) & 5 Daily Prayers', ar: 'كيف نصلي · والصلوات الخمس', fr: 'Comment faire la Prière (Salat)' },
    steps: [
      { n: 1, icon: '🧭', ar: 'الصلوات الخمس: الفجر (2)، الظهر (4)، العصر (4)، المغرب (3)، العشاء (4)', en: '5 Daily Prayers: Fajr (2), Dhuhr (4), Asr (4), Maghrib (3), Isha (4) — face the Qiblah (Kaaba)!', arDesc: 'استقبل القبلة وانوِ الصلاة. الركعات: الفجر 2، الظهر 4، العصر 4، المغرب 3، العشاء 4.', fr: '5 prières : Fajr (2), Dhuhr (4), Asr (4), Maghrib (3), Isha (4) — face à la Qibla !' },
      { n: 2, icon: '🙌', ar: 'تكبيرة الإحرام: الله أكبر', en: 'Raise both hands to ear/shoulder level and say "Allahu Akbar", then place right hand over left on chest.', arDesc: 'أرفع يديّ وأقول «الله أكبر» ثم أضع اليمنى على اليسرى على الصدر.', fr: 'Lève les mains et dis « Allahu Akbar », puis pose la main droite sur la gauche.' },
      { n: 3, icon: '📖', ar: 'قراءة سورة الفاتحة وسورة قصيرة', en: 'Recite Surah Al-Fatihah, say "Ameen", then recite a short Surah (like Al-Ikhlas) in the first 2 Rak’ahs.', arDesc: 'أقرأ سورة الفاتحة وأقول آمين، ثم أقرأ سورة قصيرة في أول ركعتين.', fr: 'Récite la sourate Al-Fatiha, dis « Amine », puis une courte sourate.' },
      { n: 4, icon: '🙇', ar: 'الركوع: سبحان ربي العظيم (3 مرات)', en: 'Say "Allahu Akbar", bow with back straight & hands on knees (Ruku), and say "Subhana Rabbiyal Adheem" 3×.', arDesc: 'أركع ويديّ على ركبتيّ وأقول: «سبحان ربي العظيم» 3 مرات.', fr: 'Incline-toi (Ruku) mains sur les genoux et dis 3× « Subhana Rabbiyal Adheem ».' },
      { n: 5, icon: '🧍', ar: 'الاعتدال: سمع الله لمن حمده، ربنا ولك الحمد', en: 'Stand straight again saying "Sami’Allahu liman hamidah, Rabbana wa lakal hamd."', arDesc: 'أعتدل قائماً وأقول: «سمع الله لمن حمده، ربنا ولك الحمد».', fr: 'Redresse-toi en disant : « Sami’Allahu liman hamidah, Rabbana wa lakal hamd. »' },
      { n: 6, icon: '🤲', ar: 'السجود: سبحان ربي الأعلى (3 مرات)', en: 'Say "Allahu Akbar", go down into Sujud (forehead, nose, palms, knees, toes) & say "Subhana Rabbiyal A’la" 3×.', arDesc: 'أسجد على الأعضاء السبعة وأقول: «سبحان ربي الأعلى» 3 مرات.', fr: 'Prosterne-toi (Sujud) et dis 3× « Subhana Rabbiyal A’la ».' },
      { n: 7, icon: '🧘', ar: 'الجلوس بين السجدتين: ربِّ اغفر لي', en: 'Sit up briefly saying "Rabbighfir li" (My Lord, forgive me), then do the 2nd Sujud!', arDesc: 'أجلس بين السجدتين وأقول «ربِّ اغفر لي» ثم أسجد السجدة الثانية.', fr: 'Assieds-toi en disant « Rabbighfir li », puis fais la 2e prosternation.' },
      { n: 8, icon: '🕊️', ar: 'التشهد والتسليم: السلام عليكم ورحمة الله', en: 'In the final sitting, recite At-Tashahhud + Salawat, then turn right & left saying "Assalamu Alaikum wa Rahmatullah".', arDesc: 'في الجلسة الأخيرة أقرأ التشهد والصلاة الإبراهيمية ثم أسلّم يميناً ويساراً.', fr: 'Récite le Tashahhud final puis salue à droite et à gauche : « Assalamu Alaikum wa Rahmatullah ».' }
    ]
  },
  umrah: {
    icon: '🕋',
    title: { en: 'How to Perform Umrah (Step-by-Step)', ar: 'كيف نؤدي العمرة خطوة بخطوة', fr: 'Comment faire la Omra (Étape par étape)' },
    steps: [
      { n: 1, icon: '🤍', ar: 'الإحرام من الميقات: لبيك اللهم عمرة', en: 'Cleanse (Ghusl), wear Ihram clothes, and at the Miqat make Niyyah: "Labbayk Allahumma Umrah."', arDesc: 'أغتسل وألبس الإحرام، وعند الميقات أنوي وأقول: «لبيك اللهم عمرة».', fr: 'Prends un bain (Ghusl), porte l’Ihram et dis au Miqat : « Labbayk Allahumma Umrah. »' },
      { n: 2, icon: '📣', ar: 'التلبية: لبيك اللهم لبيك، لبيك لا شريك لك لبيك', en: 'Recite the Talbiyah along the journey until you reach the Kaaba in Masjid al-Haram.', arDesc: 'أردد التلبية في الطريق حتى أصل إلى الكعبة المشرفة.', fr: 'Récite la Talbiyah sur le chemin jusqu’à la Kaaba.' },
      { n: 3, icon: '🔄', ar: 'الطواف حول الكعبة 7 أشواط', en: 'Walk 7 circles counter-clockwise around the Kaaba starting at the Black Stone, making lots of Dua!', arDesc: 'أطوف حول الكعبة 7 أشواط مبتدئاً من الحجر الأسود وأدعو الله.', fr: 'Fais 7 tours autour de la Kaaba (Tawaf) en partant de la Pierre Noire.' },
      { n: 4, icon: '💧', ar: 'صلاة ركعتين خلف مقام إبراهيم وشرب ماء زمزم', en: 'Pray 2 short Rak’ahs behind Maqam Ibrahim, then drink blessed Zamzam water and make Dua!', arDesc: 'أصلي ركعتين خلف مقام إبراهيم ثم أشرب من ماء زمزم وأدعو الله.', fr: 'Prie 2 rak’ats près de Maqam Ibrahim, puis bois de l’eau de Zamzam.' },
      { n: 5, icon: '⛰️', ar: 'السعي بين الصفا والمروة 7 أشواط', en: 'Walk 7 laps between Safa and Marwah (starts at Safa, ends at Marwah), remembering Hajar (AS)!', arDesc: 'أسعى بين الصفا والمروة 7 أشواط (أبدأ بالصفا وأنتهي بالمروة).', fr: 'Fais 7 trajets (Sa’i) entre Safa et Marwah (départ Safa, arrivée Marwah).' },
      { n: 6, icon: '✂️', ar: 'الحلق أو التقصير والتحلل من الإحرام', en: 'Men shave or trim their hair; women trim a small fingertip length. Mabrook — Umrah is complete!', arDesc: 'يحلق الرجل شعره أو يقصره وتقص المرأة قدر أنملة. تقبّل الله عمرتكم!', fr: 'Les hommes se rasent/coupent les cheveux, les femmes coupent une petite pointe. Omra terminée !' }
    ]
  },
  hajj: {
    icon: '⛺',
    title: { en: 'How to Perform Hajj (Days 8–13 Dhul-Hijjah)', ar: 'مناسك الحج خطوة بخطوة (8–13 ذو الحجة)', fr: 'Les étapes du Hajj (8–13 Dhul-Hijjah)' },
    steps: [
      { n: 1, icon: '⛺', ar: '8 ذو الحجة (يوم التروية): الإحرام والذهاب إلى منى', en: '8th Dhul-Hijjah: Enter Ihram ("Labbayk Allahumma Hajjan") and travel to the tent city of Mina.', arDesc: 'اليوم الثامن: يُحرم الحاج ويذهب إلى منى ويصلي فيها الصلوات قصراً.', fr: '8 Dhul-Hijjah : Entre en Ihram et campe à Mina (la ville des tentes).' },
      { n: 2, icon: '⛰️', ar: '9 ذو الحجة (يوم عرفة): الوقوف بعرفة والدعاء', en: '9th Dhul-Hijjah (Day of Arafat): The greatest day of Hajj! Pray Dhuhr & Asr combined and make heartfelt Dua until sunset.', arDesc: 'اليوم التاسع: أعظم أيام الحج! يقف الحاج في عرفة ويكثر من الدعاء والذكر حتى الغروب.', fr: '9 Dhul-Hijjah (Arafat) : Le grand jour du Hajj ! Invocations jusqu’au coucher du soleil.' },
      { n: 3, icon: '🌙', ar: 'ليلة العاشر: المبيت بمزدلفة وجمع الحصى', en: 'Night of 9th: Travel to Muzdalifah after sunset, pray Maghrib & Isha combined, sleep under the stars, and collect pebbles.', arDesc: 'بعد الغروب يتجه الحجاج إلى مزدلفة، يصلون المغرب والعشاء ويبيتون فيها ويجمعون الحصى.', fr: 'Soir du 9 : Nuit à Muzdalifah et collecte des petits cailloux.' },
      { n: 4, icon: '🪨', ar: '10 ذو الحجة (يوم العيد): رمي جمرة العقبة بـ 7 حصيات', en: '10th Dhul-Hijjah (Eid al-Adha): Return to Mina and throw 7 small pebbles at Jamrat al-Aqabah saying "Allahu Akbar".', arDesc: 'يوم العيد: يرمي الحاج جمرة العقبة الكبرى بـ 7 حصيات مكبّراً.', fr: '10 Dhul-Hijjah (Aïd al-Adha) : Lapidation de Jamrat al-Aqabah (7 cailloux).' },
      { n: 5, icon: '✂️', ar: 'الهدي (الأضحية) والحلق أو التقصير', en: 'Offer the sacrifice (Hady), then shave or trim hair to exit partial Ihram. Eid Mubarak!', arDesc: 'يذبح الهدي ثم يحلق أو يقصر شعره للتحلل الأول. عيد مبارك!', fr: 'Offrande du sacrifice (Hady), puis rasage ou coupe des cheveux.' },
      { n: 6, icon: '🕋', ar: 'طواف الإفاضة والسعي في مكة', en: 'Go to Makkah to perform Tawaf al-Ifadah (7× around Kaaba) and Sa’i (if needed) — now completely out of Ihram!', arDesc: 'يذهب إلى مكة لأداء طواف الإفاضة والسعي فيتحلل التحلل الأكبر.', fr: 'Accomplis le Tawaf al-Ifadah (7 tours) et le Sa’i à La Mecque.' },
      { n: 7, icon: '👋', ar: '11–13 ذو الحجة: أيام التشريق بمنى وطواف الوداع', en: '11–13th Dhul-Hijjah: Stone all 3 Jamarat in Mina, then finish with Tawaf al-Wada’ (Farewell Tawaf) before leaving Makkah!', arDesc: 'يرمي الجمرات الثلاث في منى أيام التشريق، ثم يختم بطواف الوداع. حج مبرور!', fr: '11–13 Dhul-Hijjah : Lapidation des 3 stèles à Mina, puis Tawaf d’adieu !' }
    ]
  },
  duas: {
    icon: '🤲',
    title: { en: 'Essential Daily Duas for Muslim Kids', ar: 'أدعية وأذكار يومية للطفل المسلم', fr: 'Invocations quotidiennes (Douas)' },
    steps: [
      { n: 1, icon: '🍽️', ar: 'بِسْمِ اللَّهِ — والْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا', en: 'Eating: Say "Bismillah" before eating, and "Alhamdulillahilladhi at’amana wa saqana" after eating!', arDesc: 'قبل الأكل: بسم الله. وبعد الأكل: الحمد لله الذي أطعمنا وسقانا وجعلنا مسلمين.', fr: 'Repas : « Bismillah » avant, et « Alhamdulillahilladhi at’amana wa saqana » après.' },
      { n: 2, icon: '😴', ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', en: 'Before Sleep: "Bismika Allahumma amutu wa ahya" (In Your name, O Allah, I sleep and I wake).', arDesc: 'قبل النوم: باسمك اللهم أموت وأحيا.', fr: 'Avant de dormir : « Bismika Allahumma amutu wa ahya. »' },
      { n: 3, icon: '☀️', ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', en: 'Waking Up: "Alhamdulillahilladhi ahyana ba’da ma amatana wa ilayhin-nushur."', arDesc: 'عند الاستيقاظ: الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.', fr: 'Au réveil : « Alhamdulillahilladhi ahyana ba’da ma amatana wa ilayhin-nushur. »' },
      { n: 4, icon: '📚', ar: 'رَبِّ زِدْنِي عِلْماً', en: 'Studying: "Rabbi zidni ilma" (My Lord, increase me in knowledge!).', arDesc: 'قبل الدراسة: ربِّ زدني علماً نافعاً.', fr: 'Avant d’étudier : « Rabbi zidni ilma » (Seigneur, augmente ma science).' },
      { n: 5, icon: '👨‍👩‍👧', ar: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيراً', en: 'For Parents: "Rabbir hamhuma kama rabbayani saghira" (My Lord, have mercy on them as they raised me!).', arDesc: 'للوالدين: ربِّ ارحمهما كما ربياني صغيراً.', fr: 'Pour les parents : « Rabbir hamhuma kama rabbayani saghira. »' },
      { n: 6, icon: '🚗', ar: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ', en: 'Traveling: "Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin."', arDesc: 'دعاء الركوب والسفر: سبحان الذي سخّر لنا هذا وما كنا له مقرنين.', fr: 'Voyage : « Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin. »' },
      { n: 7, icon: '🕌', ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', en: 'Entering Masjid (Right foot): "Allahummaftah li abwaba rahmatik" (O Allah, open the doors of Your mercy for me).', arDesc: 'دخول المسجد باليمنى: اللهم افتح لي أبواب رحمتك.', fr: 'Entrer à la mosquée : « Allahummaftah li abwaba rahmatik. »' },
      { n: 8, icon: '🏠', ar: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', en: 'Leaving Home: "Bismillahi tawakkaltu alallah, la hawla wa la quwwata illa billah."', arDesc: 'الخروج من البيت: بسم الله توكلت على الله، ولا حول ولا قوة إلا بالله.', fr: 'Sortir de la maison : « Bismillahi tawakkaltu alallah, la hawla wa la quwwata illa billah. »' }
    ]
  }
};
