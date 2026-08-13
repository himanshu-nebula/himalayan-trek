import { NextRequest } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { ApiResponses, handleApiError } from '@/lib/api-responses';

interface TrekSeed {
  slug: string;
  name: string;
  region: string;
  state: string;
  duration_days: number;
  difficulty_level: string;
  max_altitude: string;
  best_season: string[];
  base_camp: string;
  short_description: string;
  description: string;
  highlights: any[];
  why_join: any[];
  itinerary: any[];
  what_to_carry: string[];
  fitness_required: string;
  cost_inr: number;
  cover_image_url: string;
  gallery_urls: string[];
  status: string;
  featured: boolean;
}

const treks: TrekSeed[] = [
  {
    slug: 'valley-of-flowers',
    name: 'Valley of Flowers Trek',
    region: 'Garhwal Himalayas',
    state: 'Uttarakhand',
    duration_days: 6,
    difficulty_level: 'Moderate',
    max_altitude: '14,400 ft',
    best_season: ['July', 'August', 'September'],
    base_camp: 'Govindghat',
    short_description:
      'Walk through a UNESCO World Heritage meadow bursting with over 500 species of wildflowers, set against the backdrop of towering Himalayan peaks.',
    description:
      'The Valley of Flowers is one of India\'s most iconic high-altitude meadows, nestled in the Garhwal Himalayas at an altitude of 14,400 feet. Declared a UNESCO World Heritage Site in 2005, this valley transforms into a living carpet of colour during the monsoon months when over 500 species of wildflowers bloom in waves. Starting from the holy town of Joshimath, the trail follows the pushpawati river through dense forests of birch and rhododendron, past waterfalls and glacial streams. Along the way, you will visit the sacred Hemkund Sahib, a revered Sikh shrine set beside a glacial lake at 15,200 feet. The combination of spiritual significance, ecological wonder, and sheer alpine beauty makes this trek a once-in-a-lifetime experience for nature lovers, photographers, and trekkers alike.',
    highlights: [
      { icon: 'flower', title: 'UNESCO World Heritage Meadow', description: 'Over 500 species of alpine wildflowers bloom across a 5 km wide valley' },
      { icon: 'mountain', title: 'Hemkund Sahib Lake', description: 'A sacred glacial lake at 15,200 ft surrounded by seven snow-clad peaks' },
      { icon: 'river', title: 'Pushpawati River Trail', description: 'Follow a glacial river through ancient birch and rhododendron forests' },
      { icon: 'camera', title: 'Photographer\'s Paradise', description: 'Blue poppy, Brahmakamal, and cobra lily among countless rare flowers' },
    ],
    why_join: [
      { icon: 'leaf', title: 'Rare Flora You Won\'t See Anywhere Else', description: 'Spot the elusive blue poppy, cobra lily, and Brahmakamal — flowers that grow only above 10,000 ft in the Himalayas. Our naturalist guides help you identify over 50 species during the trek.' },
      { icon: 'shield', title: 'Safe, Guided Ascent', description: 'Experienced mountain leaders with wilderness first-aid certification carry oxygen cylinders and pulse oximeters. Acclimatisation is built into every day\'s plan.' },
      { icon: 'tent', title: 'Comfortable Wilderness Camping', description: 'Three-season tents, insulated sleeping mats, and hot meals cooked fresh at every camp. We handle all logistics so you can focus on the trail.' },
      { icon: 'compass', title: 'Spiritual + Natural Combo', description: 'The only trek in India that combines a UNESCO natural heritage site with a sacred pilgrimage to Hemkund Sahib — two profound experiences in one journey.' },
    ],
    itinerary: [
      { day: 1, title: 'Drive Haridwar to Joshimath', description: 'A 10-hour scenic drive along the Alaknanda river, passing through Devprayag and Rudraprayag. Overnight stay at a guesthouse in Joshimath (6,150 ft).', distance: '255 km', altitude: '6,150 ft' },
      { day: 2, title: 'Joshimath to Govindghat, trek to Ghangaria', description: 'Drive 22 km to Govindghat, then begin the trek. A gradual 13 km ascent along the Lakshman Ganga through Bhyundar village. Overnight camp at Ghangaria (9,800 ft).', distance: '13 km trek', altitude: '9,800 ft' },
      { day: 3, title: 'Ghangaria to Valley of Flowers and back', description: 'The highlight day. A 5 km gentle ascent into the valley. Spend 4-5 hours exploring the meadows, photographing flowers, and taking in views of Rataban Peak. Return to Ghangaria by evening.', distance: '10 km round trip', altitude: '14,400 ft' },
      { day: 4, title: 'Ghangaria to Hemkund Sahib and back', description: 'A steep 6 km climb to Hemkund Sahib (15,200 ft) — one of the highest shrines in the world. Take a dip in the holy glacial lake. Descend back to Ghangaria.', distance: '12 km round trip', altitude: '15,200 ft' },
      { day: 5, title: 'Ghangaria to Govindghat, drive to Joshimath', description: 'Trek back down the same trail to Govindghat (13 km), then a short drive to Joshimath. Celebratory dinner and overnight at guesthouse.', distance: '13 km trek', altitude: '6,150 ft' },
      { day: 6, title: 'Joshimath to Haridwar', description: 'Departure drive back to Haridwar. Expected arrival by 6 PM. End of trek.', distance: '255 km', altitude: '1,100 ft' },
    ],
    what_to_carry: [
      'Sturdy waterproof trekking boots (broken in)',
      'Layered clothing: thermal base, fleece mid-layer, waterproof shell',
      'Down jacket for high-altitude cold',
      'Rain poncho (July–Sep is monsoon season)',
      'Sleeping bag rated to -5°C (provided on request)',
      'Headlamp with extra batteries',
      'Two 1-litre water bottles',
      'UV-protection sunglasses (Cat 3)',
      'Sunscreen SPF 50+ and lip balm',
      'Trekking pole (recommended for Hemkund descent)',
      'Personal medications and first-aid kit',
      'Camera with extra batteries (cold drains them faster)',
    ],
    fitness_required:
      'You should be able to jog 4 km in under 30 minutes, or walk 10 km comfortably. You should be able to hold a plank for 1 minute and climb 4 flights of stairs without severe breathlessness. The trek involves 5-7 hours of walking daily on steep trails. Start cardio preparation 6 weeks before departure.',
    cost_inr: 10500,
    cover_image_url: '/images/treks/valley-of-flowers-cover.jpg',
    gallery_urls: [
      '/images/treks/valley-of-flowers-1.jpg',
      '/images/treks/valley-of-flowers-2.jpg',
      '/images/treks/valley-of-flowers-3.jpg',
    ],
    status: 'published',
    featured: true,
  },
  {
    slug: 'kedarkantha',
    name: 'Kedarkantha Summit Trek',
    region: 'Govind Wildlife Sanctuary',
    state: 'Uttarakhand',
    duration_days: 2,
    difficulty_level: 'Easy',
    max_altitude: '12,500 ft',
    best_season: ['December', 'January', 'February', 'March', 'April'],
    base_camp: 'Sankri',
    short_description:
      'A beginner-friendly winter summit trek through snow-laden pine forests to one of the most rewarding sunrise viewpoints in the Himalayas.',
    description:
      'Kedarkantha is arguably India\'s most popular winter trek, and for good reason. The trail winds through the pine forests of Govind Wildlife Sanctuary, past frozen ponds and open meadows, to a 12,500 ft summit that offers a jaw-dropping 360-degree view of snow-capped peaks including Swargarohini, Bandarpoonch, and the Gangotri range. The summit climb in pre-dawn darkness, followed by a sunrise that paints the Himalayas in gold, is an experience that stays with trekkers forever. It is ideal for first-timers because the trail is well-defined, the altitude gain is gradual, and the campsites are exceptionally beautiful.',
    highlights: [
      { icon: 'mountain', title: '360 Degree Summit View', description: 'See 13 named Himalayan peaks from the summit including Swargarohini and Bandarpoonch' },
      { icon: 'snow', title: 'Snow-Clad Pine Forests', description: 'Walk through picture-perfect winter trails straight out of a storybook' },
      { icon: 'camp', title: 'Juda Ka Talab Camp', description: 'Camp beside a frozen alpine pond surrounded by tall pines' },
      { icon: 'sunrise', title: 'Sunrise Summit Climb', description: 'Climb in darkness to witness the Himalayas lit up in golden sunrise' },
    ],
    why_join: [
      { icon: 'leaf', title: 'Perfect for Beginners', description: 'Gentle gradient and well-marked trails make this the ideal first Himalayan trek. No prior high-altitude experience needed.' },
      { icon: 'shield', title: 'Excellent Winter Infrastructure', description: 'Our camps are equipped with insulated tents, hot water bottles, and a dedicated mess tent serving hot meals throughout.' },
      { icon: 'tent', title: 'Storybook Campsites', description: 'Camp at Juda Ka Talab, a frozen pond surrounded by pine trees — one of the most photographed campsites in India.' },
      { icon: 'compass', title: 'Best Summit-to-Effort Ratio', description: 'A short 2-day trek with a genuine peak summit — rare in the Himalayas where most summits require 6+ days.' },
    ],
    itinerary: [
      { day: 1, title: 'Drive to Sankri, trek to Juda Ka Talab', description: 'Drive from Dehradun to Sankri (7 hours). Begin the trek with a gentle 4 km ascent through pine forests to Juda Ka Talab campsite (9,100 ft).', distance: '4 km trek', altitude: '9,100 ft' },
      { day: 2, title: 'Juda Ka Talab to Kedarkantha Summit, descend to Sankri', description: 'Start at 4 AM. A 3 km steep climb to the 12,500 ft summit for sunrise. Descend 8 km back to Sankri. Drive back to Dehradun.', distance: '11 km trek', altitude: '12,500 ft' },
    ],
    what_to_carry: [
      'Waterproof trekking boots',
      'Thermal base layers (2 sets)',
      'Fleece jacket',
      'Heavy down jacket (-10°C rated)',
      'Waterproof snow pants',
      'Insulated gloves and woolen cap',
      'Headlamp',
      'Sunglasses (UV protection Cat 3)',
      'Sunscreen and lip balm',
      'Two water bottles',
      'Backpack rain cover',
    ],
    fitness_required:
      'Suitable for beginners with basic fitness. You should be able to walk 6 km comfortably. Light jogging or brisk walking for 3-4 weeks before the trek is sufficient. The summit day involves a pre-dawn climb on snow.',
    cost_inr: 4999,
    cover_image_url: '/images/treks/kedarkantha-cover.jpg',
    gallery_urls: [
      '/images/treks/kedarkantha-1.jpg',
      '/images/treks/kedarkantha-2.jpg',
    ],
    status: 'published',
    featured: true,
  },
  {
    slug: 'nag-tibba',
    name: 'Nag Tibba Weekend Trek',
    region: 'Garhwal Himalayas',
    state: 'Uttarakhand',
    duration_days: 1,
    difficulty_level: 'Easy',
    max_altitude: '9,915 ft',
    best_season: ['September', 'October', 'November', 'March', 'April', 'May'],
    base_camp: 'Pantwari',
    short_description:
      'A perfect one-day Himalayan getaway from Delhi — reach a 9,900 ft summit through oak and deodar forests in a single weekend.',
    description:
      'Nag Tibba, meaning "Serpent\'s Peak", is the highest peak in the Nag Tibba range of the lower Garhwal Himalayas. At 9,915 ft, it is the perfect introduction to Himalayan trekking for complete beginners and time-strapped adventurers. The trail starts from Pantwari village, a 3-hour drive from Dehradun, and climbs through dense oak and deodar forests teeming with Himalayan birdlife. The summit offers clear views of the Bandarpoonch, Kedarnath, and Chanabang peaks. It can be done as a day trek or an overnight camp — making it the most accessible real Himalayan summit experience near Delhi.',
    highlights: [
      { icon: 'mountain', title: 'Closest Summit Trek from Delhi', description: 'A genuine 9,900 ft Himalayan summit reachable in a single weekend from Delhi' },
      { icon: 'forest', title: 'Dense Oak Forests', description: 'Walk through ancient oak and deodar canopies rich with Himalayan birdlife' },
      { icon: 'camp', title: 'Starry Overnight Camp', description: 'Optional overnight camp with incredible stargazing away from city lights' },
      { icon: 'bird', title: 'Bird Watching Paradise', description: 'Spot Himalayan monal, kalij pheasant, and dozens of other species' },
    ],
    why_join: [
      { icon: 'leaf', title: 'Zero Experience Needed', description: 'The easiest real summit trek — no prior trekking experience required. Perfect for families and first-timers.' },
      { icon: 'shield', title: 'Minimal Altitude Risk', description: 'At under 10,000 ft, altitude sickness is extremely unlikely. Safe for children aged 10+.' },
      { icon: 'tent', title: 'Flexible Duration', description: 'Choose a single-day summit push or an overnight camp — we accommodate both options.' },
      { icon: 'compass', title: 'Incredible Return on Time', description: 'Just 48 hours from Delhi to summit and back. The most efficient Himalayan adventure possible.' },
    ],
    itinerary: [
      { day: 1, title: 'Drive to Pantwari, trek to Nag Tibba base, summit and descend', description: 'Early morning drive from Dehradun to Pantwari (85 km). Trek 4 km through oak forest to the Nag Devta temple, then a 2 km steep climb to the summit. Descend back to Pantwari and drive to Dehradun.', distance: '6 km trek', altitude: '9,915 ft' },
    ],
    what_to_carry: [
      'Comfortable trekking shoes with grip',
      'Layered clothing (fleece + light jacket)',
      'Windcheater',
      'Cap and sunglasses',
      'Sunscreen',
      'Two water bottles (2 litres)',
      'Energy bars and dry fruits',
      'Day backpack',
      'Light rain jacket',
    ],
    fitness_required:
      'Basic fitness sufficient. You should be able to walk 6 km on uneven terrain. No special preparation needed. Suitable for ages 10-60.',
    cost_inr: 1499,
    cover_image_url: '/images/treks/nag-tibba-cover.jpg',
    gallery_urls: [
      '/images/treks/nag-tibba-1.jpg',
    ],
    status: 'published',
    featured: false,
  },
  {
    slug: 'triund',
    name: 'Triund Hill Trek',
    region: 'Dhauladhar Range',
    state: 'Himachal Pradesh',
    duration_days: 1,
    difficulty_level: 'Easy',
    max_altitude: '9,350 ft',
    best_season: ['March', 'April', 'May', 'October', 'November'],
    base_camp: 'McLeod Ganj',
    short_description:
      'A stunning day trek above Dharamshala with uninterrupted views of the Dhauladhar range and the Kangra valley below.',
    description:
      'Triund is a classic ridge walk above McLeod Ganj, the home of the Dalai Lama. The well-maintained 7 km trail climbs steadily through rhododendron and oak forests before opening onto a wide grassy ridge at 9,350 ft. From here, the entire Dhauladhar range rises dramatically on one side while the Kangra valley stretches out below on the other. Triund is popular for its magnificent sunsets and overnight camping under a star-filled sky. The trek is easily accessible from Dharamshala and can be done in a day, though an overnight camp is highly recommended for the sunset and sunrise views.',
    highlights: [
      { icon: 'mountain', title: 'Dhauladhar Panorama', description: 'Uninterrupted 180-degree views of the snow-capped Dhauladhar range' },
      { icon: 'sunset', title: 'Legendary Sunsets', description: 'Watch the sun set behind the Dhauladhar from the Triund ridge — a Himalayan classic' },
      { icon: 'camp', title: 'Ridge Camp Under Stars', description: 'Camp on the open meadow with the Milky Way visible overhead' },
      { icon: 'flag', title: 'Home of the Dalai Lama', description: 'Combine your trek with a visit to McLeod Ganj and Tibetan culture' },
    ],
    why_join: [
      { icon: 'leaf', title: 'Most Accessible Himalayan Trek', description: 'A short 7 km trail from McLeod Ganj — the easiest organised Himalayan trek in India.' },
      { icon: 'shield', title: 'Well-Defined Trail', description: 'Maintained by the forest department with clear markers, food stalls, and rest points.' },
      { icon: 'tent', title: 'Comfortable Ridge Camping', description: 'Our premium camp package includes dome tents, sleeping bags, and freshly cooked meals on the ridge.' },
      { icon: 'compass', title: 'Cultural + Natural Combo', description: 'Experience Tibetan culture in McLeod Ganj before or after your trek — a unique combination.' },
    ],
    itinerary: [
      { day: 1, title: 'McLeod Ganj to Triund and back', description: 'Start from Gallu Devi temple above Dharamkot. A 7 km steady ascent through rhododendron forests to Triund ridge (9,350 ft). Spend 2 hours at the top, then descend the same route.', distance: '14 km round trip', altitude: '9,350 ft' },
    ],
    what_to_carry: [
      'Sturdy walking shoes',
      'Layered clothing (fleece + windcheater)',
      'Sun hat and sunglasses',
      'Sunscreen SPF 40+',
      'Two water bottles (2 litres)',
      'Snacks and energy bars',
      'Day backpack',
      'Light rain jacket',
      'Camera',
    ],
    fitness_required:
      'Basic walking fitness. The trail is well-maintained with a steady incline. Suitable for ages 8-65. No special preparation needed — just be able to walk 7 km uphill.',
    cost_inr: 999,
    cover_image_url: '/images/treks/triund-cover.jpg',
    gallery_urls: [
      '/images/treks/triund-1.jpg',
    ],
    status: 'published',
    featured: false,
  },
  {
    slug: 'hampta-pass',
    name: 'Hampta Pass Trek',
    region: 'Pir Panjal Range',
    state: 'Himachal Pradesh',
    duration_days: 4,
    difficulty_level: 'Moderate',
    max_altitude: '14,100 ft',
    best_season: ['June', 'July', 'August', 'September'],
    base_camp: 'Jobri',
    short_description:
      'A dramatic crossover trek from the lush green Kullu valley to the barren moonscape of Lahaul — two contrasting worlds in four days.',
    description:
      'Hampta Pass is a classic Himalayan crossover trek, meaning you start in one landscape and finish in a completely different one. The journey begins in the lush green forests and flower meadows of the Kullu valley, ascends through alpine terrain to the 14,100 ft Hampta Pass, and then descends into the stark, barren, almost lunar landscapes of Lahaul and Spiti. This stark contrast — from green to brown, from forests to rocks — is what makes Hampta Pass one of the most visually dramatic short treks in the Himalayas. A bonus visit to Chandratal, the crescent-shaped high-altitude lake, caps off the experience.',
    highlights: [
      { icon: 'mountain', title: 'Dramatic Landscape Crossover', description: 'Go from lush green forests to barren desert in a single day — a rare Himalayan transition' },
      { icon: 'lake', title: 'Chandratal Lake Visit', description: 'Visit the stunning crescent-shaped moon lake at 14,100 ft' },
      { icon: 'flower', title: 'Wildflower Meadows', description: 'Walk through carpets of Himalayan wildflowers in the Kullu valley section' },
      { icon: 'river', title: 'River Crossing Adventure', description: 'Multiple glacier-fed river crossings add thrilling adventure' },
    ],
    why_join: [
      { icon: 'leaf', title: 'Two Worlds in One Trek', description: 'No other 4-day trek in India offers such dramatic landscape contrast. Experience two completely different Himalayan ecosystems.' },
      { icon: 'shield', title: 'Ideal Moderate-Level Trek', description: 'The perfect step-up after beginner treks. Challenging enough to feel earned, accessible enough for fit first-timers.' },
      { icon: 'tent', title: 'Epic High-Altitude Camping', description: 'Camp at Balu ka Gera (12,400 ft) and Shea Goru (12,900 ft) — two of the most scenic campsites in Himachal.' },
      { icon: 'compass', title: 'Chandratal Extension', description: 'Add a day trip to Chandratal Lake — one of the most beautiful high-altitude lakes in India.' },
    ],
    itinerary: [
      { day: 1, title: 'Manali to Jobri, trek to Chika', description: 'Drive 30 minutes to Jobri, then a gentle 2 km walk along the Hampta river to Chika campsite (10,400 ft) through pine forests.', distance: '2 km trek', altitude: '10,400 ft' },
      { day: 2, title: 'Chika to Balu ka Gera', description: 'A 5 km ascent through open meadows and river crossings to Balu ka Gera (12,400 ft), the base camp for the pass.', distance: '5 km trek', altitude: '12,400 ft' },
      { day: 3, title: 'Balu ka Gera to Hampta Pass, descend to Shea Goru', description: 'The most challenging day. A 4 km steep climb to Hampta Pass (14,100 ft), then a dramatic 4 km descent into Lahaul to Shea Goru camp (12,900 ft).', distance: '8 km trek', altitude: '14,100 ft' },
      { day: 4, title: 'Shea Goru to Chatru, drive to Manali', description: 'A 4 km descent through the barren Lahaul landscape to Chatru. Drive back to Manali via Rohtang Pass. Optional Chandratal lake visit.', distance: '4 km trek', altitude: '11,000 ft' },
    ],
    what_to_carry: [
      'Sturdy waterproof trekking boots',
      'Layered clothing: thermals, fleece, down jacket',
      'Waterproof shell jacket and pants',
      'Trekking poles (recommended for river crossings)',
      'Headlamp with spare batteries',
      'Two water bottles (2 litres)',
      'UV sunglasses (Cat 3)',
      'Sunscreen SPF 50+',
      'Quick-dry towels',
      'Personal medications',
      'Snacks and energy bars',
      'Camera in waterproof case',
    ],
    fitness_required:
      'Moderate fitness required. You should be able to jog 5 km in under 35 minutes and walk 12 km in a day. The pass-crossing day (Day 3) is physically demanding. Start cardio preparation 4-6 weeks before departure.',
    cost_inr: 7999,
    cover_image_url: '/images/treks/hampta-pass-cover.jpg',
    gallery_urls: [
      '/images/treks/hampta-pass-1.jpg',
      '/images/treks/hampta-pass-2.jpg',
    ],
    status: 'published',
    featured: false,
  },
  {
    slug: 'roopkund',
    name: 'Roopkund Skeleton Lake Trek',
    region: 'Chamoli District',
    state: 'Uttarakhand',
    duration_days: 6,
    difficulty_level: 'Difficult',
    max_altitude: '16,499 ft',
    best_season: ['May', 'June', 'September', 'October'],
    base_camp: 'Lohajung',
    short_description:
      'A challenging expedition to a mysterious high-altitude glacial lake filled with ancient human skeletons, surrounded by some of India\'s most dramatic mountain scenery.',
    description:
      'Roopkund, the legendary "Skeleton Lake", sits at a dizzying 16,499 ft in the Trishul massif of the Garhwal Himalayas. The lake is famous for the hundreds of human skeletons visible at its bottom when the ice melts — believed to be from a 9th-century pilgrimage party caught in a massive hailstorm. Getting there is a serious trekking expedition: you will cross two high passes (Roopkund itself and the Junargali Pass at 17,400 ft), traverse alpine meadows (ali and bedni bugyals), walk through ancient oak forests, and camp under the shadow of Mt. Trishul (23,360 ft). This trek is considered one of India\'s most rewarding and challenging, requiring excellent fitness and a taste for high adventure.',
    highlights: [
      { icon: 'skull', title: 'The Mystery of Skeleton Lake', description: 'See hundreds of ancient human skeletons at the bottom of a glacial lake — an unsolved Himalayan mystery' },
      { icon: 'mountain', title: 'Mt. Trishul & Nanda Ghunti', description: 'Walk beneath the towering 23,000 ft Trishul massif — one of the most dramatic mountain backdrops in India' },
      { icon: 'flower', title: 'Ali & Bedni Bugyal', description: 'Cross two of India\'s finest high-altitude meadows — rolling green carpets above 11,000 ft' },
      { icon: 'pass', title: 'Junargali Pass Crossing', description: 'An optional ascent to 17,400 ft Junargali Pass with jaw-dropping close-up views of Roopkund' },
    ],
    why_join: [
      { icon: 'leaf', title: 'India\'s Most Iconic Adventure', description: 'Roopkund is on every serious trekker\'s bucket list — a true expedition-style trek with a compelling historical mystery.' },
      { icon: 'shield', title: 'Professional High-Altitude Team', description: 'Our guides have summited Roopkund 50+ times. We carry oxygen, pulse oximeters, and have emergency evacuation protocols.' },
      { icon: 'tent', title: 'Expedition-Grade Camping', description: 'High-altitude tents rated for -15°C, hot meals at 16,000 ft, and a dedicated acclimatisation strategy built into the itinerary.' },
      { icon: 'compass', title: 'Two Bugyals + Two Passes', description: 'No other 6-day trek packs in two alpine meadows, a high pass, AND a legendary mystery lake. Maximum scenery per day.' },
    ],
    itinerary: [
      { day: 1, title: 'Drive Kathgodam to Lohajung', description: 'A 10-hour drive through the Kumaon hills to Lohajung (7,700 ft), the base camp village. Briefing and equipment check in the evening.', distance: '230 km drive', altitude: '7,700 ft' },
      { day: 2, title: 'Lohajung to Didna Village', description: 'A moderate 8 km trek descending to the Neel Ganga river then climbing steeply to Didna village (8,800 ft). Homestay or camp.', distance: '8 km trek', altitude: '8,800 ft' },
      { day: 3, title: 'Didna to Ali Bugyal via Tolpani', description: 'A beautiful ascent through oak forests to Tolpani, then breaking out onto the spectacular Ali Bugyal meadow (11,700 ft).', distance: '10 km trek', altitude: '11,700 ft' },
      { day: 4, title: 'Ali Bugyal to Bedni Bugyal', description: 'A gentle 4 km ridge walk to Bedni Bugyal (12,000 ft), one of India\'s largest and most beautiful meadows. Views of Nanda Ghunti and Trishul.', distance: '4 km trek', altitude: '12,000 ft' },
      { day: 5, title: 'Bedni Bugyal to Bhagwabasa', description: 'A challenging 10 km trek climbing above the tree line through Patar Nachauni to Bhagwabasa (14,200 ft). The terrain becomes rocky and barren.', distance: '10 km trek', altitude: '14,200 ft' },
      { day: 6, title: 'Bhagwabasa to Roopkund to Patar Nachauni, descend to Wan, drive to Lohajung', description: 'A 2 AM start. Climb to Roopkund (16,499 ft) by dawn. Optional Junargali Pass (17,400 ft). Descend 15 km to Wan, then drive to Lohajung.', distance: '18 km trek', altitude: '16,499 ft' },
    ],
    what_to_carry: [
      'Mountaineering-grade waterproof boots',
      'Full layering system: thermals, fleece, down jacket (-15°C rated)',
      'Waterproof Gore-Tex shell jacket and pants',
      'Insulated gloves + spare pair',
      'Balaclava and woolen cap',
      'UV/glacier glasses (Cat 4)',
      'Headlamp with lithium batteries',
      'Two 1-litre insulated water bottles',
      'Sunscreen SPF 50+, lip balm with SPF',
      'Trekking poles (essential)',
      'Diamox (consult your doctor)',
      'Personal first-aid kit',
      '-10°C rated sleeping bag',
      'Thermal socks (3 pairs)',
    ],
    fitness_required:
      'High fitness level required. You must be able to jog 5 km in under 25 minutes, hold a plank for 2 minutes, and climb 10 flights of stairs without rest. The summit day involves 18 km of trekking with a 1,000+ metre elevation gain to nearly 17,000 ft. Start a rigorous cardio and strength program 8 weeks before departure.',
    cost_inr: 13500,
    cover_image_url: '/images/treks/roopkund-cover.jpg',
    gallery_urls: [
      '/images/treks/roopkund-1.jpg',
      '/images/treks/roopkund-2.jpg',
    ],
    status: 'published',
    featured: false,
  },
];

export async function POST(_request: NextRequest) {
  try {
    const supabase = await createClient();

    // First check if treks already exist
    const { data: existing } = await supabase
      .from('treks')
      .select('slug')
      .eq('slug', treks[0].slug)
      .maybeSingle();

    if (existing) {
      return ApiResponses.success(
        { message: 'Treks already seeded', count: treks.length },
        'Database already contains seed data',
      );
    }

    // Insert all treks
    const { data, error } = await supabase
      .from('treks')
      .insert(treks)
      .select();

    if (error) throw error;

    return ApiResponses.success(
      { count: data?.length || treks.length, treks: data?.map(t => t.slug) },
      `Seeded ${data?.length || treks.length} treks successfully`,
    );
  } catch (error) {
    return handleApiError(error);
  }
}
