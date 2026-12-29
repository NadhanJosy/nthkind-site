// Kinds of food, and a guess at the kind and storage time from a name. Months are a guide to quality, not safety:
// rounded from foodsafety.gov and the Missouri, Illinois and Purdue extension services.

export const KINDS = [
  { id: 'meat', label: 'Meat', keeps: 6 },
  { id: 'poultry', label: 'Poultry', keeps: 9 },
  { id: 'fish', label: 'Fish', keeps: 6 },
  { id: 'veg', label: 'Vegetables', keeps: 8 },
  { id: 'fruit', label: 'Fruit', keeps: 10 },
  { id: 'bread', label: 'Bread and baking', keeps: 3 },
  { id: 'meal', label: 'Cooked meals', keeps: 3 },
  { id: 'sweet', label: 'Sweet things', keeps: 2 },
  { id: 'other', label: 'Other', keeps: 6 },
];
const MONTHS = Object.fromEntries(KINDS.map((k) => [k.id, k.keeps]));

/** One word without its plural ending, so thigh/thighs, berry/berries and loaf/loaves meet. */
export function stem(word) {
  if (word.length < 3) return word;
  let w = word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word;
  if (w.endsWith('ie')) w = w.slice(0, -2) + 'y';
  else if (w.length > 3 && w.endsWith('e')) w = w.slice(0, -1);
  return w.endsWith('v') ? w.slice(0, -1) + 'f' : w;
}

export const wordsOf = (name) => String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '')
  .split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(stem);

