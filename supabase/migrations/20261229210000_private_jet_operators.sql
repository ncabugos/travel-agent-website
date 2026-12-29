-- Private jets: three more operators and one new Four Seasons journey.
--
-- Adds A&K Private Jet Journeys, Aman Jet Expeditions and Privé Jets to
-- private_journeys (journey_type 'jet'), and appends Coastlines and Culture to
-- the Four Seasons Private Jet row.
--
-- Sources, read 2026-12-29:
--   abercrombiekent.com/all-journeys/private-jet-journeys (names, months, days,
--     stops, per-person prices, aircraft, team)
--   aman.com/journeys/jet-expeditions and its six journey pages (dates, nights,
--     stops, guest limit; Aman publishes no prices)
--   fourseasons.com/privatejet/journeys/coastlines-and-culture
--   Virtuoso supplier profile for Privé Jets (services, flight credits)
-- Copy is written from those facts, not lifted.
--
-- A&K has no licensed photography in the repo, so its pages render the
-- typographic hero. Aman uses the Aman hotel-programme imagery already on file.
-- Privé Jets is on-demand charter with no fixed itineraries, so
-- sample_journeys is empty and T2JourneyDetail skips that section.
--
-- All literals are dollar-quoted so apostrophes are written once.

insert into public.private_journeys
  (slug, name, journey_type, tagline, description, intro, destinations,
   experiences, sample_journeys, benefits, price_from_usd, price_note,
   hero_image_url, logo_url_white, slider_images, sort_order)
