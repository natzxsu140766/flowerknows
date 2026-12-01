/*
# Create catalog tables for Flower Knows

1. New Tables
- `collections`
  - `id` (text, primary key, e.g. 'mermaid-series')
  - `name` (text)
  - `tagline` (text)
  - `description` (text)
  - `theme` (text) - short thematic descriptor
  - `accent` (text) - hex accent color used by the UI
  - `bg` (text) - hex background tint used by the UI
  - `featured` (boolean)
  - `sort_order` (integer)
- `products`
  - `id` (text, primary key, e.g. 'strawberry-lipstick')
  - `name` (text)
  - `collection_id` (text, references collections.id)
  - `category` (text) - lipstick | lip-gloss | blush | eyeshadow | highlighter | powder | accessories
  - `description` (text)
  - `details` (text)
  - `price` (numeric) - illustrative USD price
  - `price_verified` (boolean) - false means price is illustrative only
  - `badge` (text, nullable) - e.g. 'Bestseller'
  - `popular` (boolean)
  - `sort_order` (integer)

2. Security
- Enable RLS on both tables.
- Public read-only catalog: SELECT policies for anon + authenticated.
- No writes exposed to the app; grants limited to SELECT for anon/authenticated.

3. Notes
- Catalog is intentionally shared/public content, so USING (true) is correct here.
- Prices are seed data and marked illustrative via price_verified = false.
*/

CREATE TABLE IF NOT EXISTS collections (
  id text PRIMARY KEY,
  name text NOT NULL,
  tagline text NOT NULL,
  description text NOT NULL,
  theme text NOT NULL,
  accent text NOT NULL,
  bg text NOT NULL,
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id text PRIMARY KEY,
  name text NOT NULL,
  collection_id text NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  category text NOT NULL,
  description text NOT NULL,
  details text NOT NULL,
  price numeric(10,2) NOT NULL,
  price_verified boolean NOT NULL DEFAULT false,
  badge text,
  popular boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0
);

ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON collections TO anon, authenticated;
GRANT SELECT ON products TO anon, authenticated;

DROP POLICY IF EXISTS "Public read collections" ON collections;
CREATE POLICY "Public read collections"
ON collections FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public read products" ON products;
CREATE POLICY "Public read products"
ON products FOR SELECT
TO anon, authenticated
USING (true);

