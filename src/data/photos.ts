// Sparkclean's own job photos (supplied by Andy, 2026-12-13). Each one has a
// WebP at 720 and 1200 px plus a 1200 px JPEG in public/images/work/.
// Alt text describes what is in the photo only: we don't know which city each
// was taken in, so never caption one as a specific city or customer.
// Stock photos must not be added here.
export const photos = {
  'microwave-cleaning': { alt: 'Sparkclean cleaner washing the front of a built-in microwave', position: '30% 50%' },
  'tub-surround-scrubbing': { alt: 'Sparkclean cleaner scrubbing a tub and shower surround', position: '50% 55%' },
  'oven-glass-before-cleaning': { alt: 'Oven door glass with baked-on grease, ready for a deep clean', position: '50% 50%' },
  'clean-bathtub': { alt: 'Clean white bathtub and shower surround', position: '50% 60%' },
  'bathroom-vent-cleaning': { alt: 'Sparkclean cleaner wiping a bathroom ceiling exhaust vent', position: '50% 30%' },
  'clean-gas-cooktop': { alt: 'Clean glass gas cooktop on a granite counter', position: '40% 45%' },
  'clean-walk-in-shower': { alt: 'Clean walk-in glass shower with white subway tile', position: '50% 62%' },
  'clean-range-hood': { alt: 'Clean stainless steel range hood and filters', position: '50% 35%' },
  'sofa-vacuuming': { alt: 'Sparkclean cleaner vacuuming under sofa cushions', position: '45% 45%' },
  'kitchen-sink-scrubbing': { alt: 'Sparkclean cleaner scrubbing a stainless steel kitchen sink', position: '40% 55%' },
  'tidy-living-room': { alt: 'Tidy living room with a sectional sofa and freshly vacuumed carpet', position: '55% 55%' },
  'oven-door-cleaning': { alt: 'Sparkclean cleaner cleaning the inside of an oven door', position: '60% 60%' },
  'clean-oven-interior': { alt: 'Clean oven interior with racks', position: '50% 45%' },
  'clean-shower-pan': { alt: 'Clean white shower pan behind a glass door', position: '40% 60%' },
  'clean-stainless-sink': { alt: 'Clean stainless steel double sink under a window', position: '40% 55%' },
  'window-steam-cleaning-bathtub': { alt: 'Sparkclean cleaner steam-cleaning a window frame beside a bathtub', position: '55% 40%' },
  'shower-glass-cleaning': { alt: 'Sparkclean cleaner washing the glass of a walk-in shower', position: '50% 45%' },
  'clean-gas-range': { alt: 'Clean white gas range with cast iron grates', position: '50% 50%' },
  'walk-in-shower-scrubbing': { alt: 'Sparkclean cleaner scrubbing the floor of a walk-in shower', position: '50% 60%' },
  'window-track-steam-cleaning': { alt: 'Sparkclean cleaner steam-cleaning a window track', position: '45% 50%' },
  'shower-surround-scrubbing': { alt: 'Sparkclean cleaner scrubbing soap scum off a shower surround', position: '45% 45%' },
  'clean-kitchen': { alt: 'Clean kitchen with white cabinets and dark counters', position: '45% 50%' },
} as const;

export type PhotoKey = keyof typeof photos;

// All photos share the same size and portrait shape.
export const photoWidth = 1200;
export const photoHeight = 1679;
