// Typical timings, as a starting point. Steps: [label, minutes, 0 cooks alone | 1 hands-on | 2 rests, oven °C, scales with weight].
// Turkey: British Turkey's rule, 20 min/kg + 70, or + 90 from 4 kg, at 190 °C. Poultry is done at 74 °C / 165 °F (USDA).
const r = v => Math.round(v / 5) * 5;
export const LIB = [
  { id: 'turkey', name: 'Roast turkey', kg: 5, min: 2, max: 12, tags: 'christmas bird', check: 74,
    steps: w => [['Prepare & season', 20, 1], ['Roast', r(20 * w + (w < 4 ? 70 : 90)), 0, 190, 1], ['Rest under foil', 45, 2], ['Carve', 15, 1]] },
  { id: 'chicken', name: 'Roast chicken', kg: 1.6, min: 0.8, max: 3.5, tags: 'bird sunday', check: 74,
    steps: w => [['Season', 10, 1], ['Roast', r(w * 1000 / 450 * 20 + 20), 0, 190, 1], ['Rest', 15, 2], ['Carve', 5, 1]] },
  { id: 'beef', name: 'Roast beef (medium)', kg: 1.5, min: 0.8, max: 5, tags: 'joint sunday',
    steps: w => [['Season, bring to room temp', 30, 0], ['Sear in a hot oven', 20, 0, 220], ['Roast', r(w * 1000 / 500 * 20), 0, 180, 1], ['Rest', 20, 2], ['Carve', 10, 1]] },
  { id: 'lamb', name: 'Leg of lamb (medium)', kg: 2, min: 1, max: 4, tags: 'joint easter sunday',
    steps: w => [['Stud with garlic & rosemary', 15, 1], ['Blast in a hot oven', 20, 0, 220], ['Roast', r(w * 1000 / 500 * 15), 0, 190, 1], ['Rest', 20, 2], ['Carve', 10, 1]] },
  { id: 'roastpot', name: 'Roast potatoes', tags: 'sunday christmas', steps: () => [['Peel & cut', 15, 1], ['Parboil', 10, 0], ['Drain, rough up, into hot fat', 5, 1], ['Roast, turn once', 50, 0, 200]] },
  { id: 'mash', name: 'Mashed potatoes', tags: 'mash', steps: () => [['Peel & cut', 10, 1], ['Boil', 20, 0], ['Mash with butter', 5, 1]] },
  { id: 'bakedpot', name: 'Baked potatoes', tags: 'jacket', steps: () => [['Scrub, oil & salt', 3, 1], ['Bake', 60, 0, 200]] },
  { id: 'rice', name: 'Long-grain rice', tags: 'white', steps: () => [['Rinse', 3, 1], ['Simmer, lid on', 15, 0], ['Rest off the heat', 10, 2]] },
  { id: 'basmati', name: 'Basmati rice', tags: 'curry', steps: () => [['Rinse', 3, 1], ['Simmer, lid on', 10, 0], ['Rest off the heat', 5, 2]] },
  { id: 'pasta', name: 'Pasta (dried)', tags: 'spaghetti penne', steps: () => [['Bring water to the boil', 10, 0], ['Cook pasta', 10, 0], ['Drain & toss with sauce', 3, 1]] },
  { id: 'couscous', name: 'Couscous', steps: () => [['Boil the kettle', 3, 0], ['Soak, covered', 5, 2], ['Fluff with a fork', 1, 1]] },
  { id: 'quinoa', name: 'Quinoa', steps: () => [['Rinse', 2, 1], ['Simmer', 15, 0], ['Rest, covered', 5, 2]] },
  { id: 'risotto', name: 'Risotto', steps: () => [['Soften onion, toast rice', 8, 1], ['Add stock ladle by ladle', 18, 1], ['Beat in butter & cheese, rest', 2, 0]] },
  { id: 'broccoli', name: 'Steamed broccoli', tags: 'greens veg', steps: () => [['Cut into florets', 5, 1], ['Steam', 6, 0]] },
  { id: 'beans', name: 'Green beans', tags: 'greens veg', steps: () => [['Trim', 5, 1], ['Boil', 5, 0]] },
  { id: 'peas', name: 'Peas (frozen)', tags: 'veg', steps: () => [['Boil', 3, 0]] },
  { id: 'corn', name: 'Corn on the cob', tags: 'veg', steps: () => [['Husk', 3, 1], ['Boil', 8, 0]] },
  { id: 'carrots', name: 'Roast carrots', tags: 'veg sunday', steps: () => [['Peel & cut', 10, 1], ['Roast', 35, 0, 200]] },
  { id: 'parsnips', name: 'Honey-roast parsnips', tags: 'veg christmas', steps: () => [['Peel & quarter', 10, 1], ['Roast', 40, 0, 200]] },
  { id: 'sprouts', name: 'Brussels sprouts', tags: 'veg christmas', steps: () => [['Trim & halve', 10, 1], ['Roast', 25, 0, 200]] },
  { id: 'roastveg', name: 'Tray of roast veg', tags: 'veg mediterranean', steps: () => [['Chop', 15, 1], ['Roast', 40, 0, 200]] },
  { id: 'cabbage', name: 'Braised red cabbage', tags: 'veg christmas', steps: () => [['Shred', 10, 1], ['Braise on the hob', 60, 0]] },
  { id: 'caulicheese', name: 'Cauliflower cheese', tags: 'veg sunday', steps: () => [['Make sauce & assemble', 15, 1], ['Bake', 25, 0, 200]] },
  { id: 'yorkshire', name: 'Yorkshire puddings', tags: 'sunday', steps: () => [['Whisk the batter', 5, 1], ['Rest the batter', 30, 2], ['Heat oil in the tin', 10, 0, 220], ["Bake — don't open the door", 20, 0, 220]] },
  { id: 'pigs', name: 'Pigs in blankets', tags: 'christmas', steps: () => [['Wrap the sausages', 10, 1], ['Roast', 30, 0, 200]] },
  { id: 'stuffing', name: 'Stuffing balls', tags: 'christmas', steps: () => [['Mix & roll', 10, 1], ['Bake', 30, 0, 190]] },
  { id: 'gravy', name: 'Gravy', tags: 'sauce', steps: () => [['Make gravy from the pan juices', 10, 1]] },
  { id: 'breadsauce', name: 'Bread sauce', tags: 'christmas sauce', steps: () => [['Infuse milk with onion & cloves', 20, 0], ['Stir in breadcrumbs', 5, 1]] },
  { id: 'salmon', name: 'Baked salmon fillets', tags: 'fish', steps: () => [['Season', 3, 1], ['Bake', 14, 0, 200]] },
  { id: 'steak', name: 'Pan-fried steak', tags: 'beef', steps: () => [['Bring to room temp', 30, 0], ['Sear, turning often', 8, 1], ['Rest', 5, 2]] },
  { id: 'stirfry', name: 'Stir-fry', tags: 'wok', steps: () => [['Chop everything', 15, 1], ['Stir-fry', 6, 1]] },
  { id: 'curry', name: 'Curry', tags: 'sauce', steps: () => [['Fry onions & spices', 15, 1], ['Simmer', 30, 0]] },
  { id: 'dal', name: 'Dal', tags: 'lentils', steps: () => [['Rinse lentils', 3, 1], ['Simmer', 30, 0], ['Fry the tarka', 5, 1]] },
  { id: 'lasagne', name: 'Lasagne', tags: 'pasta bake', steps: () => [['Assemble', 30, 1], ['Bake', 45, 0, 180], ['Rest', 10, 2]] },
  { id: 'naan', name: 'Warm naan', tags: 'bread', steps: () => [['Warm in the oven', 5, 0, 200]] },
  { id: 'garlicbread', name: 'Garlic bread', tags: 'bread', steps: () => [['Butter & wrap', 5, 1], ['Bake', 10, 0, 200]] },
];

export const QUICK = ['chicken', 'roastpot', 'rice', 'pasta', 'broccoli', 'salmon', 'carrots', 'gravy'];

export const EXAMPLES = [
  { name: 'Sunday roast', serve: '19:00', note: 'Chicken, potatoes, carrots, beans', items: [['chicken', 1.6], ['roastpot'], ['carrots'], ['beans']] },
  { name: 'Christmas dinner', serve: '14:00', note: 'Turkey and seven trimmings', items: [['turkey', 5], ['roastpot'], ['pigs'], ['stuffing'], ['parsnips'], ['sprouts'], ['breadsauce'], ['gravy']] },
  { name: 'Salmon supper', serve: '19:00', note: 'Salmon, rice, green beans', items: [['salmon'], ['rice'], ['beans']] },
  { name: 'Curry night', serve: '19:30', note: 'Curry, dal, basmati, naan', items: [['curry'], ['dal'], ['basmati'], ['naan']] },
];
