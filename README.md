# Sparkle Coloring Book

A joyful, 100% free, ad-free, offline-first tablet coloring book app designed for kids on Android tablets (including Walmart **onn.** tablets with Google Family Link).

No paywalls. No locks. No subscriptions. All **52 coloring pages**, **31 colors** (solid, magic rainbow, and glitter), **20 repeating patterns**, **20 stickers**, and **magical sparkle sound effects** are completely unlocked!

---

## Features

- **52 Cute Coloring Pages** across 6 categories:
  - **Unicorns (10):** Rainbow Unicorn, Sleepy Cloud Unicorn, Flying Pegasus, Cupcake Unicorn, Princess Unicorn, Flower Meadow Unicorn, Smiling Unicorn Face, Magical Mermicorn, Fairy & Rainbow Cloud, Fairytale Rainbow Castle.
  - **Dollhouse Kitties (10):** Cat-Ear Dollhouse, Magic Kitty Girl, Cupcake Baker Kitty, Mermaid Kitty Spa, Sleepy Pillow Kitty, Garden Fairy Kitty, Crafty Box Kitty, DJ Rainbow Kitty, Kitty Tea Party, Kitty Hot Air Balloon.
  - **Ocean Explorers (10):** Octopus Undersea HQ, Polar Bear Captain, Brave Explorer Cat, Penguin Medic Hero, Bunny Mini Submarine, Octopus Professor Reef, Sea Veggie Helpers, Manta-Ray Explorer Sub, Sea Turtle Family, Narwhal & Jellyfish.
  - **Cute Animals (10):** Sunny Farm Chicken, Playful Meadow Kitty, Happy Puppy & Bone, Fluffy Bunny & Carrot, Friendly Baby Dinosaur, Pretty Butterfly Garden, Happy Baby Elephant, Mama Duck & Ducklings, Happy Bamboo Panda, Flower Crown Llama.
  - **Princess & Treats (10):** Sparkle Princess, Ocean Mermaid, Tiara & Magic Wand, Triple Ice Cream Sundae, Birthday Cake & Balloons, Donut & Lollipops, Fairy Mushroom House, Striped Hot Air Balloon, Teddy & Heart Balloons, Happy Tulip Garden.
  - **Free Draw & My Pages (2+):** Blank Drawing Paper, Sparkle Picture Frame, plus every custom drawing you create in **Parent Studio**!
- **All 7 Kid-Friendly Tools:**
  - Paintbrush, Crayon/Pencil, Paint Bucket (solid, rainbow, glitter **and** patterns!), Pattern Roller (grass tufts, pink daisies, starry night, mermaid scales, candy stripes, and more), Translucent Marker, Vector Stickers, and Eraser (outlines always stay crisp!).
- **Stay Inside the Lines Magic Wand:** Toggle the golden-pink wand button to clip freehand strokes to whichever shape her stylus touched first.
- **Magical Sound Effects & Sparkles:** Offline Web Audio celesta chimes, bubbly paint-bucket bloops, sticker pops, twinkling roller dust, camera shutter fanfare, and floating star/confetti bursts!
- **Parent Studio (behind Parent Gate):**
  - **Import / Photo:** Upload any black-and-white coloring page (PNG/JPG/SVG) OR snap a photo of a black Sharpie sketch on white paper — adaptive lighting cleanup + optional line thickening converts it into a crisp, fillable page.
  - **Draw a Page:** Sketch black-ink coloring pages directly with her tablet pen (with circle, star, heart, and rainbow quick stamps).
  - **Manage My Pages:** Review or remove custom pages anytime.
- **Works 100% Offline:** Auto-saves in-progress thumbnails right onto the gallery cards, and tapping the green Camera button saves finished artwork to **My Art** and straight into Android **Photos → SparkleColoringBook**.

---

## Installing the `.apk` on a Walmart onn. Tablet with Google Family Link

1. Download **`SparkleColoringBook-v1.0.apk`** from this repository's **Releases** page on the tablet (in Chrome) or transfer it to the tablet's `Downloads` folder.
2. On your **parent phone**, open the **Google Family Link** app:
   - Select your child → **Controls** → **Device settings** → toggle **Apps from unknown sources** **ON** temporarily.
3. On the **tablet**, open the **Files** app (or Chrome Downloads) and tap **`SparkleColoringBook-v1.0.apk`**.
4. When prompted, allow Chrome/Files to install unknown apps, then tap **Install**.
5. Tap **Open** to enjoy! *(Optional but recommended: go back to Family Link and toggle **Apps from unknown sources** right back **OFF**.)*

If you use **Google Kids Space** or Family Link app approvals, make sure **Sparkle Coloring Book** is allowed in your child's app list.

---

## Development & Building Locally

```bash
npm install
npm run verify:pages   # Validate all 52 SVG coloring pages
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