// tier 3: a cooked dish, beats any ingredient. 2: an ordinary food. 1: a cut, says little about the animal.
const WORDS = [
  [3, 'meal', 0, `curry|stew|casserole|hotpot|hot pot|soup|chowder|broth|stock|bone broth|gravy|sauce|ragu|bolognese|bolognaise|
    spaghetti bolognese|spag bol|chilli|chili|chilli con carne|chili con carne|lasagne|lasagna|moussaka|cannelloni|ravioli|
    tortellini|gnocchi|pasta|pasta bake|noodle|macaroni|mac and cheese|mac n cheese|mac cheese|macaroni cheese|risotto|paella|
    biryani|pilau|pilaf|fried rice|rice|tikka masala|korma|bhuna|jalfrezi|balti|madras|rogan josh|vindaloo|butter chicken|dal|
    dahl|daal|dhal|tagine|goulash|stroganoff|fricassee|cassoulet|coq au vin|bourguignon|jambalaya|gumbo|pie|cottage pie|
    shepherd pie|shepherds pie|fish pie|pot pie|quiche|pizza|calzone|burrito|enchilada|fajita|taco|quesadilla|empanada|
    pasty|sausage roll|samosa|spring roll|dumpling|gyoza|potsticker|pierogi|wonton|dim sum|bao|stir fry|ratatouille|
    meatloaf|meat loaf|pulled pork|sloppy joe|ready meal|leftover|dinner|baby food|puree|toad in the hole|bubble and squeak|
    nut roast|falafel|onion bhaji|bhaji|pakora|kedgeree|ramen|pho|laksa|teriyaki|baked bean|refried bean|stuffing`],
  [2, 'meat', 0, `beef|pork|lamb|mutton|veal|venison|rabbit|goat|hogget|bison|boar|offal|liver|kidney|oxtail|ox cheek|
    brisket|shank|shin|tripe|haggis|meat|sweetbread|heart`],
  [2, 'meat', 1, 'bacon|lardon|pancetta|streaky'],
  [2, 'meat', 2, `ham|gammon|chorizo|salami|pepperoni|hot dog|hotdog|frankfurter|bratwurst|black pudding|white pudding|
    chipolata|pig in blanket|pigs in blanket|prosciutto|merguez`],
  [2, 'poultry', 0, `chicken|turkey|duck|goose|poultry|quail|guinea fowl|pheasant|partridge|pigeon|chicken nugget|
    chicken goujon|chicken kiev|kiev|nugget|giblet`],
  [2, 'poultry', 12, 'whole chicken|whole turkey|turkey crown|roasting chicken'],
  [2, 'fish', 0, `fish|fish finger|fish stick|fish cake|fishcake|plaice|sole|halibut|sea bass|seabass|bass|bream|tilapia|
    basa|monkfish|skate|snapper|catfish|swordfish|hake|scampi|squid|calamari|octopus|mussel|clam|oyster|scallop|crab|
    crab stick|lobster|crayfish|langoustine|seafood`],
  [2, 'fish', 3, 'salmon|mackerel|trout|tuna|sardine|herring|kipper|anchovy|smoked salmon'],
  [2, 'fish', 8, 'cod|haddock|pollock|pollack|coley|whiting'],
  [2, 'fish', 6, 'prawn|shrimp|king prawn'],
  [2, 'veg', 0, `pea|petit pois|mangetout|sugar snap|snow pea|bean|green bean|runner bean|broad bean|fava bean|butter bean|
    black bean|kidney bean|edamame|soya bean|soybean|lentil|chickpea|garbanzo|sweetcorn|corn|corn on the cob|carrot|broccoli|
    cauliflower|cauli|spinach|kale|chard|cabbage|sprout|brussels sprout|leek|onion|spring onion|shallot|garlic|ginger|pepper|
    bell pepper|chilli pepper|chili pepper|chillies|jalapeno|courgette|zucchini|aubergine|eggplant|mushroom|tomato|potato|
    sweet potato|roast potato|mashed potato|mash|chip|oven chip|fry|french fry|hash brown|wedge|waffle potato|potato waffle|
    croquette|tater tot|squash|butternut|butternut squash|pumpkin|parsnip|turnip|swede|rutabaga|beetroot|beet|celery|celeriac|
    asparagus|artichoke|okra|vegetable|veg|veggie|mixed veg|stir fry veg|stir fry vegetable|greens|green|herb|parsley|basil|coriander|
    cilantro|dill|mint|chive|thyme|rosemary|sage|bamia|cassava|yam|plantain|rocket|arugula|fennel|tofu`],
  [2, 'fruit', 0, `berry|strawberry|raspberry|blueberry|blackberry|cranberry|gooseberry|blackcurrant|redcurrant|currant|
    cherry|apple|pear|peach|nectarine|plum|damson|apricot|mango|pineapple|banana|grape|melon|watermelon|kiwi|papaya|
    pomegranate|passion fruit|fig|date|rhubarb|fruit|mixed fruit|fruit salad|acai|avocado|coconut|lychee|smoothie mix|
    apple sauce|applesauce|cranberry sauce|stewed apple|fruit puree|elderberry`],
  [2, 'fruit', 4, 'lemon|lime|orange|grapefruit|satsuma|clementine|mandarin|tangerine|citrus'],
  [2, 'bread', 0, `bread|loaf|sourdough|baguette|roll|bread roll|bun|burger bun|hot dog bun|bap|bagel|croissant|
    pain au chocolat|pitta|pita|naan|nan|chapati|roti|paratha|flatbread|wrap|tortilla|toast|garlic bread|focaccia|ciabatta|
    brioche|crumpet|english muffin|muffin|teacake|scone|pancake|waffle|crepe|biscuit|dough|pizza dough|pizza base|pastry|
    puff pastry|shortcrust|shortcrust pastry|filo|phyllo|pie crust|pastry case|breadcrumb|bread crumb|crouton|
    yorkshire pudding|yorkshire|banana bread|cornbread|hot cross bun|dumpling dough|stollen|panettone|soda bread`],
  [2, 'sweet', 0, `ice cream|icecream|gelato|sorbet|ice lolly|lolly|popsicle|ice pop|frozen yogurt|frozen yoghurt|
    choc ice|sundae|cake|cupcake|cheesecake|brownie|cooky|cookie|cookie dough|flapjack|doughnut|donut|eclair|profiterole|
    gateau|crumble|cobbler|tart|trifle|pudding|christmas pudding|christmas cake|sticky toffee pudding|dessert|meringue|
    pavlova|mousse|tiramisu|fudge|chocolate|mince pie|mincemeat|apple pie|cherry pie|pumpkin pie|pecan pie|key lime pie|
    fruit pie|custard|macaron|marshmallow|strudel|baklava|arctic roll|viennetta|sponge|parfait|granita|sweet`],
  [2, 'other', 0, `cheese|cheddar|mozzarella|parmesan|feta|halloumi|milk|breast milk|cream|creme fraiche|yogurt|yoghurt|egg|
    egg white|egg yolk|yeast|nut|almond|walnut|pecan|cashew|pine nut|peanut butter|pesto|hummus|houmous|seed|coffee|flour|
    ice|ice cube|quorn|tempeh|seitan|dog food|cat food|suet|juice|wine`],
  [2, 'other', 8, 'butter|garlic butter|margarine|lard|ghee'],
  [1, 'meat', 8, 'steak|chop|joint|rib|cutlet|loin|sirloin|ribeye|rump|roast|roasting joint|leg|shoulder'],
  [1, 'meat', 4, 'mince|minced|ground|ground meat|burger|beefburger|hamburger|patty|meatball|kofta|kebab'],
  [1, 'meat', 2, 'sausage|sausagemeat|sausage meat|banger|snag'],
  [1, 'poultry', 9, 'breast|thigh|drumstick|wing'],
  [1, 'fish', 6, 'fillet'],
];

