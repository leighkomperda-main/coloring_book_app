# Sparkle Coloring Book

A joyful, 100% free, ad-free, offline-first tablet coloring book app designed for kids on Android tablets (including Walmart **onn.** tablets with Google Family Link).

No paywalls. No locks. No subscriptions. All **72 coloring pages** (including **20 richly detailed** pages!), **31 colors** (solid, magic rainbow, and glitter), **20 repeating patterns**, **20 stickers**, and **magical sparkle sound effects** are completely unlocked!

---

## What's New in v1.1

- **20 New Richly Detailed Coloring Pages (72 total!):** Look for the purple **`★ Detailed`** badge in every themed category — Unicorn Palace Garden, Starlight Pegasus Sky, Unicorn Royal Carriage, Unicorn Fairy Treehouse, Grand 4-Room Dollhouse, Kitty Bakery Shop, Mermaid Kitty Coral Salon, Kitty Flower Greenhouse, Sunken Pirate Ship & Reef, Undersea HQ Command Deck, Deep Sea Coral Kingdom, Arctic Iceberg Rescue, Woodland Critters Picnic, Mandala Butterfly Meadow, Cozy Barn & Farmyard, Jungle Treehouse Adventure, Princess Ballroom Palace, Mermaid Queen Shell Palace, Sweet Candy Castle, and Fairy Teapot Cottage!
- **Board Book / Color Photo Converter:** Take a photo of *any* colorful board book, storybook illustration, or real-world scene — multi-channel color edge detection + dark-ink preservation turns it into clean, fillable coloring lines without black blobs.
- **Rotate, Crop, Pan, Zoom & Fill Screen:** Automatically respects Android camera EXIF orientation, plus **Rotate L/R**, **Fill Screen / Fit All**, drag-to-pan framing, **Zoom (100–300%)**, and **Peek Photo**.
- **Magic Idea Maker (100% Offline):** Type any idea (e.g. *"a princess and a unicorn at a rainbow castle with butterflies"*) or mix-and-match Hero, Setting, and Extra chips and tap **Draw It!** or **Remix** to generate custom coloring pages without drawing from scratch.
- **Smoother Persistence & Tablet Back Handling:** Auto-saves 1.2s after every stroke, resets the gold `★` badge cleanly when cleared with Trash, and routes Android's Back gesture cleanly from Studio back to the Gallery.

---

## Installing / Updating on a Walmart onn. Tablet with Google Family Link

1. Download **`SparkleColoringBook-v1.1.apk`** from this repository's **Releases** page onto the tablet (or transfer it via Quick Share / USB / Drive).
2. On your **parent phone**, open the **Google Family Link** app → select your child → **Controls** → **Device settings** → temporarily toggle **Apps from unknown sources** **ON**.
3. On the **tablet**, open **Files** (or Chrome **Downloads**) and tap **`SparkleColoringBook-v1.1.apk`** → **Install**.
   - *Tip when updating from v1.0:* If Android shows *"App not installed"* due to a signing key change, save favorite artwork with the green Camera button first (it stays safe in Android **Photos → SparkleColoringBook**), uninstall v1.0, and install v1.1.
4. Toggle **Apps from unknown sources** right back **OFF** in Family Link (and keep **Sparkle Coloring Book** checked in Kids Space / Family Link approved apps).

---

## Development & Building Locally

```bash
npm install
npm run verify:pages   # Validate all 72 built-in SVG pages + 10 Magic Idea Maker prompts
npm run dev            # Start local dev server
npm run build          # Production web bundle (dist/)
npx cap sync android   # Sync web build into android/
npm run apk:debug      # Build debug APK
```

### Optional Release Signing

Set these environment variables before running `npm run apk:release`:

```bash
export KEYSTORE_PATH=/path/to/your.keystore
export KEYSTORE_PASSWORD=your-store-password
export KEY_ALIAS=your-key-alias
export KEY_PASSWORD=your-key-password
npm run apk:release
```
