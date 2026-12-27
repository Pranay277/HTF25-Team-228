import type { OutfitSuggestion, WardrobeItem } from '../types/api'

export const DEMO_WARDROBE: WardrobeItem[] = [
  {
    item_id: 'demo-cream-silk-blouse',
    description: 'Cream Silk Blouse',
    image_url: '/images/cream-silk-blouse.jpg',
    category: 'top',
    subcategory: 'blouse',
    colors: ['ivory', 'champagne'],
    pattern: 'solid',
    style_tags: ['minimalist', 'classic', 'quiet luxury'],
    formality_level: 4,
  },
  {
    item_id: 'demo-camel-wool-blazer',
    description: 'Camel Wool Blazer',
    image_url: '/images/camel-wool-blazer.jpg',
    category: 'outerwear',
    subcategory: 'blazer',
    colors: ['camel', 'espresso'],
    pattern: 'solid',
    style_tags: ['classic', 'gen x', 'old money'],
    formality_level: 4,
  },
  {
    item_id: 'demo-blue-ripped-jeans',
    description: 'Blue Ripped Jeans',
    image_url: '/images/blue-ripped-jeans.jpg',
    category: 'bottom',
    subcategory: 'jeans',
    colors: ['blue'],
    pattern: 'solid',
    style_tags: ['casual', 'streetwear', 'gen z'],
    formality_level: 1,
  },
  {
    item_id: 'demo-leather-loafers',
    description: 'Leather Loafers',
    image_url: '/images/leather-loafers.jpg',
    category: 'shoes',
    subcategory: 'loafers',
    colors: ['espresso', 'cognac'],
    pattern: 'solid',
    style_tags: ['classic', 'preppy', 'minimalist'],
    formality_level: 3,
  },
  {
    item_id: 'demo-white-graphic-tee',
    description: 'White Graphic Tee',
    image_url: '/images/white-graphic-tee.jpg',
    category: 'top',
    subcategory: 't-shirt',
    colors: ['white', 'black'],
    pattern: 'graphic',
    style_tags: ['casual', 'streetwear', 'gen z'],
    formality_level: 1,
  },
  {
    item_id: 'demo-striped-poplin-shirt',
    description: 'Striped Poplin Shirt',
    image_url: '/images/striped-poplin-shirt.jpg',
    category: 'top',
    subcategory: 'button-down',
    colors: ['ivory', 'slate'],
    pattern: 'striped',
    style_tags: ['classic', 'gen x', 'minimalist'],
    formality_level: 3,
  },
  {
    item_id: 'demo-white-poplin-shirt',
    description: 'White Poplin Shirt',
    image_url: '/images/white-poplin-shirt.jpg',
    category: 'top',
    subcategory: 'button-down',
    colors: ['white'],
    pattern: 'solid',
    style_tags: ['classic', 'minimalist', 'formal'],
    formality_level: 4,
  },
  {
    item_id: 'demo-charcoal-trousers',
    description: 'Charcoal Tailored Trousers',
    image_url: '/images/charcoal-trousers.jpg',
    category: 'bottom',
    subcategory: 'trousers',
    colors: ['charcoal'],
    pattern: 'solid',
    style_tags: ['classic', 'gen x', 'minimalist'],
    formality_level: 4,
  },
  {
    item_id: 'demo-oatmeal-sweater',
    description: 'Oatmeal Cashmere Sweater',
    image_url: '/images/oatmeal-sweater.jpg',
    category: 'top',
    subcategory: 'sweater',
    colors: ['oatmeal'],
    pattern: 'solid',
    style_tags: ['minimalist', 'quiet luxury', 'casual'],
    formality_level: 2,
  },
  {
    item_id: 'demo-espresso-trousers',
    description: 'Espresso Wide-Leg Trousers',
    image_url: '/images/espresso-trousers.jpg',
    category: 'bottom',
    subcategory: 'trousers',
    colors: ['espresso'],
    pattern: 'solid',
    style_tags: ['minimalist', 'gen x', 'relaxed'],
    formality_level: 3,
  },
]