values
(
  $q$abercrombie-kent-private-jet$q$,
  $q$A&K Private Jet Journeys$q$,
  $q$jet$q$,
  $q$Boeing 757, limited to 50 guests$q$,
  $q$Seven journeys run in 2027 and 2028, each 22 to 28 days. Published prices run from USD 169,500 to USD 225,000 per person.$q$,
  $q${"eyebrow": "Private Aviation", "heading": "Seven journeys in 2027 and 2028, each limited to 50 guests.", "body": "Every journey flies the Abercrombie & Kent Boeing 757 with lie-flat seats and no more than 50 guests. A Tour Director, Tour Managers, an executive chef, a physician and a professional photographer travel with the group. Hotels, lodges and riverboats are chosen by A&K, and many are reserved for the group alone. Visa support, luggage handling and laundry are included."}$q$::jsonb,
  $q$[{"name": "Africa", "blurb": "The Maasai Mara, mountain gorillas in Rwanda, Cape Town, Victoria Falls and Marrakech on Africa: Across a Continent. Londolozi, the Serengeti and Amboseli on the around-the-world journeys."}, {"name": "Asia & the Pacific", "blurb": "Bali, the Komodo dragons of Rinca Island, Tasmania, Queenstown, Tokyo, Borneo, Luang Prabang and Bora Bora."}, {"name": "The Americas & Antarctica", "blurb": "The Galápagos, Easter Island, the Atacama, the Pantanal, Costa Rica, and four days in Antarctica aboard a privately chartered expedition ship."}, {"name": "Europe & Central Asia", "blurb": "Sicily, Malta, Crete, the Azores, Sofia, Tbilisi, Almaty and Bishkek."}]$q$::jsonb,
  $q$[{"icon": "upgrade", "title": "Boeing 757, 50 Guests", "description": "The A&K Boeing 757 has lie-flat seating and carries no more than 50 guests."}, {"icon": "excursion", "title": "Tour Director and Tour Managers", "description": "A Tour Director travels the full journey and works with Tour Managers and local guides at every stop."}, {"icon": "breakfast", "title": "On-Board Executive Chef", "description": "Menus follow the destinations on the route."}, {"icon": "default", "title": "Journey Physician", "description": "A doctor travels with the group, available 24 hours a day."}, {"icon": "default", "title": "Professional Photographer", "description": "A photographer covers the journey and guests receive all of the photographs."}, {"icon": "luggage", "title": "Luggage, Visas and Laundry", "description": "A Luggage Manager handles bags at every stop. Visa support, a 24/7 concierge and laundry are included."}]$q$::jsonb,
  $q$[{"name": "Africa: Across a Continent by Private Jet", "days": 22, "dates": "February 2027", "price_from_usd": 169500, "stops": ["London", "Tunis", "Nairobi", "Maasai Mara", "Kigali", "Volcanoes National Park", "Cape Town", "Victoria Falls", "Chobe National Park", "Cotonou", "Er-Rachidia", "A&K Private Desert Camp", "Marrakech"], "blurb": "Seven countries in 22 days: the ruins of Tunisia, the Maasai Mara, a private meeting with a Gorilla Doctor before gorilla trekking in Rwanda, the Cape winelands, Victoria Falls, and an A&K private camp in the Moroccan desert."}, {"name": "Epic Islands and Landscapes: Around the World by Private Jet", "days": 26, "dates": "May 2027", "price_from_usd": 189500, "stops": ["Fort Lauderdale", "Guayaquil", "Galápagos", "Easter Island", "Rarotonga", "Christchurch", "Queenstown", "Bali", "Hambantota", "Yala National Park", "Arusha", "Serengeti", "Palermo", "Boston"], "blurb": "The Galápagos, Easter Island and the Cook Islands, a helicopter flight over Milford Sound, Bali, Sri Lanka, the Serengeti, and Sicily by private Alfa Romeo."}, {"name": "Wild Wonders: Around the World by Private Jet", "days": 26, "dates": "September 2027", "price_from_usd": 189500, "stops": ["Kailua-Kona", "Nadi", "Denarau Island", "Canberra", "Hobart", "Bali", "Rinca", "Mahé", "Johannesburg", "Londolozi", "Salvador", "Campo Grande", "Caiman", "San José", "Tortuguero", "Fort Lauderdale"], "blurb": "Eight wildlife regions: Fiji, an after-hours visit to a Tasmanian wildlife sanctuary, the Komodo dragons of Rinca Island, the Seychelles, Londolozi in South Africa, the Brazilian Pantanal and the rainforests of Costa Rica."}, {"name": "Hidden Horizons: A Private Jet Journey", "days": 26, "dates": "October 2027", "price_from_usd": 198500, "stops": ["London", "São Miguel", "Algiers", "Accra", "Kumasi", "São Tomé", "Victoria Falls", "Mahé", "Almaty", "Sofia"], "blurb": "Less-visited destinations: the Azores, Algeria, a royal audience in the Ashanti capital of Kumasi, São Tomé, Victoria Falls, the Seychelles, Kazakhstan and Bulgaria."}, {"name": "The Seven Continents by Private Jet: One Extraordinary World", "days": 28, "dates": "January 2028", "price_from_usd": 225000, "stops": ["Miami", "Iguazú Falls", "Punta Arenas", "King George Island", "South Shetland Islands", "Easter Island", "Auckland", "Uluru", "Hanoi", "Luang Prabang", "Malé", "Aswan", "Luxor", "Madrid"], "blurb": "The first A&K journey to reach all seven continents. Four days in Antarctica aboard a privately chartered expedition ship, Easter Island, Uluru, Laos, the Maldives, and the Nile on an A&K Sanctuary riverboat with access to the tombs of Tutankhamun and Amenhotep III."}, {"name": "Wildlife Safari: Around the World by Private Jet", "days": 26, "dates": "February 2028", "price_from_usd": 199500, "stops": ["Portland", "La Paz", "Kailua-Kona", "Tokyo", "Borneo", "Varanasi", "Khajuraho", "Mahé", "Kigali", "Volcanoes National Park", "Nairobi", "Amboseli", "Malta", "Boston"], "blurb": "Nine destinations built around wildlife: whale sharks in Mexico, snow monkeys in Japan, Borneo, Bengal tigers in Panna National Park, gorillas in Rwanda and the elephant herds of Amboseli."}, {"name": "Beyond the Map: Around the World by Private Jet", "days": 26, "dates": "October 2028", "price_from_usd": 207000, "stops": ["Panama City", "Antofagasta", "Calama", "San Pedro de Atacama", "Easter Island", "Papeete", "Bora Bora", "Port Vila", "Bandar Seri Begawan", "Bishkek", "Tbilisi", "Crete", "Boston"], "blurb": "Seven destinations new to A&K private jet journeys, including an active volcano in Vanuatu, Brunei, nomadic life in Kyrgyzstan, and the food and traditional arts of Georgia."}]$q$::jsonb,
  $q$[{"icon": "vip", "title": "Preferred Partner Booking", "description": "Your booking carries partner recognition with A&K rather than arriving as an anonymous reservation."}, {"icon": "priority", "title": "Space on Sold-Out Departures", "description": "We work the waitlist directly with A&K rather than through a public form."}, {"icon": "transfer", "title": "Hotels Before and After", "description": "Pre- and post-journey stays booked with the same partner benefits as the rest of your travel."}, {"icon": "default", "title": "One Point of Contact", "description": "Deposits, documents, insurance and changes run through us for the length of the booking."}]$q$::jsonb,
  169500,
  $q$Per person, as published by Abercrombie & Kent for 2027 and 2028 departures. A&K lists departures by month; we confirm exact dates, current pricing and remaining space before you book.$q$,
  null,
  null,
  $q$[]$q$::jsonb,
  11
),
(
  $q$aman-jet-expeditions$q$,
  $q$Aman Jet Expeditions$q$,
  $q$jet$q$,
  $q$Private jet expeditions for up to 18 guests$q$,
  $q$Six expeditions are scheduled for 2027 and 2028, from 12 to 21 nights. Aman does not publish prices, so we quote each departure on request.$q$,
  $q${"eyebrow": "Private Aviation", "heading": "Six expeditions in 2027 and 2028, built around Aman hotels and resorts.", "body": "Each expedition travels by private jet with a group of up to 18 guests and stays at Aman properties along the route. Routes cover Southeast Asia, China, Japan, Bhutan, India, the Indian Ocean and the Mediterranean. Aman also plans private jet travel for individuals and families on request."}$q$::jsonb,
  $q$[{"name": "Southeast Asia", "image_url": "/media/hotel-programs/aman/home-slider-image-AmanPuri-Thailand.jpg", "blurb": "Amanoi in Vietnam, Amantaka in Luang Prabang, Amansara at Angkor, Amanpuri in Phuket and Aman Nai Lert Bangkok."}, {"name": "Japan & China", "blurb": "Aman Tokyo, Aman Kyoto, Amandayan in Lijiang, Amanfayun in Hangzhou and Amanyangyun in Shanghai."}, {"name": "Bhutan, India & the Indian Ocean", "blurb": "Amankora in Paro, Amanbagh in Rajasthan with a stop at the Taj Mahal, Amanwella in Sri Lanka and Aman Maldives."}, {"name": "Europe & North Africa", "blurb": "Aman Venice, Amanzoe in Greece, Aman Sveti Stefan in Montenegro and Amanjena in Marrakech."}]$q$::jsonb,
  $q$[{"icon": "vip", "title": "Up to 18 Guests", "description": "Each expedition is limited to 18 guests."}, {"icon": "upgrade", "title": "Aman Hotels and Resorts", "description": "Nights are spent at Aman properties wherever there is one on the route."}, {"icon": "excursion", "title": "Arranged at Each Stop", "description": "Examples from current expeditions: day tours and a sake tasting in Kyoto, a Baci ceremony and a boat trip on the Mekong in Luang Prabang, and an evening river cruise with dinner in Bangkok."}, {"icon": "default", "title": "Private Charter", "description": "Aman also arranges individual journeys by private jet or yacht, planned by its own concierge team."}]$q$::jsonb,
  $q$[{"name": "Discover Southeast Asia", "days": 14, "dates": "Feb 21 to Mar 6, 2027 · Nov 7 to 20, 2027 · Feb 6 to 19, 2028 · Oct 29 to Nov 11, 2028", "image_url": "/media/hotel-programs/aman/home-slider-image-AmanPuri-Thailand.jpg", "stops": ["Vinh Hy Bay", "Luang Prabang", "Siem Reap", "Phuket", "Bangkok"], "blurb": "13 nights at Amanoi, Amantaka, Amansara, Amanpuri and Aman Nai Lert Bangkok. Four departures are scheduled."}, {"name": "The Grandest Tour", "days": 21, "dates": "April 11 to May 1, 2027", "stops": ["Tokyo", "Vinh Hy Bay", "Lijiang", "Paro", "Alwar", "Agra", "Samarkand", "Porto Heli"], "blurb": "Seven countries from Japan to Greece: Aman Tokyo, Amanoi, Amandayan, Amankora in Bhutan, Amanbagh in Rajasthan, a stop at the Taj Mahal, Samarkand, and Amanzoe in the Peloponnese."}, {"name": "Around the World in Three Continents", "days": 22, "dates": "October 17 to November 7, 2027", "stops": ["Kyoto", "Pamalican Island", "Borobudur", "Tangalle", "Dubai", "Venice", "Marrakech"], "blurb": "21 nights across Asia, Europe and Africa: Aman Kyoto, Amanpulo in the Philippines, Amanjiwo in Java, Amanwella in Sri Lanka, Dubai, Aman Venice and Amanjena in Marrakech."}, {"name": "Cultural Treasures of Asia", "days": 16, "dates": "March 4 to 19, 2028", "stops": ["Tokyo", "Siem Reap", "Lijiang", "Paro", "Alwar", "Agra", "New Delhi"], "blurb": "15 nights: Aman Tokyo, Amansara at Angkor, Amandayan in Lijiang, Amankora in Bhutan and Amanbagh in Rajasthan, with a stop at the Taj Mahal and a final night in New Delhi."}, {"name": "China's UNESCO Treasures", "days": 13, "dates": "May 14 to 26, 2028", "stops": ["Beijing", "Xi'an", "Hangzhou", "Lijiang", "Zhangjiajie", "Shanghai"], "blurb": "12 nights in China: three days in Beijing, Xi'an, Amanfayun in Hangzhou, three nights at Amandayan in Lijiang, Zhangjiajie, and Amanyangyun in Shanghai."}, {"name": "From Islands to Ancient Worlds", "days": 18, "dates": "October 4 to 21, 2028", "stops": ["Kyoto", "Pamalican Island", "Borobudur", "Vaavu Atoll", "Dubai", "Sveti Stefan", "Mostar", "Istanbul"], "blurb": "17 nights: Aman Kyoto, Amanpulo, Amanjiwo, Aman Maldives, three nights in Dubai, Aman Sveti Stefan in Montenegro with a helicopter trip to Mostar, ending in Istanbul."}]$q$::jsonb,
  $q$[{"icon": "priority", "title": "Space Confirmed Directly", "description": "With 18 places per departure, we check remaining space and the current rate with Aman before you commit to dates."}, {"icon": "transfer", "title": "Hotels Before and After", "description": "Pre- and post-journey stays booked with the same partner benefits as the rest of your travel."}, {"icon": "default", "title": "One Point of Contact", "description": "Deposits, documents, insurance and changes run through us for the length of the booking."}]$q$::jsonb,
  null,
  $q$Aman does not publish prices for Jet Expeditions. We confirm the rate and remaining space for each departure on request.$q$,
  $q$/media/hotel-programs/aman/home-slider-image-AmanPuri-Thailand.jpg$q$,
  $q$/assets/supplier logos/white transparent/Aman-white-600.png$q$,
  $q$["/media/hotel-programs/aman/aman-slider-1-1500.jpg", "/media/hotel-programs/aman/aman-slider-2-1500.jpg", "/media/hotel-programs/aman/aman-slider-3-1500.jpg"]$q$::jsonb,
  12
),
(
  $q$prive-jets$q$,
  $q$Privé Jets$q$,
  $q$jet$q$,
  $q$Private jet charter worldwide$q$,
  $q$On-demand charter with access to more than 6,000 aircraft worldwide, from helicopters to airliners. Open 24 hours a day, with offices in Florida and France. A Virtuoso preferred supplier since 2012.$q$,
  $q${"eyebrow": "Private Charter", "heading": "Your own aircraft, on your own schedule.", "body": "Charter suits a flight to a resort, a trip with several stops, or a group that needs a larger aircraft. Privé Jets sources the aircraft and quotes one-way pricing worldwide."}$q$::jsonb,
  $q$[]$q$::jsonb,
  $q$[{"icon": "upgrade", "title": "Light Jets", "description": "For shorter flights and smaller groups."}, {"icon": "upgrade", "title": "Midsize and Super Midsize Jets", "description": "More cabin space and longer range."}, {"icon": "upgrade", "title": "Heavy Jets and Airliners", "description": "Long-haul flights and larger groups."}, {"icon": "transfer", "title": "Helicopters and Turboprops", "description": "Short transfers and smaller airfields."}]$q$::jsonb,
  $q$[]$q$::jsonb,
  $q$[{"icon": "credit", "title": "Virtuoso Flight Credit", "description": "Clients of Virtuoso member advisors receive a credit toward ground transportation or catering on each confirmed flight: USD 50 on helicopters and propeller aircraft, USD 100 on light jets, USD 150 on midsize and super midsize jets, and USD 200 on heavy jets and airliners."}, {"icon": "transfer", "title": "Flight, Hotel and Ground Together", "description": "We book the charter alongside your hotels and transfers, so arrival times and cars line up."}, {"icon": "default", "title": "One Point of Contact", "description": "Deposits, documents, insurance and changes run through us for the length of the booking."}]$q$::jsonb,
  null,
  $q$Charter is priced per flight on request.$q$,
  null,
  null,
  $q$[]$q$::jsonb,
  13
)
on conflict (slug) do nothing;

-- Four Seasons: tenth journey, placed by departure date ahead of African Wonders.
update public.private_journeys set
  sample_journeys = jsonb_insert(sample_journeys, '{8}', $q${"name": "Coastlines and Culture", "days": 23, "dates": "May 4 to 26, 2028", "price_from_usd": 238000, "stops": ["San Francisco", "Seoul", "Hangzhou", "Sri Lanka", "Zanzibar", "Sharm El Sheikh", "Cap Ferrat", "Hampshire"], "blurb": "New for 2028. Eight destinations from East Asia to the Mediterranean: a monk-led visit to Jinshan Temple and a private calligraphy class in Hangzhou, Sri Lanka, Zanzibar, diving the Red Sea reefs at Sharm El Sheikh, then Cap Ferrat and Hampshire."}$q$::jsonb),
  description = $q$Ten itineraries run in 2027 and 2028: around-the-world routings of 21 to 23 days, and regional journeys through Africa, Asia, the Americas and Antarctica. Published prices run from USD 167,000 to USD 252,000 per person, and several 2027 departures are already on waitlist.$q$,
  updated_at = now()
where slug = 'four-seasons-private-jet'
  and not sample_journeys @> '[{"name": "Coastlines and Culture"}]'::jsonb;