const LIST = new Map();
let longest = 1;
for (const [tier, kind, keeps, text] of WORDS) {
  for (const phrase of text.split('|')) {
    const parts = wordsOf(phrase);
    longest = Math.max(longest, parts.length);
    const key = parts.join(' ');
    if (!LIST.has(key)) LIST.set(key, { key, tier, kind, keeps: keeps || MONTHS[kind], own: keeps > 0, size: parts.length });
  }
}

function matches(words) {
  const found = [];
  for (let at = 0; at < words.length; at += 1) {
    for (let size = Math.min(longest, words.length - at); size; size -= 1) {
      const entry = LIST.get(words.slice(at, at + size).join(' '));
      if (entry) found.push({ ...entry, at, end: at + size });
    }
  }
  // "apple pie" is one thing, so the "pie" inside it does not count.
  return found.filter((a) => !found.some((b) => b.size > a.size && b.at <= a.at && b.end >= a.end));
}

function work(name) {
  const words = wordsOf(name);
  let found = matches(words);
  // What comes after "with" or "in" is not the food: chicken in lemon.
  const cut = words.findIndex((w) => w === 'with' || w === 'in');
  const before = found.filter((m) => m.end <= cut);
  if (before.length) found = before;
  if (!found.length) return { kind: 'other', keeps: MONTHS.other };

  // The last word is usually the thing itself: lemon chicken, chicken burger.
  const last = (tier) => found.filter((m) => m.tier === tier).sort((a, b) => b.size - a.size || b.at - a.at)[0];
  const dish = last(3);
  const food = last(2);
  const part = last(1);
  if (dish) {
    const savoury = found.some((m) => m !== dish && ['meat', 'poultry', 'fish', 'veg'].includes(m.kind));
    if (dish.key === 'py' && food && !savoury && ['fruit', 'sweet'].includes(food.kind)) return { kind: 'sweet', keeps: MONTHS.sweet };
    if (['sauc', 'pure'].includes(dish.key) && food?.kind === 'fruit' && !savoury) return { kind: 'fruit', keeps: food.keeps };
    return { kind: 'meal', keeps: MONTHS.meal };
  }
  if (!food) return { kind: part.kind, keeps: part.keeps };
  if (part && part.kind === 'meat' && ['meat', 'poultry'].includes(food.kind)) {
    const whole = part.keeps === 8; // steaks, chops and joints keep longer, but only plain meat
    if (whole ? food.kind === 'meat' && !food.own : part.keeps < food.keeps) return { kind: food.kind, keeps: part.keeps };
  }
  return { kind: food.kind, keeps: food.keeps };
}

const known = new Map();
/** The kind and months a name suggests. "Chicken curry" is a meal, "Fish fingers" are fish. */
export function guess(name) {
  const key = String(name ?? '');
  if (!known.has(key)) {
    if (known.size > 2000) known.clear();
    known.set(key, work(key));
  }
  return { ...known.get(key) };
}

export function keepsFor(food) {
  if (food.keeps != null) return food.keeps;
  const g = guess(food.name);
  return g.kind === food.kind ? g.keeps : MONTHS[food.kind] ?? MONTHS.other;
}