export function demoGenerateOutfits(
  wardrobe: WardrobeItem[],
  occasion: string,
  styleVibe: string,
  weather?: string,
): OutfitSuggestion[] {
  const byId = new Map(wardrobe.map((item) => [item.item_id, item]))
  const pick = (id: string) => (byId.has(id) ? id : undefined)
  const tops = wardrobe.filter((i) => i.category === 'top')
  const bottoms = wardrobe.filter((i) => i.category === 'bottom')
  const outerwear = wardrobe.filter((i) => i.category === 'outerwear')
  const shoes = wardrobe.filter((i) => i.category === 'shoes')

  const cold = weather?.toLowerCase() === 'cold'

  const combos: Array<{ ids: Array<string | undefined>; explanation: string; tip: string }> = [
    {
      ids: [
        pick('demo-camel-wool-blazer'),
        pick('demo-white-poplin-shirt'),
        pick('demo-charcoal-trousers'),
        pick('demo-leather-loafers'),
      ],
      explanation: `The structured camel blazer brings quiet authority to ${occasion}, while the crisp white shirt and tapered charcoal trousers keep the ${styleVibe} energy sharp and considered.`,
      tip: cold
        ? 'Layer the blazer over the shirt and leave the top button undone for effortless warmth without stiffness.'
        : 'Roll the sleeve cuffs once to show a sliver of shirt and soften the tailoring.',
    },
    {
      ids: [
        pick('demo-oatmeal-sweater'),
        pick('demo-espresso-trousers'),
        pick('demo-leather-loafers'),
      ],
      explanation: `A relaxed knit paired with fluid espresso trousers reads as understated ${styleVibe} — polished enough for ${occasion} without ever looking overdressed.`,
      tip: 'Try a light French tuck at the front to define the waist and let the trousers breathe.',
    },
    {
      ids: [
        pick('demo-striped-poplin-shirt'),
        pick('demo-blue-ripped-jeans'),
        pick('demo-camel-wool-blazer'),
        pick('demo-leather-loafers'),
      ],
      explanation: `Fine stripes and lived-in denim give this look a modern ${styleVibe} rhythm, with the camel blazer tying everything back to a refined palette for ${occasion}.`,
      tip: 'Push the sleeves up to the forearm and let the blazer drape open for an easy, off-duty finish.',
    },
    {
      ids: [
        pick('demo-cream-silk-blouse'),
        pick('demo-charcoal-trousers'),
        pick('demo-leather-loafers'),
      ],
      explanation: `The fluid silk against tailored charcoal creates a tactile contrast that feels intentional for ${occasion} and quietly nods to ${styleVibe}.`,
      tip: 'Tuck the blouse in fully and add a slim belt to sharpen the silhouette.',
    },
    {
      ids: [
        pick('demo-white-graphic-tee'),
        pick('demo-blue-ripped-jeans'),
        pick('demo-camel-wool-blazer'),
      ],
      explanation: `High-low dressing at its best: the graphic tee keeps the ${styleVibe} spirit playful while the blazer elevates it for ${occasion}.`,
      tip: 'Keep jewelry minimal and let the graphic do the talking.',
    },
  ]

  return combos
    .map((combo) => ({
      outfit_items: combo.ids.filter((id): id is string => Boolean(id)),
      explanation: combo.explanation,
      tip: combo.tip,
    }))
    .filter((outfit) => outfit.outfit_items.length >= 2)
    .slice(0, 3)
    .concat(
      tops[0] && bottoms[0] && outerwear[0]
        ? [
            {
              outfit_items: [outerwear[0].item_id, tops[0].item_id, bottoms[0].item_id],
              explanation: `A balanced three-piece built around your ${tops[0].description.toLowerCase()} and ${bottoms[0].description.toLowerCase()}, tuned for ${occasion}.`,
              tip: shoes[0]
                ? `Finish with the ${shoes[0].description.toLowerCase()} to anchor the palette.`
                : 'Keep accessories minimal to let the layers speak.',
            },
          ]
        : [],
    )
    .slice(0, 3)
}