INSERT INTO collections (id, name, tagline, description, theme, accent, bg, featured, sort_order) VALUES
  ('strawberry-rococo', 'Strawberry Rococo', 'Sweetness in baroque frame', 'Juicy strawberry reds and ornate gold detailing, a confection of rococo romance where every product feels like a frosted pastry from a Versailles patisserie.', 'strawberry', '#E86A8A', '#FDEFF3', true, 1),
  ('swan-ballet', 'Swan Ballet', 'Grace on pointe', 'Powdery whites and blush pinks drawn from feathers and satin pointe shoes, composed for a soft, luminous look that dances between stage light and morning mist.', 'swan', '#C9A9C7', '#FBF5FA', true, 2),
  ('moonlight-mermaid', 'Moonlight Mermaid', 'Luster of the deep', 'Pearlescent blues and silver foils inspired by moonlit waves, with shimmering finishes that catch the light like scales beneath the surface.', 'mermaid', '#6FA8C9', '#EDF5FA', true, 3),
  ('little-angel', 'Little Angel', 'Heavenly softness', 'Cream and pale gold cherubic tones with cloud-soft mattes and gentle pearl sheens, packaging adorned with wings, halos and tiny cherubs.', 'angel', '#E8C98F', '#FFF9F0', true, 4),
  ('unicorn', 'Unicorn', 'Dreamy pastel fantasy', 'Candy pastels and iridescent accents from a dreamland where rainbows meet matte blush tones, playful yet refined.', 'unicorn', '#B9A9E0', '#F5F2FB', false, 5),
  ('butterfly-cloud', 'Butterfly Cloud', 'Wings of color', 'Fluttering butterfly motifs over aky blue and lavender shades, from translucent glosses to embroidered-palette eyeshadows.', 'butterfly', '#8FB8D8', '#F0F6FB', false, 6)
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, collection_id, category, description, details, price, price_verified, badge, popular, sort_order) VALUES
  ('strawberry-lipstick', 'Strawberry Cream Lipstick', 'strawberry-rococo', 'lipstick', 'A satin lipstick in a juicy strawberry red, encased in an ornate golden case crowned with a glazed berry.', 'Satin finish, medium-full coverage with one swipe. Enriched with vitamin E and strawberry extract for a comfortable, cushiony wear.', 22.00, false, 'Bestseller', true, 1),
  ('strawberry-blush', 'Strawberry Parfait Blush', 'strawberry-rococo', 'blush', 'A baked blush in soft berry pink with delicate embossed swirls, like a dessert dusted with powdered sugar.', 'Silky pressed powder with a built-in subtle glow. Buildable from a whisper of pink to a full rosy flush.', 19.00, false, NULL, true, 2),
  ('strawberry-palette', 'Strawberry Shortcake Palette', 'strawberry-rococo', 'eyeshadow', 'Eight dreamy shades of cream, rose and chocolate, pressed into a baroque embossed compact.', 'Mix of matte and pearl finishes. Buttery, low-fallout formula that blends like a dream.', 29.00, false, NULL, false, 3),
  ('strawberry-gloss', 'Strawberry Jelly Gloss', 'strawberry-rococo', 'lip-gloss', 'A non-sticky jelly gloss in translucent berry, with a doe-foot applicator and gold ribbon detailing.', 'High-shine, cushiony formula with a hint of pink. Layer over lipstick or wear alone.', 15.00, false, NULL, false, 4),
  ('swan-lipstick', 'Swan Lake Lipstick', 'swan-ballet', 'lipstick', 'A luminous pink-nude lipstick in a white case sculpted with a swan and ribbon relief.', 'Satin-matte finish with a soft-focus effect. Weightless feel with all-day comfort.', 22.00, false, 'New', true, 5),
  ('swan-highlighter', 'Swan Feather Highlighter', 'swan-ballet', 'highlighter', 'A feather-embossed highlighter in opalescent pearl, pressed into a mirrored swan compact.', 'Ultra-fine pearl pigments melt into skin for a lit-from-within glow without visible shimmer particles.', 24.00, false, NULL, true, 6),
  ('swan-palette', 'Ballet Rehearsal Palette', 'swan-ballet', 'eyeshadow', 'Twelve powdery neutrals from ballet-slipper pink to stage-light bronze, arranged like a rehearsal schedule.', 'Soft matte and satin finishes with seamless blendability for everyday definition.', 32.00, false, NULL, false, 7),
  ('swan-powder', 'Swan Down Loose Powder', 'swan-ballet', 'powder', 'A featherweight translucent setting powder in a white case topped with a porcelain swan', 'Blurs pores and sets makeup with a soft-focus, matte-powdery finish. Comes with a velvet puff.', 21.00, false, NULL, false, 8),
  ('mermaid-lipstick', 'Moonlight Tide Lipstick', 'moonlight-mermaid', 'lipstick', 'A deep ocean-nude lipstick in a silver-blue case textured like moonlit scales.', 'Satin finish with a subtle cool undertone. Hydrating squalane base keeps lips soft for hours.', 22.00, false, NULL, true, 9),
  ('mermaid-highlighter', 'Pearl Diver Highlighter', 'moonlight-mermaid', 'highlighter', 'A pressed highlighter with a shell-relief design in an aquatic pearl shade.', 'Wet-look luster that reads like moonlight on water. Buildable from subtle sheen to full gleam.', 24.00, false, NULL, false, 10),
  ('mermaid-gloss', 'Siren Song Gloss', 'moonlight-mermaid', 'lip-gloss', 'A pearlescent blue-pink gloss with fine, shift shimmer like a mermaid''s tail catching light.', 'Non-tacky formula with a mirror-like finish. Contains jojoba oil for a comfortable, plump look.', 16.00, false, NULL, true, 11),
  ('mermaid-blush', 'Coral Reef Blush', 'moonlight-mermaid', 'blush', 'A cool-toned coral-pink blush embossed with a shell and starfish motif.', 'Soft matte-pearl hybrid finish that layers beautifully over cream or powder bases.', 19.00, false, NULL, false, 12),
  ('mermaid-palette', 'Deep Sea Dream Palette', 'moonlight-mermaid', 'eyeshadow', 'Ten shades of moonlit blue, seafoam, and pearl, pressed with an embossed wave design.', 'Matte, satin and pressed-glitter textures for ocean-inspired looks from day to midnight.', 34.00, false, 'Limited', false, 13),
  ('angel-lipstick', 'Cherub Lipstick', 'little-angel', 'lipstick', 'A creamy warm-nude lipstick in an ivory case with a hand-painted cherub and gold halo clasp.', 'Creamy satin finish with a blurred, blurred-lip effect. Shea butter for cushiony comfort.', 22.00, false, NULL, false, 14),
  ('angel-palette', 'Heavenly Clouds Palette', 'little-angel', 'eyeshadow', 'Nine cloud-soft shades of ivory, gold and pale peach in an embossed sky-themed compact.', 'Featherlight mattes and glowing satins that build a soft, angelic gaze in minutes.', 30.00, false, NULL, true, 15),
  ('angel-highlighter', 'Halo Glow Highlighter', 'little-angel', 'highlighter', 'A golden-pearl highlighter in a compact crowned with a raised halo and wing details.', 'Warm golden glow that melts into skin, no chunky glitter. Perfect on cheekbones and cupid''s bow.', 24.00, false, NULL, false, 16),
  ('angel-powder', 'Cloud Nine Powder', 'little-angel', 'powder', 'A translucent setting powder in a puffy cloud-embossed compact with a golden puff.', 'Sets base makeup with an airbrushed, soft-focus finish that never looks chalky.', 21.00, false, NULL, false, 17),
  ('unicorn-blush', 'Unicorn Candy Blush', 'unicorn', 'blush', 'A pastel lilac-pink blush with an embossed unicorn and rainbow accents.', 'Cool-toned pastel that brightens fair to medium skin tones with a soft, glowy finish.', 19.00, false, NULL, false, 18),
  ('unicorn-gloss', 'Unicorn Potion Gloss', 'unicorn', 'lip-gloss', 'An iridescent gloss that shifts between pink, lavender and gold depending on the angle.', 'Sheer, buildable shine with fine duochrome shimmer. Sweet vanilla scent.', 16.00, false, NULL, true, 19),
  ('butterfly-lipstick', 'Butterfly Kisses Lipstick', 'butterfly-cloud', 'lipstick', 'A soft coral-rose lipstick in a sky-blue case with a delicate butterfly clasp.', 'Satin finish with a balmy, comfortable feel. Perfect everyday coral that flatters everyone.', 22.00, false, NULL, false, 20),
  ('butterfly-palette', 'Wing & Cloud Palette', 'butterfly-cloud', 'eyeshadow', 'Eight airy shades of sky blue, cloud white and dusk lavender in an embossed butterfly compact.', 'Sheer-to-buildable mattes and shimmers for a light-as-air wash of color.', 29.00, false, NULL, false, 21),
  ('butterfly-powder', 'Zephyr Setting Powder', 'butterfly-cloud', 'powder', 'A translucent loose powder in a case adorned with butterflies and soft clouds.', 'Weightless blur with a natural matte-satin finish, suitable for touch-ups on the go.', 21.00, false, NULL, false, 22)
ON CONFLICT (id) DO NOTHING;

CREATE INDEX IF NOT EXISTS idx_products_collection ON products(collection_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
