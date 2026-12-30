import type { CruiseShip } from '@/lib/cruise-lines'

/**
 * The story of each ship, for the fleet section of a cruise line page. The
 * shared `cruise_lines` table serves every advisor, so these replace its short
 * descriptions on this site only. Each entry is [headline figure, story]. The
 * figure is null where sources disagree or none is confirmed. Facts were checked
 * in December 2026, see NOTES.md.
 */
type Story = [figure: string | null, story: string]

const SHIP_STORIES: Record<string, Record<string, Story>> = {
  'regent-seven-seas': {
    'Seven Seas Prestige': ['822 guests', 'The newest of the fleet, first sailing in December 2026. She is far larger than her sisters yet carries only a few more people, and you feel it as space: wide suites, quiet corners, eleven places to dine.'],
    'Seven Seas Splendor': ['Around 750 guests', 'Every room is a suite and every suite has a balcony, so the day starts the same way in any port: coffee outside, robe on, a new coastline sliding by.'],
    'Seven Seas Explorer': ['Around 750 guests', 'The ship that set the style for the ones that followed. Marble, art and long, slow dinners, with your shore excursions already taken care of when the gangway goes down.'],
    'Seven Seas Grandeur': ['Around 750 guests', 'Launched in 2023 and dressed for the evening. Come down early, take the long way past the art, and let dinner run as late as it likes.'],
    'Seven Seas Mariner': ['Around 700 guests', 'The first ship ever built with a balcony for every suite. She is the one that goes long, including voyages around the world, and her regulars tend to unpack for months.'],
    'Seven Seas Navigator': ['490 guests', 'The smallest of the family. By the second evening the bartender knows your drink, and by the third you know most of the room.'],
    'Seven Seas Voyager': ['Around 700 guests', 'A well-traveled ship with an easy rhythm. Mornings ashore, afternoons on your own balcony, and nobody asking you to sign for anything.'],
  },
  silversea: {
    'Silver Nova': ['728 guests', 'Launched in 2023 and turned toward the water. The pool sits to one side of the deck, open to the view, so you swim with the coast beside you.'],
    'Silver Ray': ['728 guests', 'Sister to Silver Nova, and new in 2024. Big windows, open decks and a kitchen that cooks from wherever you happen to be anchored.'],
    'Silver Dawn': ['596 guests', 'This is where Silversea first introduced Otium, its idea of a spa day with no clock. Think a long bath, something to nibble, and a view that keeps changing.'],
    'Silver Moon': ['596 guests', 'A ship for the curious eater. The menus follow the map, so the market you walked through this morning has a way of turning up at dinner.'],
    'Silver Muse': ['632 guests', 'Small enough to dock where the old town begins, large enough to give you a different restaurant most nights of the week.'],
    'Silver Cloud': ['254 guests', 'Silversea’s very first ship, rebuilt for the ice. You spend the morning in a Zodiac among penguins and the evening at a table set with white linen.'],
    'Silver Endeavour': ['220 guests', 'Nearly one crew member for every guest, at the end of the earth. Someone hands you a warm drink as you step back aboard from Antarctica.'],
    'Silver Origin': ['100 guests', 'Built for one place, the Galápagos. Sea lions on the beach in the morning, a naturalist at your side, and the next island already in sight by lunch.'],
  },
  'orient-express-sailing-yachts': {
    Corinthian: ['54 suites', 'The legend of the train, given masts. Three towering rigid sails carry the largest sailing yacht in the world, with eight bars below, one of them a round copy of the bar on the original train. Order something cold and listen for the wind.'],
  },
  'royal-caribbean': {
    'Icon of the Seas': ['5,610 guests', 'A whole vacation town that happens to float. Kids vanish to the waterpark, grandparents claim a table in the garden, and everybody meets again at sunset.'],
    'Star of the Seas': ['5,610 guests', 'Icon’s sister, sailing from Port Canaveral since 2025. Eight neighborhoods, six waterslides and an adults-only pool for when you have earned it.'],
    'Legend of the Seas': ['5,610 guests', 'The third Icon-class ship, new in 2026, with Charlie and the Chocolate Factory on stage. Bring the one in the family who says they are too old for it.'],
    'Utopia of the Seas': ['5,668 guests', 'Made for the long weekend. Board on a whim, slide ten decks before dinner, and be home before the plants need watering.'],
    'Wonder of the Seas': ['5,734 guests', 'There is a park in the middle of this ship, with real trees. Walk through it after dinner and you will forget you are at sea at all.'],
    'Symphony of the Seas': ['5,518 guests', 'The one for a family that can never agree. Surf, slides, a show or a quiet bench under the trees, and nobody has to compromise until dinner.'],
    'Odyssey of the Seas': ['4,200 guests', 'A little smaller, still full of mischief. There is an indoor arena for the restless and a wall of glass at the stern for watching the wake.'],
  },
  windstar: {
    'Wind Surf': ['342 guests', 'Five masts and seven sails, all of them opening as you leave the harbor. People stop talking and look up. It happens every single time.'],
    'Wind Star': ['148 guests', 'The original, launched in 1986 and fully transformed in 2026. Four masts, a teak deck, and a captain who does not mind if you come up and ask questions.'],
    'Wind Spirit': ['148 guests', 'Four masts and a very good memory for hidden bays. She drops anchor, the platform at the stern folds down, and you are swimming before the kettle boils.'],
    'Star Breeze': ['312 guests', 'An all-suite yacht at home in French Polynesia. Wake up beside a green mountain, slip into the lagoon, and dry off in time for lunch.'],
    'Star Legend': ['312 guests', 'Every room is a suite, and the ship is small enough to tie up near the café instead of the container port. That one difference changes the whole day.'],
    'Star Pride': ['312 guests', 'Room for everyone, crowds for no one. An all-suite yacht where the dress code is relaxed and dinner is taken seriously.'],
    'Star Seeker': ['224 guests', 'New for 2026. Almost every suite has a veranda or a window that opens the whole room to the sea, which is worth remembering on an Alaskan morning.'],
    'Star Explorer': ['224 guests', 'The newest yacht in the family, joining in December 2026 to sail the Mediterranean all year. Winter in the Med is a lovely secret: soft light, open tables, no lines.'],
  },
  'explora-journeys': {
    'EXPLORA I': ['456 suites', 'The first of the fleet, and the calmest arrival you can imagine. Your suite faces the ocean, the terrace has a daybed, and the first afternoon tends to disappear right there.'],
    'EXPLORA II': ['456 suites', 'Her sister, launched in 2024. The same ocean-front suites and the same easy hours, for travelers who like a hotel feeling with the harbor changing outside.'],
  },
  viking: {
    'Viking Polaris': ['378 guests', 'Built to go where the charts turn white. By day you are out in a Zodiac, a kayak or beneath the surface in a submarine. By night you are warm, dry and telling everyone about it.'],
    'Viking Vela': ['998 guests', 'Clean Scandinavian rooms, a veranda for everyone, and no children or casino. A ship for people who pack two books and finish both.'],
    'Viking Vesta': ['998 guests', 'Launched in 2025. Swim under a glass roof that slides open in good weather, then take tea in the Wintergarden while the coast goes by.'],
    'Viking Mira': ['998 guests', 'New in 2026. Start in the Nordic spa, hot then cold, the way they do it in Norway. You will sleep better that night than you have in months.'],
    'Viking Star': ['930 guests', 'The first of Viking’s ocean ships, and the one the rest were drawn from. Small enough for the harbors that larger ships only sail past.'],
    'Viking Longship': [null, 'Long, low and quiet, made to slip beneath old stone bridges. You step off in the middle of town, walk to the cathedral, and are back for lunch on the front terrace.'],
  },
  'virgin-voyages': {
    'Scarlet Lady': ['Around 2,770 guests', 'The one that started it. Adults only, no buffet, no dress code, and a red hammock on your balcony that will ruin ordinary hotel rooms for you.'],
    'Valiant Lady': ['Around 2,770 guests', 'For the friends who still go out. Dinner at one table, a show that is nothing like a cruise show, and dancing long after the port lights fade.'],
    'Resilient Lady': ['Around 2,770 guests', 'Adults only, and at her best when the ship stays late. Have dinner ashore, wander back under the lights, and pretend you live here.'],
    'Brilliant Lady': ['Around 2,770 guests', 'The newest sister, launched in 2025, who took the party to Alaska. Whales before noon, a proper cocktail after dark.'],
  },
  seabourn: {
    'Seabourn Venture': ['264 guests', 'An expedition ship with very good manners. You come in from the ice in rubber boots, leave them at the door, and someone has already poured the champagne.'],
    'Seabourn Pursuit': ['264 guests', 'Venture’s twin, and just as happy far from anywhere. A small fleet of Zodiacs, a team of naturalists, and shorelines with no footprints but yours.'],
    'Seabourn Encore': ['600 guests', 'All curves and warm wood, like a yacht that kept growing. Everyone has a suite, and the staff greet you by name before you have learned your way to it.'],
    'Seabourn Ovation': ['600 guests', 'Encore’s sister, with the same soft lines and the same quiet service. Mention once that you like figs, then see what happens.'],
  },
  'holland-america': {
    Rotterdam: ['2,668 guests', 'The newest to carry a name Holland America has loved since its first ship. Follow the music after dinner, from a piano to a full band, a few steps apart.'],
    'Nieuw Statendam': ['2,666 guests', 'A ship that sounds as good as it looks. Every night has a soundtrack, and you choose it by which doorway you stop in.'],
    Koningsdam: ['2,650 guests', 'The first of her class, and a frequent guest on the Pacific side. Sit in the round for the show, then find a quiet deck and let the evening cool down.'],
    Zuiderdam: ['1,964 guests', 'A classic in the best sense. There is a teak promenade that circles the ship, and a full lap with someone you love is still the best thing on board.'],
  },
  azamara: {
    'Azamara Quest': ['Around 700 guests', 'A small ship that stays for dinner. When the big ones leave at five, Quest is often still there, and the town becomes itself again.'],
    'Azamara Journey': ['Around 700 guests', 'She fits where others cannot, up the river and into the old harbor. You wake, open the curtains, and the city is simply there.'],
    'Azamara Pursuit': ['Around 700 guests', 'She joined in 2018 and slipped straight into the family habit of late nights in port. Bring good shoes and a loose plan.'],
    'Azamara Onward': ['684 guests', 'The most recent to join, and the only one with the Atlas Bar, where the cocktails take their time and so should you.'],
  },
  cunard: {
    'Queen Mary 2': ['2,691 guests', 'The last true ocean liner. A week between Southampton and New York, with a library, a planetarium and kennels for the dog. Sail west, and most nights hand you an extra hour of sleep.'],
    'Queen Anne': ['Around 3,000 guests', 'The newest Queen, launched in 2024. The black tie and the ballroom are still here, joined by lighter food, brighter rooms and a few new ideas.'],
    'Queen Victoria': [null, 'The smallest of the four, with the feel of a grand old theater. Tea arrives in white gloves, and yes, you will want the second scone.'],
    'Queen Elizabeth': [null, 'All Art Deco glamour, with a deck set aside for lawn games. Croquet in the afternoon, a waltz after dinner, and somewhere new by morning.'],
  },
  uncruise: {
    'Wilderness Legacy': ['88 guests', 'Carved wood below, wide water above. Kayaks go straight in off the back, and Alaska is waiting right there.'],
    'Safari Endeavour': ['86 guests', 'A roomy sun deck above, a launch platform below. Someone shouts whale, forks go down, and the whole dining room is outside in ten seconds.'],
    'Wilderness Discoverer': ['76 guests', 'The lounge feels like a national park lodge that slipped its moorings. Muddy boots are welcome, and expected.'],
    'Wilderness Explorer': ['74 guests', 'For people who want to use their legs. Hike it, paddle it, then compare blisters over a local beer.'],
    'Safari Voyager': ['66 guests', 'The warm-water one, in Mexico and Costa Rica. The lounge windows wrap most of the way around, so even your coffee break comes with wildlife.'],
    'Wilderness Adventurer': ['60 guests', 'Plenty of deck and very little fuss. Lean on the rail at first light in Alaska and wait. Something always turns up.'],
    'La Pinta': ['48 guests', 'A yacht for the Galápagos, with windows from floor to ceiling. The blue-footed boobies are as curious about you as you are about them.'],
    'Safari Explorer': ['36 guests', 'Small enough to feel like a friend’s boat. Summers in Alaska, winters in Hawaii, which is a very sensible way to live.'],
    'Safari Quest': ['22 guests', 'The smallest of all. If the captain sees a bear on the beach, the boat simply stops, and nobody is late for anything.'],
  },
  uniworld: {
    'S.S. Maria Theresa': ['150 guests', 'An empress would feel at home here, which is the idea. Rich fabrics, real paintings and the Danube outside, from Vienna’s waltzes to Budapest lit up at night.'],
    'S.S. Joie de Vivre': ['128 guests', 'Your own pied-à-terre on the Seine. Antiques, handmade furniture and a baguette that was in the oven an hour ago. Paris is right up the steps.'],
    'River Beatrice': ['148 guests', 'White and blue like a summer yacht, with a Murano chandelier over the lobby. She follows the Danube, the Main and the Rhine, one lovely town at a time.'],
    'S.S. Emilie': ['154 guests', 'Named for Gustav Klimt’s muse, and decorated as if he had dropped by with a pot of gold leaf. Her home is the Danube, and Vienna is where she makes the most sense.'],
  },
  amawaterways: {
    AmaMagna: ['196 guests', 'Twice as wide as a usual river ship, and you notice at once. Real suites, four restaurants and room to stretch out while the Danube winds by.'],
    AmaKristina: ['Around 150 guests', 'She belongs to the Rhône. Lavender, Roman stones, a glass of something red, and Provence arriving a little at a time.'],
    AmaSiena: ['Around 160 guests', 'A Rhine ship with a pool on the top deck and a bar you can swim to. Castles on both banks, and you with wet hair and a spritz.'],
    AmaLea: ['156 guests', 'As many as five countries in seven nights, all along the Danube. You unpack once, and the capitals come to you.'],
    AmaSofia: [null, 'New in 2026, for the Danube and the Rhine. Borrow a bike at the gangway, ride out through the vineyards, and come back hungry for the Chef’s Table.'],
    AmaKaia: [null, 'Planned for the Mekong, where the river is the main street. Floating markets, saffron robes on the bank, and children waving from every porch.'],
    AmaBella: ['160 guests', 'A Danube regular with a café tucked at the back. Take your breakfast outside and let the villages do the entertaining.'],
    AmaCerto: ['Around 160 guests', 'Dressed in red and gold, and at home on rivers from Amsterdam to Budapest. Two balconies in many rooms, one to sit on and one to sleep beside.'],
    AmaDahlia: ['72 guests', 'The Nile with only a few dozen neighbors. A heated pool on the sun deck, palms and minarets on the bank, and temples before the heat of the day.'],
    AmaDante: ['Around 140 guests', 'A small ship for the Seine, from Paris out to Normandy. Monet’s garden one day, the beaches the next, and cheese on both.'],
    AmaDara: ['124 guests', 'Dark wood, carved screens and a slow brown river. She sails the Mekong between Vietnam and Cambodia, and the mornings on deck are the part you will talk about.'],
    AmaDolce: ['Around 140 guests', 'She begins and ends in Bordeaux, so you can guess the theme. Châteaux by day, a very good cellar by night, and no one has to drive.'],
    AmaDouro: ['102 guests', 'Sized for the narrow Douro. The terraces climb straight up from the water, and the port you taste after lunch grew on the hill in front of you.'],
    AmaFiora: ['Around 150 guests', 'On the way for 2027, and bound for the Rhine. A fresh ship for the old legends: castles, cathedrals and one very famous rock.'],
    AmaLucia: ['156 guests', 'Swim up to the bar on the sun deck, then lift your sunglasses. That is a vineyard on the left and a castle on the right.'],
    AmaLyra: ['144 guests', 'A quiet companion on the Seine. Walk a few laps on deck, sink into the whirlpool, and watch Paris slide out of sight, then back again.'],
    AmaMagdalena: ['60 guests', 'Colombia by river, and a small club of people who can say they have done it. Birds at breakfast, music at every landing, and towns that knew this river long before the roads came.'],
    AmaMaria: ['152 guests', 'Still to come, and planned for the Rhine. Your room has two balconies: step out on one, throw the other wide open, and let the river in.'],
    AmaMora: ['156 guests', 'Tapas all day in the lounge, tea in the afternoon, and the Rhine doing its best work outside. Pace yourself. Dinner is still coming.'],
    AmaNubia: ['Around 80 guests', 'New on the Nile in 2026, with rooms inspired by the land outside. You see Luxor the way it was meant to be seen, arriving by water.'],
    AmaPrima: ['162 guests', 'The menu changes with the riverbank. One evening it is Alsace, another it is Bavaria, and the wine was usually made close by.'],
    AmaReina: ['162 guests', 'Soft robes, flowers in the fabrics and a crew that remembers how you take your coffee. The great rivers of Europe suit her.'],
    AmaRudi: ['196 guests', 'Arriving in 2027 as the second of the extra-wide Danube ships, and named for one of the founders. Expect light, space and a very comfortable chair.'],
    AmaSerena: ['162 guests', 'Two balconies, one river and nowhere you need to be. She sails the Rhine and the Dutch and Belgian waterways, lovely in tulip season.'],
    AmaSintra: ['102 guests', 'New to the Douro in 2025. Blue tiles in Porto, steep green terraces upriver, and dinner somewhere between the two.'],
    AmaSonata: ['Around 160 guests', 'A good name for a Danube ship. Mozart in Salzburg, a concert in Vienna, and Budapest for the finale, best seen from the top deck at night.'],
    AmaStella: ['156 guests', 'There is a library with a fireplace on board. Choose a rainy hour on the Rhine, a deep chair, and a book you will not actually read.'],
    AmaVerde: ['160 guests', 'A putting green, a heated pool and a walking track, all on the roof, all with the Danube on either side. Your putting may suffer.'],
    AmaVida: ['102 guests', 'Vida means life, and the Douro does have a talent for it. Local wine, olive oil, a glass of port, then a nap you did not plan.'],
    AmaViola: ['156 guests', 'Bold wallpaper, good food and seven nights on the Danube. She has a little theater in her, and so do the cities outside.'],
  },
  'paul-gauguin': {
    'm/s Paul Gauguin': ['330 guests', 'Built shallow so she can cross into lagoons that keep other ships outside the reef. The marina folds down, you step off with a paddleboard, and Bora Bora is just there. Freshly refurbished in 2025.'],
  },
  oceania: {
    Vista: ['Around 1,200 guests', 'Launched in 2023, and run by people who plan the menu before the route. Take a cooking class in the morning, and you will never look at a market the same way.'],
    Allura: ['Around 1,200 guests', 'Vista’s sister, new in 2025. She has a gift for dinner. It begins with the view, takes its time, and usually ends with a second dessert.'],
    Riviera: ['Around 1,250 guests', 'The grand staircase is the first thing you see, and the kitchen is the first thing you remember. She has taken both to Alaska.'],
    Marina: ['Around 1,250 guests', 'She was the first ship Oceania ever built, and food was the reason. Come for the ports, stay a little too long at the table.'],
    Regatta: ['Around 700 guests', 'The small one, all dark wood and deep armchairs, like a country house with a rudder. She slips into the little harbors and takes her time.'],
  },
  celebrity: {
    'Celebrity Edge': ['2,918 guests', 'She has a deck that travels up and down the side of the ship. One hour it is a bar above the waves, the next it is dinner.'],
    'Celebrity Apex': ['2,910 guests', 'Three stories of glass at the back, a jungle of plants inside, and a cocktail that arrives looking like a garden. Go at dusk.'],
    'Celebrity Beyond': ['3,260 guests', 'Longer than her older sisters, and most of the extra went to the outdoors. The Sunset Bar steps down toward the wake, and everyone goes quiet at the right moment.'],
    'Celebrity Ascent': ['3,260 guests', 'Launched in 2023. Find a corner of the Sunset Bar an hour before you need to, order something slow, and let the sky do the rest.'],
    'Celebrity Xcel': ['3,260 guests', 'New in 2025. At her heart is The Bazaar, which turns into a festival of wherever you are: the food, the music, the makers.'],
    'Celebrity Xcite': [null, 'Still to come, in 2028, starting with a week in the Caribbean from Miami. If you like to be first, this is the time to raise a hand.'],
    'Celebrity Flora': ['100 guests', 'Drawn for the Galápagos and nowhere else. Every room looks outward, because out there is where the tortoises, the penguins and the sea lions are.'],
  },
  'ritz-carlton-yacht': {
    Evrima: ['149 suites', 'The first yacht, and still the most intimate. The marina opens at the stern, you swim off the back, and a warm towel is waiting before you think to ask.'],
    Ilma: ['224 suites', 'Her name is Maltese for water, and she stays close to it. Every suite has a terrace, and there is very nearly someone looking after each guest.'],
    Luminara: ['226 suites', 'Hundreds of works of art on board, and then Alaska or Asia outside the window. The third yacht, launched in 2025, and the one for faraway mornings.'],
  },
  norwegian: {
    'Norwegian Prima': ['3,215 guests', 'There is a go-kart track on the roof, three levels of it. There is also a quiet deck close to the water. Decide who you are before breakfast.'],
    'Norwegian Aqua': ['3,571 guests', 'Half roller coaster, half waterslide, entirely your teenager’s idea. The rest of you will be by the infinity pool.'],
    'Norwegian Luna': ['3,571 guests', 'New in 2026, and sister to Aqua. Days in the Caribbean sun, nights with the volume up, and dinner whenever you happen to be hungry.'],
    'Norwegian Viva': ['3,219 guests', 'Ten stories down a dry slide in the time it takes to scream. After that, a long lunch by the water feels fully earned.'],
    'Norwegian Bliss': ['Around 4,000 guests', 'A big, cheerful ship that knows Alaska well. Race a kart on the top deck in the morning, then go quiet with everyone else when the first glacier appears.'],
    'Pride of America': [null, 'Hawaii without packing twice. She sails from Honolulu every week of the year, to Maui, Hilo, Kona and Kauai, then along the Nā Pali Coast as the light turns gold.'],
  },
  crystal: {
    'Crystal Symphony': ['606 guests', 'Remade in 2023 with fewer guests and larger rooms. There is nearly one member of staff for each of you, so your glass is rarely your problem.'],
    'Crystal Serenity': ['740 guests', 'The one for a long voyage. Ten places to dine, a proper promenade, and enough room that a hundred days can feel like a good long weekend.'],
    'Crystal Grace': ['650 guests', 'On the way for 2028, and Crystal’s first new ocean ship in about 25 years. We will tell you as soon as there is a suite worth holding.'],
  },
  'four-seasons-yachts': {
    'Four Seasons I': ['95 suites', 'She set out in March 2026 with 222 guests at most, and one member of staff for each. Eleven places to eat and drink, and a terrace of your own when you want none of them.'],
    'Four Seasons II': ['79 suites', 'Coming in 2028, and closer to a home than a cabin. Twelve of them are residences with two to four bedrooms, a kitchen and terraces, for the whole family under one very good roof.'],
  },
  princess: {
    'Sun Princess': ['4,310 guests', 'Launched in 2024 with a great glass dome at the top. Swim under it by day, and come back at night when the pool gives way to a stage.'],
    'Star Princess': ['4,310 guests', 'Sun’s sister, new in 2025. She takes all that glass to Alaska, which is exactly where you want it.'],
    'Discovery Princess': ['3,660 guests', 'Balcony mornings, a film under the stars at night, and a medallion in your pocket that finds you when the drinks arrive.'],
    'Sky Princess': ['3,660 guests', 'A happy ship for a crowd of mixed ages. Pizza by the pool for some, a long Italian dinner for others, everyone on deck for the sail away.'],
    'Majestic Princess': ['3,560 guests', 'There is a walkway of glass that reaches out over the side. Look down. The sea is a very long way below, and very blue.'],
  },
  scenic: {
    'Scenic Eclipse': ['228 guests', 'Helicopters on the top deck, a submarine down below, and ten ways to have dinner in between. You could see a glacier from three angles before lunch.'],
    'Scenic Eclipse II': ['228 guests', 'The sister ship, with nearly one crew member for every guest. She takes even fewer to Antarctica, so you get more of it to yourself.'],
  },
  'aman-at-sea': {
    Amangati: ['47 suites', 'Aman, with a horizon. Ninety-four guests, a spa across two decks and a Japanese garden at sea. She first leaves Palma de Mallorca in May 2027, and the hush should begin at the gangway.'],
  },
  ponant: {
    'Le Commandant Charcot': ['245 guests', 'She breaks the ice so you can stand on it. The only luxury icebreaker of her kind goes all the way to the geographic North Pole, then serves you dinner from a menu by Alain Ducasse.'],
    'Le Boréal': ['264 guests', 'Slim, pale and very French. She is as easy among icebergs as she is off a small island in the sun, and there is always good bread.'],
    'Le Soléal': ['264 guests', 'She knows the Kimberley well. Red cliffs, falling tides and a Zodiac into the gorge, then a cold glass of something from Burgundy.'],
    'Le Jacques-Cartier': ['184 guests', 'Go down to the Blue Eye, a lounge below the waterline. The windows are shaped like the eye of a whale, and the sea looks right back at you.'],
    'Le Lapérouse': ['184 guests', 'The first of the Explorers, with a balcony for every cabin. The marina drops to water level, and the far side of the island is a short paddle away.'],
    'Le Ponant': ['32 guests', 'This is where it all began, in 1991. Three masts, sixteen cabins, one crew member for each of you, and long lunches with the sails up.'],
    'Spirit of Ponant': ['12 guests', 'A sailing catamaran you take over completely. Six cabins, your people, your playlist, and a captain who asks where you would like to swim.'],
  },
  lindblad: {
    'National Geographic Resolution': ['138 guests', 'Named for Captain Cook’s ship, and just as interested in what is over the horizon. You travel with naturalists and photographers who get as excited as you do.'],
    'National Geographic Endurance': ['138 guests', 'Built for thick ice and steady in rough water. She noses into places the map is vague about, while you hold a hot chocolate at the window.'],
    'National Geographic Explorer': ['148 guests', 'An old hand at both ends of the earth. The expedition team reads the weather, changes the plan, and finds you something better.'],
    'National Geographic Venture': ['100 guests', 'Small enough for the quiet inlets of Alaska and the lagoons of Baja. When the gray whales come close, you are nearly at eye level.'],
  },
  'star-clippers': {
    'Royal Clipper': ['227 guests', 'Five masts and 42 sails, the largest fully rigged sailing ship in the world. Climb to the crow’s nest, or lie in the net under the bow with only the sea beneath you.'],
    'Star Clipper': ['166 guests', 'Four masts, sixteen sails and a teak deck warm underfoot. There is an Edwardian library with a fireplace, though the real reading happens up in the bow net.'],
    'Star Flyer': ['166 guests', 'Star Clipper’s twin, and the ship that brought this dream back in 1991. The engine stops, the canvas fills, and someone always says it out loud: listen.'],
  },
}

/** Ships in the shared table that Nick asked to leave off this site. */
const HIDDEN: Record<string, string[]> = { uniworld: ['S.S. Sacy'] }
/** Ships the line has renamed since the shared table was filled in. */
const RENAMED: Record<string, string> = { 'River Beatrice': 'S.S. Beatrice' }

/** Swaps the shared descriptions for the stories above. A ship without one keeps what it has. */
export function withShipStories(slug: string, ships: CruiseShip[]): CruiseShip[] {
  const stories = SHIP_STORIES[slug]
  if (!stories) return ships
  return ships.filter((ship) => !HIDDEN[slug]?.includes(ship.name)).map((ship) => {
    const found = stories[ship.name]
    if (!found) return ship
    const [figure, story] = found
    return { ...ship, name: RENAMED[ship.name] ?? ship.name, description: figure ? `${figure} — ${story}` : story }
  })
}
