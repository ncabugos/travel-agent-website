import { sitePhoto, type SiteLine } from './site-lines-shared'

/** Nine expedition lines on this site only (Dec 2026). See site-lines.ts and NOTES.md. */
const photo = sitePhoto('expedition')

export const EXPEDITION_LINES: SiteLine[] = [
  {
    name: 'Atlas Ocean Voyages', slug: 'atlas-ocean-voyages',
    tagline: 'Expeditions by yacht',
    description: 'Fewer than 200 guests, Zodiacs at the ready, and a proper dinner when you come in from the ice.',
    hero: photo('atlas-hero'),
    intro: {
      eyebrow: 'Atlas Ocean Voyages',
      heading: 'Penguins before lunch',
      body: 'The boots go on, the Zodiac bumps across, and there you are, standing on Antarctica while a penguin considers your shoelaces. Two hours later you are back aboard with a hot drink and very pink cheeks. Atlas keeps its yachts under 200 guests so that everyone gets ashore, and it treats the evenings as part of the adventure, with good food, a full bar and L’Occitane in the bath.',
    },
    benefits: [
      { title: 'Ashore, Properly', description: 'Small numbers mean more time on land and less time waiting to get there.', image: photo('atlas-zodiac') },
      { title: 'The Fare Covers It', description: 'Dining, the minibar, gratuities for the crew and emergency medical evacuation cover are included.', image: photo('atlas-suite') },
      { title: 'Sleep on the Ice', description: 'Add a night camping on shore, or kayak between the icebergs. You will tell that story for years.', image: photo('atlas-kayak') },
    ],
    destinations: [
      { name: 'Antarctica', blurb: 'Nine to twelve nights from Ushuaia, or fly one way and save yourself a crossing of the Drake.', image_url: photo('atlas-antarctica') },
      { name: 'The Arctic and the Mediterranean', blurb: 'Norwegian fjords, Iceland and Greenland in the northern summer, then small harbors farther south.', image_url: photo('atlas-arctic') },
    ],
    ships: [
      { name: 'World Navigator', description: 'The first of the yachts, sailing since 2021.' },
      { name: 'World Traveller', description: 'Her sister, at home in polar water.' },
      { name: 'World Voyager', description: 'The third of the trio, with the same small numbers.' },
    ],
    gallery: ['atlas-hero', 'atlas-g1', 'atlas-g2', 'atlas-g3'].map(photo),
  },
  {
    name: 'Swan Hellenic', slug: 'swan-hellenic',
    tagline: 'See what others don’t',
    description: 'Cultural expeditions on ships of 152 to 192 guests, for people who read the placard and then ask a question.',
    hero: photo('swan-hero'),
    intro: {
      eyebrow: 'Swan Hellenic',
      heading: 'Curiosity, with a sauna',
      body: 'Some travelers want to see the iceberg. Swan Hellenic’s want to know how old it is. The lectures are given by people who have spent careers on the subject, from historians to the astronomers of the SETI Institute, and conversation carries on in the Observation Lounge long after. Then there is the spa, the hot tub and a dinner worth changing for. No casino. No one misses it.',
    },
    benefits: [
      { title: 'Good Company', description: 'Guest experts sail with you, and they stay for the drink afterward.', image: photo('swan-lecture') },
      { title: 'One Clear Fare', description: 'Selected drinks, lectures, expedition activities, Wi-Fi and gratuities are included.', image: photo('swan-lounge') },
      { title: 'Visiting Chefs', description: 'On select sailings, young European restaurateurs cook aboard and take you to market.', image: photo('swan-dining') },
    ],
    destinations: [
      { name: 'The Poles', blurb: 'Zodiacs into Antarctic bays and along Arctic glaciers, on ships built with ice-class hulls.', image_url: photo('swan-polar') },
      { name: 'The Places in Between', blurb: 'The coast of Morocco, West Africa, the Amazon Delta. The routes most lines never print.', image_url: photo('swan-culture') },
    ],
    ships: [
      { name: 'SH Minerva', description: 'Launched in 2021 for 152 guests, with most rooms opening to a balcony.' },
      { name: 'SH Vega', description: 'Her twin, also for 152 guests.' },
      { name: 'SH Diana', description: 'The largest at 192 guests, with a steam room and a full salon.' },
    ],
    gallery: ['swan-hero', 'swan-g1', 'swan-g2', 'swan-g3'].map(photo),
  },
  {
    name: 'Quark Expeditions', slug: 'quark-expeditions',
    tagline: 'The poles, and nothing but',
    description: 'Antarctica and the Arctic with a team that goes nowhere else, and two helicopters for the places a boat cannot reach.',
    hero: photo('quark-hero'),
    intro: {
      eyebrow: 'Quark Expeditions',
      heading: 'Past the end of the map',
      body: 'The helicopter lifts off the deck, the ship shrinks to a toy, and then there is only white. Quark has one subject, the polar regions, and knows it thoroughly. Between flights and landings you hike, kayak, or drift in a Zodiac while a whale decides whether you are interesting. On Ultramarine you finish the day in a sauna with a wall of ice going by.',
    },
    benefits: [
      { title: 'Two Helicopters', description: 'Ultramarine carries a pair of them for flights over glaciers and landings beyond the reach of a Zodiac.', image: photo('quark-helicopter') },
      { title: 'A Deep Bench of Guides', description: 'Naturalists and polar veterans who can find the seal, name it and tell you what it is thinking.', image: photo('quark-guides') },
      { title: 'Off the Ship, Often', description: 'Hiking, kayaking, paddleboarding and Zodiac cruising, and camping for the brave.', image: photo('quark-hike') },
    ],
    destinations: [
      { name: 'Antarctica and South Georgia', blurb: 'The Peninsula for ice, South Georgia for king penguins by the thousand, and Snow Hill for the emperors.', image_url: photo('quark-georgia') },
      { name: 'The Arctic', blurb: 'Svalbard for polar bears, Greenland for fjords and quiet, and the high Canadian islands for old, old stone.', image_url: photo('quark-arctic') },
    ],
    ships: [
      { name: 'Ultramarine', description: 'The flagship. Up to 199 guests, two helicopters, a spa and 20 small craft.' },
      { name: 'Ocean Explorer', description: 'Modern, nimble and built for polar water.' },
      { name: 'World Voyager', description: 'A 168-guest ship made for science and discovery.' },
    ],
    gallery: ['quark-hero', 'quark-g1', 'quark-g2', 'quark-g3'].map(photo),
  },
  {
    name: 'Aurora Expeditions', slug: 'aurora-expeditions',
    tagline: 'Small ships, big weather',
    description: 'An Australian company with 35 years in wild places, around 130 guests in the ice, and more ways off the ship than you have days.',
    hero: photo('aurora-hero'),
    intro: {
      eyebrow: 'Aurora Expeditions',
      heading: 'For the ones who go first',
      body: 'There is always someone who wants to jump in. On an Aurora ship they have a whole program: snorkeling, diving, ski touring, climbing, a polar plunge with a cheering section. The rest of us are welcome to watch from the Zodiac with a flask. The ships have a curious backward-sloping bow that slides through the waves instead of slapping them, and your stomach will thank whoever thought of it.',
    },
    benefits: [
      { title: 'A Kinder Bow', description: 'The X-Bow parts the swell for a smoother, quieter ride across open water.', image: photo('aurora-xbow') },
      { title: 'Choose Your Own Adventure', description: 'Kayak, snowshoe, ski, dive or climb. Or walk up a hill and sit down.', image: photo('aurora-activity') },
      { title: 'Small in the Ice', description: 'Polar voyages are held to around 130 guests, so landings stay unhurried.', image: photo('aurora-landing') },
    ],
    destinations: [
      { name: 'Antarctica', blurb: 'The Peninsula, South Georgia and the far side few visitors see, out of Hobart.', image_url: photo('aurora-antarctica') },
      { name: 'The Arctic and Farther', blurb: 'Svalbard, Greenland and the Northwest Passage, then warmer water from Costa Rica to the Greek isles.', image_url: photo('aurora-arctic') },
    ],
    ships: [
      { name: 'Greg Mortimer', description: 'The first of the X-Bow ships, from 2019.' },
      { name: 'Sylvia Earle', description: 'Named for the oceanographer, with 2022 lines to match.' },
      { name: 'Douglas Mawson', description: 'The newest, from 2025. Most of her cabins have a balcony.' },
    ],
    gallery: ['aurora-hero', 'aurora-g1', 'aurora-g2', 'aurora-g3'].map(photo),
  },
  {
    name: 'HX Expeditions', slug: 'hx-expeditions',
    tagline: 'Explorers with a science deck',
    description: 'Norwegian roots, all-inclusive expeditions, and a Science Centre where guests roll up their sleeves.',
    hero: photo('hx-hero'),
    intro: {
      eyebrow: 'HX Expeditions',
      heading: 'Bring your questions',
      body: 'You will come home knowing the difference between a crabeater and a leopard seal, and you will bring it up at dinner parties. HX grew out of Norway’s coastal tradition and keeps its habit of plain good sense. Every day there is something to join, from a landing to a lecture to a microscope in the Science Centre. Then comes the hot tub on deck, with a glacier for company.',
    },
    benefits: [
      { title: 'The Science Centre', description: 'Look through the microscope, join the citizen science and meet the people doing the work.', image: photo('hx-science') },
      { title: 'All In', description: 'Daily expeditions, meals, drinks, Wi-Fi and gratuities are part of the fare.', image: photo('hx-lounge') },
      { title: 'Hot Tub, Cold Air', description: 'The outdoor tubs are at their best when there is snow on the rail.', image: photo('hx-hottub') },
    ],
    destinations: [
      { name: 'Antarctica', blurb: 'Lemaire Channel, the Peninsula and mornings so still the mountains appear twice.', image_url: photo('hx-antarctica') },
      { name: 'The Arctic and the Galápagos', blurb: 'Svalbard, Greenland and the Northwest Passage. Or a complete change of coat, among the giant tortoises.', image_url: photo('hx-arctic') },
    ],
    ships: [
      { name: 'MS Fram', description: 'The small one, with space for around 200 guests and two outdoor hot tubs.' },
      { name: 'Roald Amundsen and Fridtjof Nansen', description: 'The modern sisters, for around 530 guests, sailing the Antarctic season.' },
      { name: 'MS Santa Cruz II', description: 'The Galápagos, with around 90 guests.' },
    ],
    gallery: ['hx-hero', 'hx-g1', 'hx-g2', 'hx-g3'].map(photo),
  },
  {
    name: 'Hurtigruten', slug: 'hurtigruten',
    tagline: 'Norway, from the water',
    description: 'The Norwegian coast by the people who grew up on it. Fjords, fishing villages and, in winter, a green sky.',
    hero: photo('hurtigruten-hero'),
    intro: {
      eyebrow: 'Hurtigruten',
      heading: 'The coast is the point',
      body: 'Red cabins on stilts, mountains straight out of the sea, a harbor with one café and its light on. On Hurtigruten’s Signature voyages there is time for all of it. The ships carry no cargo and stay longer in port, and dinner comes from the coast you are looking at. Go in summer for a sun that will not set. Go in winter and leave a coat by the door for when somebody shouts that the sky has started.',
    },
    benefits: [
      { title: 'Norway on the Plate', description: 'Meals and selected drinks are included, drawn from the farms and boats along the way.', image: photo('hurtigruten-dining') },
      { title: 'More Time Ashore', description: 'Longer stops, some of them overnight, so you can walk the village and hear it go quiet.', image: photo('hurtigruten-ashore') },
      { title: 'People Who Know', description: 'An expedition team gives the talks, leads the walks and never tires of the lights.', image: photo('hurtigruten-team') },
    ],
    destinations: [
      { name: 'The Fjords and Lofoten', blurb: 'Hardanger for orchards, Lysefjord for sheer rock, Reine for the view you have already seen on a calendar.', image_url: photo('hurtigruten-lofoten') },
      { name: 'Svalbard and the North Cape', blurb: 'From Bergen to Longyearbyen, or north from Oslo in the dark months, up to where the road runs out.', image_url: photo('hurtigruten-north') },
    ],
    ships: [
      { name: 'MS Trollfjord', description: 'The first of the Signature ships, and the heart of the North Cape and Svalbard routes.' },
      { name: 'MS Midnatsol', description: 'Named for the midnight sun, and the newest to join the Signature voyages.' },
    ],
    gallery: ['hurtigruten-hero', 'hurtigruten-g1', 'hurtigruten-g2', 'hurtigruten-g3'].map(photo),
  },
  {
    name: 'Australis', slug: 'australis',
    tagline: 'Four nights to the end of the world',
    description: 'Between Punta Arenas and Ushuaia, through the fjords of Tierra del Fuego, with a landing at Cape Horn if the wind allows.',
    hero: photo('australis-hero'),
    intro: {
      eyebrow: 'Australis',
      heading: 'If the Horn lets you',
      body: 'Every captain says the same thing about Cape Horn: we will see. Then one gray morning the Zodiacs go down, and you climb the wooden steps to the top of the continent with the wind trying to turn you around. Australis has sailed this stretch for more than 35 years, past glaciers that come right to the waterline and islands left to the penguins. It takes only four nights, and it belongs in the middle of any Patagonia trip.',
    },
    benefits: [
      { title: 'The Landing', description: 'Cape Horn on foot, weather permitting. Dress for wind.', image: photo('australis-capehorn') },
      { title: 'All-Inclusive', description: 'Meals, guided excursions and the open bar in the lounge, which is where stories get longer.', image: photo('australis-lounge') },
      { title: 'A Window on It', description: 'The cabins face out, with wide panoramic windows for the glaciers.', image: photo('australis-cabin') },
    ],
    destinations: [
      { name: 'The Glaciers', blurb: 'Pía and Águila, blue ice at the end of long, silent arms of the Beagle Channel.', image_url: photo('australis-glacier') },
      { name: 'Tierra del Fuego', blurb: 'The Strait of Magellan, forests bent by the wind, and penguins going about their day.', image_url: photo('australis-penguins') },
    ],
    ships: [
      { name: 'Stella Australis', description: 'One hundred cabins, sailing these channels since 2010.' },
      { name: 'Ventus Australis', description: 'Her sister from 2018, on the same route in the other direction.' },
    ],
    gallery: ['australis-hero', 'australis-g1', 'australis-g2', 'australis-g3'].map(photo),
  },
  {
    name: 'Coral Expeditions', slug: 'coral-expeditions',
    tagline: 'The Australia most Australians haven’t seen',
    description: 'Three small ships, more than 40 years of local knowledge, and a coastline with almost no one on it.',
    hero: photo('coral-hero'),
    intro: {
      eyebrow: 'Coral Expeditions',
      heading: 'Red rock, warm water',
      body: 'The Kimberley does not have roads where you want them. It has gorges, waterfalls, rock art older than anything you learned in school, and tides that turn the sea into a river. Coral Expeditions has been finding its way around this coast for more than 40 years. You ride out in the early cool, swim where the guide says it is wise to swim, and end the day with a cold drink on a beach that has no footprints but yours.',
    },
    benefits: [
      { title: 'Close to the Rock', description: 'Small ships come in where big ones cannot, then send you up the rivers in their own excursion boats.', image: photo('coral-tender') },
      { title: 'Guides From Here', description: 'They know the country, the birds and the stories, and they know when to say nothing.', image: photo('coral-guide') },
      { title: 'A Cool, Quiet Room', description: 'Warm timber, a good armchair and, in some staterooms, a balcony for the last of the light.', image: photo('coral-stateroom') },
    ],
    destinations: [
      { name: 'The Kimberley', blurb: 'Ten nights between Darwin and Broome. Orange cliffs, waterfalls at full strength in March and April and, later in the season, humpbacks heading north.', image_url: photo('coral-kimberley') },
      { name: 'The Reef and the Islands Beyond', blurb: 'The outer Great Barrier Reef, Raja Ampat, Papua New Guinea and the wild islands south of New Zealand.', image_url: photo('coral-reef') },
    ],
    ships: [
      { name: 'Coral Adventurer', description: 'Built for remote coasts, with excursion boats carried on board.' },
      { name: 'Coral Geographer', description: 'Her sister, bound for Indonesia in early 2028.' },
      { name: 'Coral Discoverer', description: 'Freshly refurbished, and a Kimberley regular.' },
    ],
    gallery: ['coral-hero', 'coral-g1', 'coral-g2', 'coral-g3'].map(photo),
  },
  {
    name: 'Intrepid Travel', slug: 'intrepid',
    tagline: 'Small boats, local company',
    description: 'Adventure cruises with no more than 36 guests on board, led by someone who lives there.',
    hero: photo('intrepid-hero'),
    intro: {
      eyebrow: 'Intrepid Travel',
      heading: 'Travel with your sleeves rolled up',
      body: 'This is the friendly one. A small motor yacht, a local leader who seems to know everybody at the dock, and a swim stop whenever the water looks right. In Croatia you tie up in the old town and walk to dinner. In the Galápagos you share the beach with sea lions, who were there first. Come for the places. You will stay in touch with the people.',
    },
    benefits: [
      { title: 'Never a Crowd', description: 'Up to 36 guests in Croatia, and no more than 16 in the Galápagos.', image: photo('intrepid-boat') },
      { title: 'A Local in Charge', description: 'Your leader is from the region, and it shows by the first lunch.', image: photo('intrepid-leader') },
      { title: 'In the Water', description: 'Snorkeling gear is included. Some trips add kayaks and paddleboards.', image: photo('intrepid-snorkel') },
    ],
    destinations: [
      { name: 'Croatia', blurb: 'Split to Dubrovnik in eight days, with island wine, lavender and an old town most evenings.', image_url: photo('intrepid-croatia') },
      { name: 'The Galápagos', blurb: 'Green turtles, rays and very relaxed iguanas, seen a few steps or a few strokes away.', image_url: photo('intrepid-galapagos') },
    ],
    ships: [
      { name: 'M/S Aurora', description: 'The Adriatic, for up to 36 guests.' },
      { name: 'Grand Queen Beatriz', description: 'The Galápagos, with a maximum of 16.' },
      { name: 'Grand Daphne', description: 'Also in the Galápagos, and just as small.' },
    ],
    gallery: ['intrepid-hero', 'intrepid-g1', 'intrepid-g2', 'intrepid-g3'].map(photo),
  },
]
