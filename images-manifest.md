# Image Manifest — 25-page Towing & Roadside Website

Page image placements: **285** (including service-related thumbnails and blog support images) · Global brand assets: **4** · Total listed assets: **289**

Every page has a desktop hero, separate mobile hero crop, and one unique Open Graph image. Supporting images are grouped under each page. “AI-OK” means generic imagery only; it must never be represented as the company’s own truck, people, customer, or completed job. City-specific landmark/road photographs and actual people/customer evidence are real-photo-only.

## Global image rules
- No readable text, logos, license plates, invented brand marks, or watermarks inside source imagery. Add the approved logo and text later.
- Grade images consistently with cool navy shadows and warm amber highlights. Keep real local landmarks accurate.
- Hero desktop: 1920×1080 source; export 1280×720 and 768×432 WebP variants, largest under 180 KB. Separate mobile crop: 768×960.
- Supporting photography: 1200×800 WebP under 100 KB. Card/thumbnail photography: 800×600 WebP under 60 KB. Blog cards: 600×400 under 40 KB where used. OG: unique 1200×630 JPG under 300 KB.
- Hero is eager-loaded/preloaded with `fetchpriority="high"`; all non-hero images are lazy-loaded and async-decoded with explicit dimensions, `srcset`, and `sizes`.
- Add hero `ImageObject` schema and include the final images in `sitemap-images.xml`.

## Home — `/`

### `tow-truck-night-highway-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Flatbed tow truck with amber beacons on a rain-wet highway near [CITY] at night
- **Caption / note:** Use an actual company truck photo when available; otherwise keep the scene clearly generic.
- **Source:** AI-OK for generic scene; company truck photo preferred
- **Prompt:** Flatbed tow truck with amber beacons glowing on a rain-wet highway at night, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-night-highway-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Flatbed tow truck with amber beacons on a rain-wet highway near [CITY] at night
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK for generic scene; company truck photo preferred
- **Prompt:** Flatbed tow truck with amber beacons glowing on a rain-wet highway at night, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-home-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Home page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Home page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `driver-working-roadside-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Roadside technician in reflective safety gear checking a disabled sedan on a wet shoulder at dusk
- **Caption / note:** Technician checking a disabled sedan at roadside.
- **Source:** Generic stock/AI scene; never identify as company staff
- **Prompt:** Generic roadside technician working beside a disabled sedan, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-tire-change-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Roadside technician changing a flat tire beside a safely positioned vehicle on a highway shoulder
- **Caption / note:** A roadside tire change with the work area protected by warning lights.
- **Source:** Generic stock/AI scene
- **Prompt:** Roadside tire change, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `jump-start-car-battery-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Technician connecting jumper cables to a car battery with amber lights glowing in the background
- **Caption / note:** Battery assistance at a safe roadside stopping point.
- **Source:** Generic stock/AI scene
- **Prompt:** Jump start, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `car-lockout-roadside-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Roadside specialist using a non-destructive entry tool beside a locked car at night
- **Caption / note:** A lockout specialist working carefully at the vehicle door.
- **Source:** Generic stock/AI scene
- **Prompt:** Vehicle lockout assistance, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `commercial-tow-truck-lineup-yard.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** A lineup of modern tow and roadside service vehicles parked in a clean commercial yard at dusk
- **Caption / note:** Use real fleet photography if showing the company vehicles.
- **Source:** Real company fleet photo preferred; generic scene must not imply ownership
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Tow truck and commercial vehicle lineup in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-radar-map-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Stylized service-area map with restrained radar rings and orange location pins on a navy background
- **Caption / note:** Use the finished map only after service boundaries are confirmed.
- **Source:** AI-OK graphic; verify every location before adding labels
- **Prompt:** Service-area map graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `winch-recovery-rain-roadside-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Recovery truck winching a vehicle from a muddy roadside pull-off in light rain
- **Caption / note:** Keep the cable path and vehicle attachment technically plausible.
- **Source:** Generic stock/AI scene
- **Prompt:** Winch recovery, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-car-loading-blue-hour-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Passenger car secured on a flatbed tow truck under amber work lights at blue hour
- **Caption / note:** A secured vehicle ready for transport on a flatbed.
- **Source:** Generic stock/AI scene
- **Prompt:** Flatbed loading, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Related-service thumbnail slots (600x400; under 40 KB)

#### `emergency-towing-night-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Emergency towing thumbnail; generic scene only, not a company job.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A tow truck arriving beside a disabled car at night on a controlled roadside, tow truck with realistic wheels and amber beacons, dusk or blue-hour roadside, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `flatbed-towing-car-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption / note:** Flatbed towing thumbnail; generic loading scene, no identifiable customer vehicle.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A passenger car being loaded onto a level flatbed tow truck at blue hour, realistic ramp and winch setup, controlled roadside pickup, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `roadside-assistance-technician-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside technician standing beside a disabled vehicle at dusk in a protected roadside work area
- **Caption / note:** Roadside assistance thumbnail; generic technician, never label as company staff.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A generic roadside technician in visible reflective safety gear standing beside a disabled passenger car in a protected roadside work area at dusk, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `accident-recovery-winch-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Recovery truck winching a vehicle from a roadside position with a controlled and visible cable path
- **Caption / note:** Accident recovery thumbnail; show a plausible cable path and controlled scene.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A recovery truck winching a passenger vehicle from a muddy roadside pull-off in light rain, visible plausible cable path and stable recovery setup, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## About Us — `/about/`### `towing-company-crew-trucks-dusk-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Towing crew in visible safety gear standing beside service trucks in a yard at dusk
- **Caption / note:** Use a current, authorized photograph of the actual team; do not substitute generated people.
- **Source:** Real company photo only
- **Prompt:** Company driver crew standing beside tow trucks at dusk, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-company-crew-trucks-dusk-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Towing crew in visible safety gear standing beside service trucks in a yard at dusk
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** Real company photo only
- **Prompt:** Company driver crew standing beside tow trucks at dusk, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-about-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the About Us page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the About Us page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-company-yard-evening-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual towing company service yard with trucks parked in organized bays during evening light
- **Caption / note:** Photograph the actual yard and vehicles.
- **Source:** Real company photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Company yard in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-winch-equipment-closeup.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of a real tow truck winch, hook, and recovery equipment arranged for inspection
- **Caption / note:** Show actual equipment used by the company.
- **Source:** Real company photo preferred
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Recovery equipment close-up in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-company-owner-portrait.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Portrait of the actual company owner in workwear against a clean workshop background
- **Caption / note:** Use an approved portrait of the named owner.
- **Source:** Real company photo only; obtain permission
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Owner portrait in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `license-insurance-document-placeholder.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Minimal document-style graphic with blank verification fields and no invented license or policy numbers
- **Caption / note:** Replace blank fields with verified documents or remove the graphic.
- **Source:** AI-OK graphic; fill only with verified details
- **Prompt:** License and insurance document graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Related-service thumbnail slots (600x400; under 40 KB)

#### `emergency-towing-night-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Emergency towing thumbnail; generic scene only, not a company job.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A tow truck arriving beside a disabled car at night on a controlled roadside, tow truck with realistic wheels and amber beacons, dusk or blue-hour roadside, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `flatbed-towing-car-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption / note:** Flatbed towing thumbnail; generic loading scene, no identifiable customer vehicle.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A passenger car being loaded onto a level flatbed tow truck at blue hour, realistic ramp and winch setup, controlled roadside pickup, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `roadside-assistance-technician-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside technician standing beside a disabled vehicle at dusk in a protected roadside work area
- **Caption / note:** Roadside assistance thumbnail; generic technician, never label as company staff.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A generic roadside technician in visible reflective safety gear standing beside a disabled passenger car in a protected roadside work area at dusk, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `fleet-commercial-towing-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Commercial tow and roadside vehicles parked in a commercial depot yard at dusk under amber lights
- **Caption / note:** Fleet and commercial thumbnail; use real company fleet photos if depicting owned vehicles.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** Generic commercial tow and roadside service vehicles parked in a clean depot yard at dusk, no branding or readable company identifiers, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Services Hub — `/services/`### `towing-services-hub-truck-silhouette-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Tow truck silhouette with warm amber rim lighting inside a dark commercial service scene
- **Caption / note:** A composite visual for the service overview, not a photograph of the company fleet.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck silhouette with orange rim light across a dark service-bay scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-services-hub-truck-silhouette-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Tow truck silhouette with warm amber rim lighting inside a dark commercial service scene
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck silhouette with orange rim light across a dark service-bay scene, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-services-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Services Hub page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Services Hub page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-towing-night-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark highway shoulder with amber beacons
- **Caption / note:** Emergency towing service card.
- **Source:** AI-OK generic scene
- **Prompt:** Emergency towing scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-towing-car-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Modern flatbed tow truck carrying a secured passenger car along a quiet road at blue hour
- **Caption / note:** Flatbed towing service card.
- **Source:** AI-OK generic scene
- **Prompt:** Flatbed towing scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `heavy-duty-towing-wrecker-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Heavy recovery wrecker positioned beside a commercial truck at a controlled roadside scene
- **Caption / note:** Heavy-duty recovery service card.
- **Source:** AI-OK generic scene
- **Prompt:** Heavy-duty towing scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `long-distance-towing-highway-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Tow truck transporting a secured vehicle along an open interstate at golden hour
- **Caption / note:** Long-distance vehicle transport service card.
- **Source:** AI-OK generic scene
- **Prompt:** Long-distance towing scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `motorcycle-towing-flatbed-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Motorcycle secured upright on a flatbed with wheel chocks and correctly placed tie-down straps
- **Caption / note:** Motorcycle transport service card.
- **Source:** AI-OK generic scene
- **Prompt:** Motorcycle towing scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `accident-recovery-winch-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Recovery wrecker winching a vehicle from a roadside ditch with a protected work zone
- **Caption / note:** Accident recovery and winching service card.
- **Source:** AI-OK generic scene
- **Prompt:** Accident recovery scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-assistance-technician-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Technician in reflective gear assisting a stranded driver beside a car at dusk
- **Caption / note:** Roadside assistance service card.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside assistance scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `fleet-commercial-towing-card.webp`
- **Size:** 800x600; WebP; under 60 KB
- **Alt:** Commercial service vans parked at a depot beside a heavy recovery truck at dusk
- **Caption / note:** Fleet and commercial account service card.
- **Source:** AI-OK generic scene; do not imply company fleet
- **Prompt:** Fleet towing scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Related-service thumbnail slots (600x400; under 40 KB)

#### `emergency-towing-night-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Emergency towing thumbnail; generic scene only, not a company job.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A tow truck arriving beside a disabled car at night on a controlled roadside, tow truck with realistic wheels and amber beacons, dusk or blue-hour roadside, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `flatbed-towing-car-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption / note:** Flatbed towing thumbnail; generic loading scene, no identifiable customer vehicle.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A passenger car being loaded onto a level flatbed tow truck at blue hour, realistic ramp and winch setup, controlled roadside pickup, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `roadside-assistance-technician-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside technician standing beside a disabled vehicle at dusk in a protected roadside work area
- **Caption / note:** Roadside assistance thumbnail; generic technician, never label as company staff.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A generic roadside technician in visible reflective safety gear standing beside a disabled passenger car in a protected roadside work area at dusk, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `heavy-duty-towing-wrecker-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Heavy recovery wrecker positioned beside a commercial truck on a broad roadside shoulder at sunrise
- **Caption / note:** Heavy-duty towing thumbnail; equipment capacity must be confirmed before launch.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A heavy recovery wrecker positioned beside a stationary commercial truck on a broad roadside shoulder at sunrise, realistic heavy-duty towing equipment and scale, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Emergency Towing — `/emergency-towing/`### `emergency-tow-truck-arrival-night-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Tow truck arriving beside a stranded vehicle at night with amber warning beacons illuminating the shoulder
- **Caption / note:** Keep vehicle and crew details generic unless supplied by the company.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck arriving at roadside breakdown at night with amber beacons on, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-tow-truck-arrival-night-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Tow truck arriving beside a stranded vehicle at night with amber warning beacons illuminating the shoulder
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck arriving at roadside breakdown at night with amber beacons on, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-emergency-towing-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Emergency Towing page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Emergency Towing page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-tow-hookup-night-city.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Tow operator preparing a vehicle for towing using a correctly positioned wheel-lift at night
- **Caption / note:** Show plausible wheel-lift geometry and safe working distance.
- **Source:** AI-OK generic scene
- **Prompt:** Vehicle hookup, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `dispatch-operator-console-night.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Dispatcher viewing a service map and incoming call details at a dimly lit dispatch desk
- **Caption / note:** Screens must contain abstract UI only, not fake customer data.
- **Source:** AI-OK generic scene; no readable screen text
- **Prompt:** Dispatch workstation, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-roadside-safety-cones.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Reflective safety cones and amber work lights creating a protected roadside work area at night
- **Caption / note:** Safety equipment should be visible without showing unsafe positioning.
- **Source:** AI-OK generic scene
- **Prompt:** Protected roadside scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-towing-eta-status-graphic.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Minimal navy dispatch status panel with a route line, vehicle icon, and blank ETA field
- **Caption / note:** Populate any ETA only after dispatch confirms the estimate.
- **Source:** AI-OK graphic; no invented response statistic
- **Prompt:** ETA status graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Related-service thumbnail slots (600x400; under 40 KB)

#### `accident-recovery-winch-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Recovery truck winching a vehicle from a roadside position with a controlled and visible cable path
- **Caption / note:** Accident recovery thumbnail; show a plausible cable path and controlled scene.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A recovery truck winching a passenger vehicle from a muddy roadside pull-off in light rain, visible plausible cable path and stable recovery setup, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `flatbed-towing-car-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption / note:** Flatbed towing thumbnail; generic loading scene, no identifiable customer vehicle.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A passenger car being loaded onto a level flatbed tow truck at blue hour, realistic ramp and winch setup, controlled roadside pickup, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `roadside-assistance-technician-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside technician standing beside a disabled vehicle at dusk in a protected roadside work area
- **Caption / note:** Roadside assistance thumbnail; generic technician, never label as company staff.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A generic roadside technician in visible reflective safety gear standing beside a disabled passenger car in a protected roadside work area at dusk, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `heavy-duty-towing-wrecker-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Heavy recovery wrecker positioned beside a commercial truck on a broad roadside shoulder at sunrise
- **Caption / note:** Heavy-duty towing thumbnail; equipment capacity must be confirmed before launch.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A heavy recovery wrecker positioned beside a stationary commercial truck on a broad roadside shoulder at sunrise, realistic heavy-duty towing equipment and scale, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Flatbed Towing — `/flatbed-towing/`### `flatbed-tow-truck-loading-car-blue-hour-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Passenger car being winched onto a flatbed tow truck at blue hour under warm amber work lights
- **Caption / note:** Show correct flatbed angle, winch line, and loading procedure.
- **Source:** AI-OK generic scene
- **Prompt:** Passenger car sliding onto a flatbed tow truck at blue hour, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-tow-truck-loading-car-blue-hour-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Passenger car being winched onto a flatbed tow truck at blue hour under warm amber work lights
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Passenger car sliding onto a flatbed tow truck at blue hour, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-flatbed-towing-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Flatbed Towing page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Flatbed Towing page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-winch-straps-closeup.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of flatbed winch cable and rated wheel straps positioned for secure vehicle transport
- **Caption / note:** Do not show straps attached to fragile suspension or body parts.
- **Source:** AI-OK generic scene
- **Prompt:** Winch and straps detail, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `awd-luxury-car-flatbed-secured.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Modern all-wheel-drive sedan secured on a flatbed with wheel straps at a quiet loading area
- **Caption / note:** A generic vehicle; do not imply a customer job.
- **Source:** AI-OK generic scene
- **Prompt:** Luxury and AWD car transport, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-deck-hydraulics-detail.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Detailed view of a flatbed deck, hydraulic bed tilt, and anti-slip surface under workshop lighting
- **Caption / note:** Highlight realistic deck and hydraulic components.
- **Source:** AI-OK generic scene
- **Prompt:** Flatbed deck detail, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-loading-ramp-side-view.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Side view of a flatbed ramp lowered onto level pavement with the tow vehicle secured for loading
- **Caption / note:** Show a safe, level loading position.
- **Source:** AI-OK generic scene
- **Prompt:** Flatbed loading ramp, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Related-service thumbnail slots (600x400; under 40 KB)

#### `emergency-towing-night-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Emergency towing thumbnail; generic scene only, not a company job.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A tow truck arriving beside a disabled car at night on a controlled roadside, tow truck with realistic wheels and amber beacons, dusk or blue-hour roadside, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `long-distance-towing-highway-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck transporting a vehicle along an open highway in evening light with a clear travel lane
- **Caption / note:** Long-distance towing thumbnail; generic highway scene, do not label a route as local.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A tow truck transporting a secured passenger vehicle along an open highway in evening light, realistic carrier and safe road spacing, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `motorcycle-towing-flatbed-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Motorcycle secured on a flatbed tow truck with visible wheel chocks and transport straps
- **Caption / note:** Motorcycle towing thumbnail; show plausible wheel-chock and strap positioning.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A motorcycle secured on a flatbed tow truck with a front wheel chock and correctly positioned transport straps at dusk, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `accident-recovery-winch-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Recovery truck winching a vehicle from a roadside position with a controlled and visible cable path
- **Caption / note:** Accident recovery thumbnail; show a plausible cable path and controlled scene.
- **Source:** AI-OK generic service scene; use actual company photos instead when a real job photo is available.
- **Prompt:** A recovery truck winching a passenger vehicle from a muddy roadside pull-off in light rain, visible plausible cable path and stable recovery setup, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Heavy-Duty Towing — `/heavy-duty-towing/`### `heavy-duty-wrecker-semi-recovery-sunrise-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Heavy-duty recovery wrecker positioned to assist a semi-truck cab at sunrise on a broad roadside shoulder
- **Caption / note:** Use a vehicle class and recovery setup the company actually supports.
- **Source:** AI-OK generic scene
- **Prompt:** Heavy wrecker recovering a semi-truck cab at sunrise, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `heavy-duty-wrecker-semi-recovery-sunrise-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Heavy-duty recovery wrecker positioned to assist a semi-truck cab at sunrise on a broad roadside shoulder
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Heavy wrecker recovering a semi-truck cab at sunrise, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-heavy-duty-towing-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Heavy-Duty Towing page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Heavy-Duty Towing page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `box-truck-roadside-recovery.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Heavy recovery truck assisting a disabled box truck in a controlled commercial roadside area
- **Caption / note:** Box truck scene with plausible scale and equipment.
- **Source:** AI-OK generic scene
- **Prompt:** Box truck recovery, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `bus-towing-commercial-roadside.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Commercial recovery truck positioned beside a stationary passenger bus at a depot entrance
- **Caption / note:** Do not imply passenger transport or an actual customer recovery.
- **Source:** AI-OK generic scene
- **Prompt:** Bus towing, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `heavy-wrecker-equipment-closeup.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of heavy wrecker boom, recovery cables, and stabilizing equipment in a service yard
- **Caption / note:** Keep boom, cable, and stabilizer geometry realistic.
- **Source:** AI-OK generic scene
- **Prompt:** Heavy-duty equipment, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `semi-truck-wheel-lift-recovery.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Heavy-duty tow truck connected to a disabled tractor unit using an appropriate recovery attachment
- **Caption / note:** Show a credible connection point and truck proportions.
- **Source:** AI-OK generic scene
- **Prompt:** Semi-truck recovery detail, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Long-Distance Towing — `/long-distance-towing/`

### `long-distance-tow-truck-open-highway-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Tow truck transporting a secured car on an open interstate beneath a warm golden-hour sky
- **Caption / note:** Use this as a generic transport scene; confirm routes and coverage separately.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck carrying a vehicle along an open highway at golden hour, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `long-distance-tow-truck-open-highway-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Tow truck transporting a secured car on an open interstate beneath a warm golden-hour sky
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck carrying a vehicle along an open highway at golden hour, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-long-distance-towing-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Long-Distance Towing page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Long-Distance Towing page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `long-distance-route-map-graphic.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Clean route map illustration with an origin pin, destination pin, and simple interstate line on navy
- **Caption / note:** Do not show fabricated route distances or guaranteed delivery times.
- **Source:** AI-OK graphic; routes must be confirmed
- **Prompt:** Route map graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `vehicle-strapped-flatbed-transport.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Passenger vehicle secured with wheel straps on a flatbed before a long-distance trip
- **Caption / note:** Show all wheel restraints and a properly secured vehicle.
- **Source:** AI-OK generic scene
- **Prompt:** Vehicle secured for transport, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `long-distance-rest-stop-handoff.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Tow operator and vehicle owner discussing a vehicle handoff at a clean highway rest area
- **Caption / note:** Use neutral people and avoid implied testimonials.
- **Source:** AI-OK generic scene; not company staff
- **Prompt:** Rest-stop handoff, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `interstate-tow-truck-golden-hour.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Tow truck traveling along an open interstate with a secured vehicle in warm evening light
- **Caption / note:** Do not imply a specific route or distance.
- **Source:** AI-OK generic scene
- **Prompt:** Interstate transport scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Motorcycle Towing — `/motorcycle-towing/`

### `motorcycle-flatbed-towing-secure-blue-hour-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Motorcycle secured upright on a flatbed tow truck using wheel chocks and correctly placed tie-down straps
- **Caption / note:** Motorcycle must be upright, supported, and secured at appropriate points.
- **Source:** AI-OK generic scene
- **Prompt:** Motorcycle secured on flatbed with wheel chocks and tie-down straps, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `motorcycle-flatbed-towing-secure-blue-hour-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Motorcycle secured upright on a flatbed tow truck using wheel chocks and correctly placed tie-down straps
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Motorcycle secured on flatbed with wheel chocks and tie-down straps, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-motorcycle-towing-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Motorcycle Towing page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Motorcycle Towing page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `motorcycle-wheel-chock-strap-detail.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of motorcycle front wheel seated in a wheel chock with soft loops and tie-downs secured
- **Caption / note:** Show correct contact points and strap tension.
- **Source:** AI-OK generic scene
- **Prompt:** Wheel chock and strap detail, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `motorcycle-flatbed-loading-ramp.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Motorcycle loading ramp aligned with a flatbed deck on level pavement at dusk
- **Caption / note:** Keep ramp angle and deck alignment mechanically plausible.
- **Source:** AI-OK generic scene
- **Prompt:** Motorcycle loading ramp, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `motorcycle-roadside-rider-safety.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Motorcycle rider wearing a high-visibility jacket and helmet beside a safely parked bike at dusk
- **Caption / note:** Rider should have appropriate protective gear.
- **Source:** AI-OK generic scene
- **Prompt:** Rider safety scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `motorcycle-secured-flatbed-side-view.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Side view of a motorcycle secured upright on a tow flatbed with visible wheel chock and straps
- **Caption / note:** No readable motorcycle brand marks or license plates.
- **Source:** AI-OK generic scene
- **Prompt:** Secured motorcycle transport, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Accident Recovery & Winching — `/accident-recovery-winching/`

### `accident-recovery-wrecker-winching-ditch-rain-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Recovery wrecker winching a vehicle from a shallow roadside ditch in rain with amber work lights visible
- **Caption / note:** A generic recovery illustration; never describe it as a completed company job.
- **Source:** AI-OK generic scene
- **Prompt:** Recovery wrecker winching a vehicle from a ditch in rainy conditions, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `accident-recovery-wrecker-winching-ditch-rain-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Recovery wrecker winching a vehicle from a shallow roadside ditch in rain with amber work lights visible
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Recovery wrecker winching a vehicle from a ditch in rainy conditions, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-accident-recovery-winching-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Accident Recovery & Winching page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Accident Recovery & Winching page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `winch-cable-hook-recovery-closeup.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of a recovery winch cable and rated hook connected to an approved recovery point
- **Caption / note:** Show realistic cable tension and an appropriate recovery attachment.
- **Source:** AI-OK generic scene
- **Prompt:** Winch cable close-up, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `accident-recovery-traffic-cones-night.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Reflective traffic cones and amber warning lights marking a protected roadside recovery work zone
- **Caption / note:** Do not show responders standing in live traffic.
- **Source:** AI-OK generic scene
- **Prompt:** Traffic control scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `off-road-vehicle-recovery-mud.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Recovery vehicle assisting a stuck four-wheel-drive vehicle on a muddy access track
- **Caption / note:** Use realistic terrain, recovery points, and cable geometry.
- **Source:** AI-OK generic scene
- **Prompt:** Off-road recovery, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `ditch-recovery-tow-truck-side-view.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Tow truck and recovery vehicle aligned beside a shallow ditch during a controlled winching operation
- **Caption / note:** Avoid dramatic crashes, visible injuries, or unsafe bystander positions.
- **Source:** AI-OK generic scene
- **Prompt:** Ditch recovery detail, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Roadside Assistance Hub — `/roadside-assistance/`

### `roadside-assistance-technician-stranded-car-dusk-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Roadside technician in reflective gear standing beside a stranded car with hazard lights glowing at dusk
- **Caption / note:** Generic roadside technician; do not call this person a company employee.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside technician beside a stranded car with hazard lights at dusk, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-assistance-technician-stranded-car-dusk-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Roadside technician in reflective gear standing beside a stranded car with hazard lights glowing at dusk
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside technician beside a stranded car with hazard lights at dusk, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-roadside-assistance-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Roadside Assistance Hub page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Roadside Assistance Hub page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-jump-start-card.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Technician connecting a portable jump starter to a car battery in a safe roadside location
- **Caption / note:** Jump start service thumbnail.
- **Source:** AI-OK generic scene
- **Prompt:** Jump start service, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-flat-tire-card.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Roadside technician fitting a spare wheel beside a car on a protected shoulder
- **Caption / note:** Flat tire service thumbnail.
- **Source:** AI-OK generic scene
- **Prompt:** Flat tire service, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-lockout-card.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Lockout specialist using a professional vehicle-entry tool beside a parked car at night
- **Caption / note:** Lockout service thumbnail.
- **Source:** AI-OK generic scene
- **Prompt:** Lockout service, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-fuel-delivery-card.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Roadside fuel assistance scene with an approved fuel container beside a stationary car
- **Caption / note:** Fuel delivery service thumbnail; observe safe handling.
- **Source:** AI-OK generic scene
- **Prompt:** Fuel delivery service, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Jump Start & Battery Service — `/jump-start-battery-service/`

### `jump-start-car-battery-cables-beacon-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Jumper cables connected to a vehicle battery under an open hood with amber roadside lights behind the car
- **Caption / note:** Show correct polarity placement and safe cable routing.
- **Source:** AI-OK generic scene
- **Prompt:** Jumper cables connected under a car hood with beacon glow in the background, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `jump-start-car-battery-cables-beacon-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Jumper cables connected to a vehicle battery under an open hood with amber roadside lights behind the car
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Jumper cables connected under a car hood with beacon glow in the background, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-jump-start-battery-service-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Jump Start & Battery Service page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Jump Start & Battery Service page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `mobile-battery-tester-roadside.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Technician checking a vehicle battery with a handheld digital battery tester beside the open hood
- **Caption / note:** No readable fake test results on the display.
- **Source:** AI-OK generic scene
- **Prompt:** Battery tester, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `portable-jump-pack-roadside.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Heavy-duty portable jump starter connected to a vehicle battery at a roadside service stop
- **Caption / note:** Use realistic clamp placement and cable routing.
- **Source:** AI-OK generic scene
- **Prompt:** Portable jump pack, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `mobile-car-battery-replacement.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Technician lifting a replacement car battery into a vehicle battery tray using safe handling posture
- **Caption / note:** Keep hands, battery terminals, and body proportions realistic.
- **Source:** AI-OK generic scene
- **Prompt:** Battery replacement, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `technician-checking-car-battery-night.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Roadside technician wearing gloves inspecting battery terminals under a hood at night
- **Caption / note:** Safety gloves and practical work lighting should be visible.
- **Source:** AI-OK generic scene
- **Prompt:** Battery inspection, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Flat Tire Change — `/flat-tire-change/`

### `flat-tire-roadside-technician-changing-wheel-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Roadside technician in reflective gear changing a vehicle tire on a protected shoulder under amber work lights
- **Caption / note:** Show a safe work area, stable jack placement, and correct wheel handling.
- **Source:** AI-OK generic scene
- **Prompt:** Technician changing a tire on a roadside shoulder at night, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flat-tire-roadside-technician-changing-wheel-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Roadside technician in reflective gear changing a vehicle tire on a protected shoulder under amber work lights
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Technician changing a tire on a roadside shoulder at night, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-flat-tire-change-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Flat Tire Change page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Flat Tire Change page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-jack-lug-wrench-detail.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of a vehicle jack and lug wrench positioned on stable level ground during a tire change
- **Caption / note:** Do not place the jack on an unsuitable vehicle lift point.
- **Source:** AI-OK generic scene
- **Prompt:** Jack and lug wrench detail, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-spare-tire-ready.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Correctly inflated spare tire and wheel beside a parked vehicle during a roadside tire change
- **Caption / note:** Keep wheel size and tire geometry realistic.
- **Source:** AI-OK generic scene
- **Prompt:** Spare tire, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `technician-tire-pressure-check.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Technician checking spare tire pressure with a handheld gauge under work lights
- **Caption / note:** Avoid readable invented gauge values.
- **Source:** AI-OK generic scene
- **Prompt:** Tire pressure check, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flat-tire-safety-cones-roadside.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Reflective cones and hazard lights marking a safe work zone behind a stationary car
- **Caption / note:** Keep cones behind the vehicle and away from the technician.
- **Source:** AI-OK generic scene
- **Prompt:** Tire change safety zone, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Lockout Service — `/lockout-service/`

### `car-lockout-specialist-entry-tool-night-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Lockout specialist using a vehicle entry tool beside a parked car at night under warm amber roadside lighting
- **Caption / note:** Depict professional non-destructive entry without showing break-in activity.
- **Source:** AI-OK generic scene
- **Prompt:** Lockout specialist using a professional entry tool at a car door at night, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `car-lockout-specialist-entry-tool-night-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Lockout specialist using a vehicle entry tool beside a parked car at night under warm amber roadside lighting
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Lockout specialist using a professional entry tool at a car door at night, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-lockout-service-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Lockout Service page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Lockout Service page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `car-keys-locked-inside-seat.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Vehicle keys visible on a seat through a closed car window in a dim roadside parking area
- **Caption / note:** Keep all vehicle and background branding generic.
- **Source:** AI-OK generic scene
- **Prompt:** Keys locked inside vehicle, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `vehicle-door-frame-lockout-tool.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of a padded vehicle entry tool positioned carefully along a car door frame
- **Caption / note:** Show protective padding and avoid exaggerated door deformation.
- **Source:** AI-OK generic scene
- **Prompt:** Door frame and entry tool, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `lockout-specialist-speaking-driver.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Roadside specialist explaining a vehicle lockout solution to a driver beside a parked car
- **Caption / note:** Do not imply the person is an actual customer.
- **Source:** AI-OK generic scene; not a testimonial
- **Prompt:** Driver assistance scene, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `lockout-tool-kit-detail.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Professional vehicle lockout tools arranged neatly on a dark work surface
- **Caption / note:** No brand names or readable tool labels.
- **Source:** AI-OK product-style generic scene
- **Prompt:** Lockout tool kit, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Fuel Delivery — `/fuel-delivery/`

### `emergency-fuel-delivery-roadside-dusk-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Roadside fuel assistance beside a safely parked vehicle at dusk with amber hazard lights visible
- **Caption / note:** Show safe, controlled fuel handling and suitable containers.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside fuel assistance beside a stationary vehicle at dusk, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-fuel-delivery-roadside-dusk-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Roadside fuel assistance beside a safely parked vehicle at dusk with amber hazard lights visible
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside fuel assistance beside a stationary vehicle at dusk, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-fuel-delivery-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Fuel Delivery page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Fuel Delivery page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `car-fuel-gauge-near-empty.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Close-up of a vehicle fuel gauge showing a low level with no readable vehicle branding
- **Caption / note:** Use a generic dashboard without invented display text.
- **Source:** AI-OK generic detail
- **Prompt:** Fuel gauge, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `approved-portable-fuel-container.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Approved portable fuel container standing upright on stable ground beside a roadside vehicle
- **Caption / note:** Use a compliant-looking container and safe placement.
- **Source:** AI-OK generic scene
- **Prompt:** Approved fuel container, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-fuel-assistance-vehicle.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Generic roadside assistance vehicle parked behind a stationary car at blue hour
- **Caption / note:** No fake company logo or readable lettering.
- **Source:** AI-OK generic scene; do not imply company fleet
- **Prompt:** Fuel service vehicle, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `technician-roadside-fuel-assistance.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Technician in reflective safety gear assisting beside a vehicle with a sealed fuel container
- **Caption / note:** Show safe handling and no open flames or smoking.
- **Source:** AI-OK generic scene
- **Prompt:** Fuel assistance technician, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Fleet & Commercial Accounts — `/fleet-commercial-towing/`

### `fleet-commercial-vans-tow-truck-depot-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Commercial vans lined up in a depot beside a tow truck under cool evening light and amber beacons
- **Caption / note:** Use an actual client or company fleet only with permission.
- **Source:** AI-OK generic scene; company fleet photo preferred
- **Prompt:** Commercial vans parked in a depot beside a recovery truck, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `fleet-commercial-vans-tow-truck-depot-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Commercial vans lined up in a depot beside a tow truck under cool evening light and amber beacons
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene; company fleet photo preferred
- **Prompt:** Commercial vans parked in a depot beside a recovery truck, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-fleet-commercial-towing-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Fleet & Commercial Accounts page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Fleet & Commercial Accounts page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `fleet-manager-tablet-depot.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Fleet manager in a reflective vest reviewing vehicle information on a tablet in a depot
- **Caption / note:** No readable fake customer or fleet data on the screen.
- **Source:** AI-OK generic scene; not company staff
- **Prompt:** Fleet manager with tablet, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `commercial-depot-yard-evening.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Commercial vehicle depot with service vans parked in orderly rows at evening
- **Caption / note:** Do not imply ownership of stock vehicles.
- **Source:** Real company/client photo preferred; obtain permission
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Commercial depot yard in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `commercial-service-vans-roadside.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Generic commercial van receiving roadside assistance from a tow operator at dusk
- **Caption / note:** Generic scene, not a claim about an existing account.
- **Source:** AI-OK generic scene
- **Prompt:** Commercial van roadside support, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `fleet-account-process-graphic.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Minimal navy-and-orange fleet service workflow illustration with blank account and dispatch fields
- **Caption / note:** Add only verified account features and response commitments.
- **Source:** AI-OK graphic; no invented contract terms
- **Prompt:** Fleet account process graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Service Areas Hub — `/service-areas/`

### `towing-service-area-radar-map-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Dark stylized service-area map with concentric radar rings and orange pins marking nearby communities
- **Caption / note:** Replace map pins and boundaries only after dispatch confirms the real service area.
- **Source:** AI-OK graphic; boundaries must reflect confirmed coverage
- **Prompt:** Stylized dark service-area map with radar rings and orange location pins, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-service-area-radar-map-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Dark stylized service-area map with concentric radar rings and orange pins marking nearby communities
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK graphic; boundaries must reflect confirmed coverage
- **Prompt:** Stylized dark service-area map with radar rings and orange location pins, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-service-areas-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Service Areas Hub page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Service Areas Hub page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-city-1-landmark.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** A real, recognizable landmark or streetscape in [CITY] photographed at dusk
- **Caption / note:** Identify the actual landmark in the final caption after sourcing.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY] landmark in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-city-2-landmark.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** A real, recognizable landmark or streetscape in [CITY 2] photographed at dusk
- **Caption / note:** Identify the actual landmark in the final caption after sourcing.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 2] landmark in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-city-3-landmark.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** A real, recognizable landmark or streetscape in [CITY 3] photographed at dusk
- **Caption / note:** Identify the actual landmark in the final caption after sourcing.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 3] landmark in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-radar-range-graphic.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Abstract radar rings and verified service boundary lines on a dark navy map illustration
- **Caption / note:** Do not invent drive-time circles or coverage limits.
- **Source:** AI-OK graphic; map boundaries must be real
- **Prompt:** Service range graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Location Page 1 — [CITY 1] — `/towing-city-1/`

### `tow-truck-road-city-1-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Tow truck photographed on a real, locally verified roadside in [CITY 1] during blue hour
- **Caption / note:** Must show a real road or recognizable location in [CITY 1]; do not use generic generated scenery.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Tow truck on a real locally verified road in [CITY 1] at dusk in the actual business or named local service area. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-road-city-1-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Tow truck photographed on a real, locally verified roadside in [CITY 1] during blue hour
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Tow truck on a real locally verified road in [CITY 1] at dusk in the actual business or named local service area; request a separate portrait crop from the licensed original. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-towing-city-1-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Location Page 1 — [CITY 1] page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Location Page 1 — [CITY 1] page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-highway-city-1.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual highway or major road serving [CITY 1], photographed in natural evening light
- **Caption / note:** Name the verified road after the city and road are confirmed.
- **Source:** Real photo or licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 1] highway or major road in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-neighborhood-city-1.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual neighborhood street or recognizable landmark in [CITY 1] at dusk
- **Caption / note:** Use a specific, verifiable neighborhood or landmark.
- **Source:** Real photo or licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 1] neighborhood or landmark in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-assistance-local-arrival-city-1.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Generic tow truck arrival photographed on a verified [CITY 1] road or shoulder
- **Caption / note:** The actual road and scene must be verified before use.
- **Source:** Real local photo preferred; overlay only if technically plausible
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Local roadside arrival in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-map-city-1.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Map illustration showing verified roads and service boundaries for [CITY 1]
- **Caption / note:** Do not show exact arrival times unless supported by dispatch data.
- **Source:** AI-OK map graphic only after boundaries are verified
- **Prompt:** [CITY 1] coverage map, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Location Page 2 — [CITY 2] — `/towing-city-2/`

### `tow-truck-road-city-2-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Tow truck photographed beside a real, locally verified road in [CITY 2] under evening amber light
- **Caption / note:** Must use a real [CITY 2] road or recognizable local setting.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Tow truck beside a real locally verified road in [CITY 2] at dusk in the actual business or named local service area. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-road-city-2-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Tow truck photographed beside a real, locally verified road in [CITY 2] under evening amber light
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Tow truck beside a real locally verified road in [CITY 2] at dusk in the actual business or named local service area; request a separate portrait crop from the licensed original. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-towing-city-2-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Location Page 2 — [CITY 2] page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Location Page 2 — [CITY 2] page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-highway-city-2.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual highway or main road serving [CITY 2] photographed in blue-hour conditions
- **Caption / note:** Identify the verified route in final copy.
- **Source:** Real photo or licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 2] highway or main road in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-neighborhood-city-2.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual neighborhood streetscape or recognizable landmark in [CITY 2] at dusk
- **Caption / note:** Do not substitute a generic town scene.
- **Source:** Real photo or licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 2] neighborhood or landmark in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-assistance-local-arrival-city-2.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Tow truck on an actual [CITY 2] roadside location with a visible safe stopping area
- **Caption / note:** Confirm location and photo rights before publishing.
- **Source:** Real local photo preferred
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Local roadside arrival in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-map-city-2.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Map illustration of [CITY 2] and only the verified service roads and boundaries
- **Caption / note:** Keep coverage boundaries accurate and current.
- **Source:** AI-OK map graphic only after boundaries are verified
- **Prompt:** [CITY 2] coverage map, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Location Page 3 — [CITY 3] — `/towing-city-3/`

### `tow-truck-road-city-3-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Tow truck photographed on a verified [CITY 3] road at blue hour with amber beacon highlights
- **Caption / note:** Use an actual [CITY 3] road, landmark, or locally verified roadside setting.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Tow truck on a real locally verified road in [CITY 3] at blue hour in the actual business or named local service area. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-road-city-3-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Tow truck photographed on a verified [CITY 3] road at blue hour with amber beacon highlights
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** Real photo or properly licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Tow truck on a real locally verified road in [CITY 3] at blue hour in the actual business or named local service area; request a separate portrait crop from the licensed original. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-towing-city-3-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Location Page 3 — [CITY 3] page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Location Page 3 — [CITY 3] page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-highway-city-3.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual highway or connecting road serving [CITY 3], photographed in late evening light
- **Caption / note:** Use a road name verified with local sources.
- **Source:** Real photo or licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 3] highway or connecting road in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `tow-truck-neighborhood-city-3.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual [CITY 3] neighborhood street or recognizable local landmark photographed at dusk
- **Caption / note:** Do not use AI to fabricate a real city landmark.
- **Source:** Real photo or licensed actual-locality photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of [CITY 3] neighborhood or landmark in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-assistance-local-arrival-city-3.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Tow truck at a real, verified roadside location in [CITY 3] with safe work-zone context
- **Caption / note:** Avoid implying this was a company job unless documented.
- **Source:** Real local photo preferred
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Local roadside arrival in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `service-area-map-city-3.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Minimal map graphic showing [CITY 3] with verified roads and service boundaries highlighted
- **Caption / note:** Only add confirmed coverage points.
- **Source:** AI-OK map graphic only after boundaries are verified
- **Prompt:** [CITY 3] coverage map, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Towing Prices Guide — `/towing-prices/`

### `towing-prices-guide-cost-factors-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Navy towing price guide graphic with orange visual accents and simple vehicle, distance, and time symbols
- **Caption / note:** Add actual pricing only after the business approves the rate structure.
- **Source:** AI-OK graphic; do not include fabricated prices
- **Prompt:** Dark infographic background showing the factors that affect towing prices, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-prices-guide-cost-factors-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Navy towing price guide graphic with orange visual accents and simple vehicle, distance, and time symbols
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK graphic; do not include fabricated prices
- **Prompt:** Dark infographic background showing the factors that affect towing prices, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-towing-prices-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Towing Prices Guide page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Towing Prices Guide page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-price-distance-factor.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Simple map-pin and route illustration representing travel distance as one possible towing cost factor
- **Caption / note:** Do not show a made-up per-mile rate.
- **Source:** AI-OK graphic
- **Prompt:** Distance pricing factor, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-price-vehicle-type-factor.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Visual comparison of a passenger car, motorcycle, commercial van, and heavy truck silhouettes
- **Caption / note:** Use only vehicle classes the company actually supports.
- **Source:** AI-OK graphic
- **Prompt:** Vehicle type factor, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-price-time-factor.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Clock and roadside weather symbols on a clean navy infographic background
- **Caption / note:** Avoid implying unverified after-hours surcharges.
- **Source:** AI-OK graphic
- **Prompt:** Time and conditions factor, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-price-estimate-checklist.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Minimal checklist graphic for pickup location, destination, vehicle type, and service requested
- **Caption / note:** Use the same cost questions dispatch actually asks.
- **Source:** AI-OK graphic; no sample prices
- **Prompt:** Estimate checklist graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## How It Works — `/how-it-works/`

### `towing-process-dispatch-route-truck-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Night dispatch illustration linking a phone call, location pin, and tow truck along a simple route line
- **Caption / note:** Use real dispatch steps and do not promise an unverified arrival time.
- **Source:** AI-OK graphic
- **Prompt:** Dispatch call connected to a simple route line and tow truck visual, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-process-dispatch-route-truck-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Night dispatch illustration linking a phone call, location pin, and tow truck along a simple route line
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK graphic
- **Prompt:** Dispatch call connected to a simple route line and tow truck visual, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-how-it-works-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the How It Works page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the How It Works page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-process-call-dispatch.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Driver speaking with a dispatcher by phone beside a safely parked vehicle at dusk
- **Caption / note:** Do not show readable personal information.
- **Source:** AI-OK generic scene; not actual staff
- **Prompt:** Step one: call dispatch, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-process-share-location.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Minimal location-pin illustration showing a roadside pickup point on a neutral map
- **Caption / note:** Use illustrative map data only.
- **Source:** AI-OK graphic
- **Prompt:** Step two: share location, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-process-confirm-service.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Dispatcher confirming vehicle type and requested service on a tablet at a desk
- **Caption / note:** No fabricated customer names or phone numbers.
- **Source:** AI-OK generic scene
- **Prompt:** Step three: confirm details, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-process-truck-arrival.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Tow truck arriving beside a vehicle at a safe roadside stopping point at night
- **Caption / note:** Do not attach a response-time guarantee to this image.
- **Source:** AI-OK generic scene
- **Prompt:** Step four: service arrival, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## FAQ — `/faq/`

### `towing-faq-dark-typographic-truck-line-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Minimal navy roadside assistance FAQ illustration with an orange chevron motif and tow truck outline
- **Caption / note:** Keep the hero graphic text-free; render the page heading as accessible HTML.
- **Source:** AI-OK graphic; add text in HTML, not image
- **Prompt:** Clean typographic navy background with a subtle tow truck line illustration, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-faq-dark-typographic-truck-line-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Minimal navy roadside assistance FAQ illustration with an orange chevron motif and tow truck outline
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK graphic; add text in HTML, not image
- **Prompt:** Clean typographic navy background with a subtle tow truck line illustration, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-faq-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the FAQ page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the FAQ page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-safety-do-dont-diagram.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Simple safety diagram showing a vehicle stopped away from traffic with warning equipment placed behind it
- **Caption / note:** Have the final safety advice reviewed against local road rules.
- **Source:** AI-OK graphic; safety instructions must be reviewed
- **Prompt:** Roadside safety do and do not diagram, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-warning-triangle-cones.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Reflective warning triangle and roadside cones arranged on a shoulder at night
- **Caption / note:** Do not depict a person standing in a live traffic lane.
- **Source:** AI-OK generic scene
- **Prompt:** Warning triangle and cones, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-vehicle-preparation-checklist.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Clean checklist illustration for removing valuables, sharing vehicle details, and confirming destination
- **Caption / note:** Checklist should match the real dispatch process.
- **Source:** AI-OK graphic
- **Prompt:** Vehicle preparation checklist, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Reviews & Case Studies — `/reviews/`

### `towing-customer-review-truck-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Real customer standing beside a tow truck after service, photographed with written permission
- **Caption / note:** Do not use AI or stock people as customers or imply a fictional testimonial.
- **Source:** Real customer photo only with explicit permission
- **Prompt:** Customer standing beside a tow truck in a real, permitted customer photograph, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-customer-review-truck-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Real customer standing beside a tow truck after service, photographed with written permission
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** Real customer photo only with explicit permission
- **Prompt:** Customer standing beside a tow truck in a real, permitted customer photograph, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-reviews-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Reviews & Case Studies page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Reviews & Case Studies page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `real-customer-thank-you-photo.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual customer beside the serviced vehicle after a documented job, with written image permission
- **Caption / note:** Pair only with an authentic, authorized statement if supplied.
- **Source:** Real customer photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Customer thank-you photograph in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `real-recovery-before-after-one.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Documented vehicle recovery scene before service, photographed by the company or customer
- **Caption / note:** Include only with a verifiable case record and customer consent.
- **Source:** Real job photo only; obtain permission
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Case study before photo in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `real-recovery-after-photo.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Same documented recovery location after the vehicle was safely recovered
- **Caption / note:** Use a matching before-and-after pair from the same verified job.
- **Source:** Real job photo only; obtain permission
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Case study after photo in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `google-review-badge-placeholder.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Neutral Google review link badge graphic with no star score, review count, or fabricated quote
- **Caption / note:** Replace with the official profile link and authentic review content.
- **Source:** AI-OK graphic; never invent ratings
- **Prompt:** Review platform badge, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Blog / Roadside Safety Hub — `/blog/`

### `roadside-safety-warning-triangle-cones-night-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Reflective warning triangle and safety cones behind a stationary car on a dark roadside at night
- **Caption / note:** Safety information should be reviewed for the laws and guidance in the service region.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside safety scene with warning triangle and reflective cones at night, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-safety-warning-triangle-cones-night-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Reflective warning triangle and safety cones behind a stationary car on a dark roadside at night
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside safety scene with warning triangle and reflective cones at night, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-blog-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Blog / Roadside Safety Hub page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Blog / Roadside Safety Hub page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `blog-car-breakdown-safe-stop-thumbnail.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Car stopped on a wide shoulder with hazard lights and a warning triangle placed at a safe distance
- **Caption / note:** Article thumbnail: what to do when your car breaks down.
- **Source:** AI-OK generic scene
- **Prompt:** What to do after a breakdown, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `blog-flat-tire-roadside-safety-thumbnail.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside tire change scene with reflective workwear and warning cones behind the vehicle
- **Caption / note:** Article thumbnail: staying safe during a flat tire.
- **Source:** AI-OK generic scene
- **Prompt:** Flat tire roadside safety, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `blog-dead-battery-night-thumbnail.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Technician inspecting a car battery under an open hood with safe work lighting at dusk
- **Caption / note:** Article thumbnail: what to check when a car battery is dead.
- **Source:** AI-OK generic scene
- **Prompt:** Dead battery help, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `blog-author-staff-portrait.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Portrait of the actual staff author or qualified reviewer in a neutral workplace setting
- **Caption / note:** Publish only with the person's identity and approval confirmed.
- **Source:** Real photo only; use actual named author/reviewer
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Article author portrait in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Contact / Request a Tow — `/contact/`

### `towing-dispatch-desk-glowing-map-contact-city-hero.webp`
- **Size:** 1920x1080 source; export 1280x720 and 768x432 WebP variants; largest <180 KB
- **Alt:** Night dispatch desk with a glowing service map display and warm orange accent lighting
- **Caption / note:** Do not show readable customer information or claim a generic desk is the company's office.
- **Source:** AI-OK generic scene; actual office photo preferred
- **Prompt:** Night dispatch desk with a glowing service map screen, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 16:9, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-dispatch-desk-glowing-map-contact-city-hero-mobile.webp`
- **Size:** 768x960 mobile crop; WebP; compose for 4:5 portrait crop
- **Alt:** Night dispatch desk with a glowing service map display and warm orange accent lighting
- **Caption / note:** Mobile crop of the desktop hero; keep the subject clear of text overlays.
- **Source:** AI-OK generic scene; actual office photo preferred
- **Prompt:** Night dispatch desk with a glowing service map screen, portrait mobile composition with open negative space near the top, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:5, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `og-contact-towing-city.jpg`
- **Size:** 1200x630 JPG; under 300 KB
- **Alt:** Navy social background for the Contact / Request a Tow page with orange chevrons and no lettering
- **Caption / note:** Add the actual page title as HTML/composited text when generating the final OG image; keep the source artwork text-free.
- **Source:** AI-OK abstract background graphic
- **Prompt:** Unique navy background artwork for the Contact / Request a Tow page, restrained Beacon Orange chevron accents and subtle dispatch/radar motif, premium towing brand visual, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 1.9:1, no text, no logos, no license plates, no watermark. Add the real page title in the OG compositor after generation. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-company-yard-contact.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Actual company yard or customer-facing premises photographed in clear evening light
- **Caption / note:** If the company is service-area only, do not imply a public walk-in address.
- **Source:** Real company photo only
- **Prompt:** DO NOT AI-GENERATE. Source a real, properly licensed photograph of Company yard or dispatch exterior in the real business premises, documented job location, or actual named city specified in the image description. Verify the location visually and retain commercial-use license evidence. When editing, use cool navy shadows with warm amber highlights, preserve the real road/landmark accurately, and do not add logos, readable text, or license plates. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `towing-service-area-map-contact.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Map embed placeholder showing the confirmed service region without exposing private addresses
- **Caption / note:** Replace with a compliant map embed after the service area is finalized.
- **Source:** AI-OK graphic; verify boundaries
- **Prompt:** Contact page service map, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `request-tow-call-action-graphic.webp`
- **Size:** 1200x800; WebP; under 100 KB
- **Alt:** Minimal navy-and-orange phone and tow-request illustration with blank editable interface elements
- **Caption / note:** Render all call-to-action text as accessible HTML.
- **Source:** AI-OK graphic; no text in raster art
- **Prompt:** Call and request CTA graphic, appropriate tow truck type or roadside scene, dusk or blue-hour location with a safe work area, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 3:2, no readable text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Global brand assets

### `logo.svg`
- **Size:** SVG; scalable vector; optimize and minify
- **Alt:** Approved company logo; temporary starter mark must be replaced before launch
- **Caption / note:** Use the approved company logo and brand files.
- **Source:** Real brand asset supplied by company
- **Prompt / instruction:** Do not generate a company logo or invent a brand mark. Request the approved vector logo from the business. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `favicon-32x32.png`
- **Size:** 32x32 PNG
- **Alt:** Approved company favicon mark
- **Caption / note:** Derived from the approved logo.
- **Source:** Real brand asset supplied by company
- **Prompt / instruction:** Do not invent the company logo; export the approved logo mark at 32x32 pixels. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `apple-touch-icon.png`
- **Size:** 180x180 PNG
- **Alt:** Approved company app icon
- **Caption / note:** Derived from the approved logo.
- **Source:** Real brand asset supplied by company
- **Prompt / instruction:** Do not invent the company logo; export the approved logo mark at 180x180 pixels. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `icon-512.png`
- **Size:** 512x512 PNG
- **Alt:** Approved company high-resolution app icon
- **Caption / note:** Derived from the approved logo.
- **Source:** Real brand asset supplied by company
- **Prompt / instruction:** Do not invent the company logo; export the approved logo mark at 512x512 pixels. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Location-page sourcing gate
For `/towing-city-1/`, `/towing-city-2/`, and `/towing-city-3/`, do not generate the hero, highway, neighborhood, or landmark photographs. First replace the city placeholders with real cities, then source real or properly licensed photographs of those exact places. Keep the service map graphic separate from photographic evidence.

## AI prompt avoid line
Every AI-ready prompt includes: **Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.**

## Batch 3 — Shared related thumbnail and roadside support slot

### `all-towing-services-hub-related.webp` — Heavy-Duty Towing
- **Size:** 600x400; WebP; under 40 KB; shared related-service thumbnail
- **Alt:** Generic navy and orange service graphic representing towing, recovery and roadside assistance options
- **Caption / note:** Related link thumbnail to the full towing and roadside service directory.
- **Source:** AI-OK abstract graphic / placeholder only
- **Prompt:** Generic navy and orange towing service hub thumbnail, abstract tow truck silhouette with subtle radar rings and reflective chevrons, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 3:2, no text, no logos, no license plates, no watermark. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `all-towing-services-hub-related.webp` — Long-Distance Towing
- **Size:** 600x400; WebP; under 40 KB; shared related-service thumbnail
- **Alt:** Generic navy and orange service graphic representing towing, recovery and roadside assistance options
- **Caption / note:** Related link thumbnail to the full towing and roadside service directory.
- **Source:** AI-OK abstract graphic / placeholder only
- **Prompt:** Generic navy and orange towing service hub thumbnail, abstract tow truck silhouette with subtle radar rings and reflective chevrons, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 3:2, no text, no logos, no license plates, no watermark. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `all-towing-services-hub-related.webp` — Motorcycle Towing
- **Size:** 600x400; WebP; under 40 KB; shared related-service thumbnail
- **Alt:** Generic navy and orange service graphic representing towing, recovery and roadside assistance options
- **Caption / note:** Related link thumbnail to the full towing and roadside service directory.
- **Source:** AI-OK abstract graphic / placeholder only
- **Prompt:** Generic navy and orange towing service hub thumbnail, abstract tow truck silhouette with subtle radar rings and reflective chevrons, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 3:2, no text, no logos, no license plates, no watermark. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `all-towing-services-hub-related.webp` — Accident Recovery & Winching
- **Size:** 600x400; WebP; under 40 KB; shared related-service thumbnail
- **Alt:** Generic navy and orange service graphic representing towing, recovery and roadside assistance options
- **Caption / note:** Related link thumbnail to the full towing and roadside service directory.
- **Source:** AI-OK abstract graphic / placeholder only
- **Prompt:** Generic navy and orange towing service hub thumbnail, abstract tow truck silhouette with subtle radar rings and reflective chevrons, professional commercial graphic design, cinematic cool navy shadows with warm orange highlights, 3:2, no text, no logos, no license plates, no watermark. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-assistance-technician-card.webp` — Roadside Assistance Hub
- **Size:** 800x600; WebP; under 60 KB; supporting section image
- **Alt:** Roadside technician in reflective gear checking a stationary car beside a safe roadside stopping area
- **Caption / note:** Generic roadside assessment scene; do not identify the technician as company staff.
- **Source:** AI-OK generic scene; use a real company technician photo when available
- **Prompt:** Generic roadside technician wearing visible reflective safety gear checking a stationary passenger car in a protected roadside pull-off at dusk, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Batch 3 — Related-service thumbnail placements

These rows document each thumbnail placement on the five newly added pages. Some assets are intentionally reused between related links and their originating service pages; page-specific placement and alt text remain explicit.

### `emergency-towing-night-related.webp` — Heavy-Duty Towing
- **Size:** 600x400 display; WebP source is 600x400
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Related link thumbnail for emergency towing.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `accident-recovery-winch-related.webp` — Heavy-Duty Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Recovery truck winching a vehicle from a roadside position with a controlled visible cable path
- **Caption / note:** Related link thumbnail for accident recovery and winching.
- **Source:** AI-OK generic scene
- **Prompt:** Recovery truck winching a vehicle from a roadside position with a controlled visible cable path, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `fleet-commercial-towing-related.webp` — Heavy-Duty Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Commercial tow and roadside vehicles parked in a depot yard at dusk under amber work lights
- **Caption / note:** Related link thumbnail for fleet and commercial accounts.
- **Source:** AI-OK generic scene
- **Prompt:** Commercial tow and roadside vehicles parked in a depot yard at dusk under amber work lights, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-towing-car-related.webp` — Long-Distance Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption / note:** Related link thumbnail for flatbed towing.
- **Source:** AI-OK generic scene
- **Prompt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-towing-night-related.webp` — Long-Distance Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Related link thumbnail for emergency towing.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `motorcycle-towing-flatbed-related.webp` — Long-Distance Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Motorcycle secured upright on a flatbed tow truck with visible wheel chocks and transport straps
- **Caption / note:** Related link thumbnail for motorcycle towing.
- **Source:** AI-OK generic scene
- **Prompt:** Motorcycle secured upright on a flatbed tow truck with visible wheel chocks and transport straps, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-towing-car-related.webp` — Motorcycle Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption / note:** Related link thumbnail for flatbed towing.
- **Source:** AI-OK generic scene
- **Prompt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `long-distance-towing-highway-related.webp` — Motorcycle Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck transporting a secured vehicle along an open highway in evening light with a clear travel lane
- **Caption / note:** Related link thumbnail for long-distance towing.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck transporting a secured vehicle along an open highway in evening light with a clear travel lane, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-towing-night-related.webp` — Motorcycle Towing
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Related link thumbnail for emergency towing.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `emergency-towing-night-related.webp` — Accident Recovery & Winching
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption / note:** Related link thumbnail for emergency towing.
- **Source:** AI-OK generic scene
- **Prompt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `heavy-duty-towing-wrecker-related.webp` — Accident Recovery & Winching
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Heavy recovery wrecker positioned beside a commercial truck on a broad roadside shoulder
- **Caption / note:** Related link thumbnail for heavy-duty towing.
- **Source:** AI-OK generic scene
- **Prompt:** Heavy recovery wrecker positioned beside a commercial truck on a broad roadside shoulder, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `flatbed-towing-car-related.webp` — Accident Recovery & Winching
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption / note:** Related link thumbnail for flatbed towing.
- **Source:** AI-OK generic scene
- **Prompt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `jump-start-car-battery-city-related.webp` — Roadside Assistance Hub
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Technician connecting jumper cables to a car battery with amber lights glowing in the background
- **Caption / note:** Related link thumbnail for jump-start and battery service.
- **Source:** AI-OK generic scene
- **Prompt:** Technician connecting jumper cables to a car battery with amber lights glowing in the background, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `roadside-tire-change-city-related.webp` — Roadside Assistance Hub
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside technician changing a flat tire beside a safely positioned vehicle on a highway shoulder
- **Caption / note:** Related link thumbnail for flat tire change service.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside technician changing a flat tire beside a safely positioned vehicle on a highway shoulder, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `car-lockout-roadside-city-related.webp` — Roadside Assistance Hub
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside specialist using a non-destructive entry tool beside a locked car at night
- **Caption / note:** Related link thumbnail for vehicle lockout service.
- **Source:** AI-OK generic scene
- **Prompt:** Roadside specialist using a non-destructive entry tool beside a locked car at night, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### `fuel-delivery-roadside-related.webp` — Roadside Assistance Hub
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside fuel assistance setup beside a stationary vehicle in a protected stopping area at dusk
- **Caption / note:** Related link thumbnail for fuel delivery.
- **Source:** AI-OK generic scene / placeholder only
- **Prompt:** Roadside fuel assistance setup beside a stationary vehicle in a protected stopping area at dusk, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Batch 4 — Related-service thumbnail placements

These entries document the four related-service thumbnails rendered on each Batch 4 page. Images are reused from the relevant service asset slots, so only a single approved source file is needed per filename.

### Jump Start & Battery Service

#### `roadside-tire-change-city-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside technician changing a flat tire beside a safely parked vehicle on a protected shoulder
- **Caption:** Related-service thumbnail linking to Flat Tire Change.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Roadside technician changing a flat tire beside a safely parked vehicle on a protected shoulder, flat tire change roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `car-lockout-roadside-city-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside specialist using a vehicle entry tool beside a locked car at night in a safe work area
- **Caption:** Related-service thumbnail linking to Lockout Service.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Roadside specialist using a vehicle entry tool beside a locked car at night in a safe work area, lockout service roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `fuel-delivery-roadside-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Roadside fuel assistance setup beside a stationary vehicle in a protected stopping area at dusk
- **Caption:** Related-service thumbnail linking to Fuel Delivery.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Roadside fuel assistance setup beside a stationary vehicle in a protected stopping area at dusk, fuel delivery roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `all-towing-services-hub-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory
- **Caption:** Related-service thumbnail linking to All Towing & Roadside Services.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory, all towing & roadside services roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Flat Tire Change

#### `jump-start-car-battery-city-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Technician connecting jump-start cables under a car hood at a roadside stopping area
- **Caption:** Related-service thumbnail linking to Jump Start & Battery Service.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Technician connecting jump-start cables under a car hood at a roadside stopping area, jump start & battery service roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `flatbed-towing-car-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location
- **Caption:** Related-service thumbnail linking to Flatbed Towing.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Passenger car being loaded onto a flatbed tow truck at blue hour near the roadside pickup location, flatbed towing roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `emergency-towing-night-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption:** Related-service thumbnail linking to Emergency Towing.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible, emergency towing roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `all-towing-services-hub-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory
- **Caption:** Related-service thumbnail linking to All Towing & Roadside Services.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory, all towing & roadside services roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Lockout Service

#### `jump-start-car-battery-city-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Technician connecting jump-start cables under a car hood at a roadside stopping area
- **Caption:** Related-service thumbnail linking to Jump Start & Battery Service.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Technician connecting jump-start cables under a car hood at a roadside stopping area, jump start & battery service roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `roadside-tire-change-city-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Roadside technician changing a flat tire beside a safely parked vehicle on a protected shoulder
- **Caption:** Related-service thumbnail linking to Flat Tire Change.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Roadside technician changing a flat tire beside a safely parked vehicle on a protected shoulder, flat tire change roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `fuel-delivery-roadside-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Roadside fuel assistance setup beside a stationary vehicle in a protected stopping area at dusk
- **Caption:** Related-service thumbnail linking to Fuel Delivery.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Roadside fuel assistance setup beside a stationary vehicle in a protected stopping area at dusk, fuel delivery roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `all-towing-services-hub-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory
- **Caption:** Related-service thumbnail linking to All Towing & Roadside Services.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory, all towing & roadside services roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Fuel Delivery

#### `jump-start-car-battery-city-related.webp`
- **Size:** 600x400; WebP; under 40 KB
- **Alt:** Technician connecting jump-start cables under a car hood at a roadside stopping area
- **Caption:** Related-service thumbnail linking to Jump Start & Battery Service.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Technician connecting jump-start cables under a car hood at a roadside stopping area, jump start & battery service roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `emergency-towing-night-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption:** Related-service thumbnail linking to Emergency Towing.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible, emergency towing roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `roadside-assistance-technician-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Roadside technician standing beside a disabled vehicle at dusk in a protected roadside work area
- **Caption:** Related-service thumbnail linking to Roadside Assistance.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Roadside technician standing beside a disabled vehicle at dusk in a protected roadside work area, roadside assistance roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `all-towing-services-hub-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory
- **Caption:** Related-service thumbnail linking to All Towing & Roadside Services.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory, all towing & roadside services roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

### Fleet & Commercial Accounts

#### `heavy-duty-towing-wrecker-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Heavy recovery wrecker positioned beside a commercial truck on a broad roadside shoulder
- **Caption:** Related-service thumbnail linking to Heavy-Duty Towing.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Heavy recovery wrecker positioned beside a commercial truck on a broad roadside shoulder, heavy-duty towing roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `emergency-towing-night-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible
- **Caption:** Related-service thumbnail linking to Emergency Towing.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck arriving beside a disabled vehicle on a dark roadside with amber work lights visible, emergency towing roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `long-distance-towing-highway-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck transporting a secured vehicle along an open highway in evening light with a clear travel lane
- **Caption:** Related-service thumbnail linking to Long-Distance Towing.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck transporting a secured vehicle along an open highway in evening light with a clear travel lane, long-distance towing roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

#### `all-towing-services-hub-related.webp`
- **Size:** 600x400 display; WebP; under 40 KB
- **Alt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory
- **Caption:** Related-service thumbnail linking to All Towing & Roadside Services.
- **Source:** AI-OK generic thumbnail; do not present as company-owned evidence
- **Prompt:** Tow truck silhouette with amber edge lighting representing the full towing and roadside service directory, all towing & roadside services roadside assistance scene at dusk or blue hour, professional commercial photography, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, shallow depth of field, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, anatomically correct people, correct vehicle proportions. Avoid: distorted wheels, extra limbs, unreadable gibberish text, floating objects.

## Batch 5 — related-service thumbnail placements

These 20 thumbnail placements are rendered in the related-services section of pages 16–20. Each uses a 600×400 WebP source under 40 KB with the matching local JPG fallback. Generic artwork must not be described as the company's truck, team or completed work.

| Page | Filename | Size | Alt text | Source |
|---|---|---|---|---|
| Service Areas Hub | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Service Areas Hub | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Service Areas Hub | `roadside-assistance-technician-related.webp` | 600x400; WebP; under 40 KB | Roadside technician beside a disabled vehicle at dusk in a protected roadside work area | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Service Areas Hub | `towing-price-estimate-checklist.webp` | 600x400; WebP; under 40 KB | Navy and orange checklist graphic showing pickup, destination, vehicle and towing quote details | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 1 — [CITY 1] | `service-area-radar-range-graphic.webp` | 600x400; WebP; under 40 KB | Illustrative radar map graphic with service boundary placeholders awaiting business verification | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 1 — [CITY 1] | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 1 — [CITY 1] | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 1 — [CITY 1] | `roadside-assistance-technician-related.webp` | 600x400; WebP; under 40 KB | Roadside technician beside a disabled vehicle at dusk in a protected roadside work area | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 2 — [CITY 2] | `service-area-radar-range-graphic.webp` | 600x400; WebP; under 40 KB | Illustrative radar map graphic with service boundary placeholders awaiting business verification | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 2 — [CITY 2] | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 2 — [CITY 2] | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 2 — [CITY 2] | `roadside-assistance-technician-related.webp` | 600x400; WebP; under 40 KB | Roadside technician beside a disabled vehicle at dusk in a protected roadside work area | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 3 — [CITY 3] | `service-area-radar-range-graphic.webp` | 600x400; WebP; under 40 KB | Illustrative radar map graphic with service boundary placeholders awaiting business verification | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 3 — [CITY 3] | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 3 — [CITY 3] | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Location Page 3 — [CITY 3] | `roadside-assistance-technician-related.webp` | 600x400; WebP; under 40 KB | Roadside technician beside a disabled vehicle at dusk in a protected roadside work area | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Towing Prices Guide | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Towing Prices Guide | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Towing Prices Guide | `flatbed-towing-car-related.webp` | 600x400; WebP; under 40 KB | Passenger car being loaded onto a flatbed tow truck at blue hour near a roadside pickup location | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |
| Towing Prices Guide | `long-distance-towing-highway-related.webp` | 600x400; WebP; under 40 KB | Tow truck transporting a secured vehicle along an open highway in evening light | AI-OK generic illustration or properly licensed stock; never present as company-owned evidence |

## Batch 6 — related-resource thumbnail placements

The final five pages render four related-resource thumbnails each. All are 600×400 WebP files under 40 KB with JPG fallback sidecars; generic images remain illustrative only.

| Page | Filename | Size | Alt text | Source |
|---|---|---|---|---|
| How It Works | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic or licensed stock; not company evidence |
| How It Works | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic or licensed stock; not company evidence |
| How It Works | `towing-price-estimate-checklist-related.webp` | 600x400; WebP; under 40 KB | Navy and orange illustration of towing estimate factors and quote details | AI-OK generic or licensed stock; not company evidence |
| How It Works | `service-area-radar-range-related.webp` | 600x400; WebP; under 40 KB | Illustrative radar service-area map graphic with boundary placeholders | AI-OK generic or licensed stock; not company evidence |
| FAQ | `towing-price-estimate-checklist-related.webp` | 600x400; WebP; under 40 KB | Navy and orange illustration of towing estimate factors and quote details | AI-OK generic or licensed stock; not company evidence |
| FAQ | `roadside-assistance-technician-related.webp` | 600x400; WebP; under 40 KB | Roadside technician beside a disabled vehicle at dusk in a protected roadside work area | AI-OK generic or licensed stock; not company evidence |
| FAQ | `towing-process-call-dispatch-related.webp` | 600x400; WebP; under 40 KB | Dispatch phone and location-check illustration for a roadside towing request at night | AI-OK generic or licensed stock; not company evidence |
| FAQ | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic or licensed stock; not company evidence |
| Reviews & Case Studies | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic or licensed stock; not company evidence |
| Reviews & Case Studies | `towing-process-call-dispatch-related.webp` | 600x400; WebP; under 40 KB | Dispatch phone and location-check illustration for a roadside towing request at night | AI-OK generic or licensed stock; not company evidence |
| Reviews & Case Studies | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic or licensed stock; not company evidence |
| Reviews & Case Studies | `fleet-commercial-towing-related.webp` | 600x400; WebP; under 40 KB | Commercial vans and towing vehicles parked in a commercial depot at dusk under amber work lights | AI-OK generic or licensed stock; not company evidence |
| Blog / Roadside Safety Hub | `roadside-assistance-technician-related.webp` | 600x400; WebP; under 40 KB | Roadside technician beside a disabled vehicle at dusk in a protected roadside work area | AI-OK generic or licensed stock; not company evidence |
| Blog / Roadside Safety Hub | `towing-process-call-dispatch-related.webp` | 600x400; WebP; under 40 KB | Dispatch phone and location-check illustration for a roadside towing request at night | AI-OK generic or licensed stock; not company evidence |
| Blog / Roadside Safety Hub | `emergency-towing-night-related.webp` | 600x400; WebP; under 40 KB | Tow truck positioned beside a disabled vehicle on a dark roadside with amber work lights | AI-OK generic or licensed stock; not company evidence |
| Blog / Roadside Safety Hub | `towing-price-estimate-checklist-related.webp` | 600x400; WebP; under 40 KB | Navy and orange illustration of towing estimate factors and quote details | AI-OK generic or licensed stock; not company evidence |
| Contact / Request a Tow | `all-towing-services-hub-related.webp` | 600x400; WebP; under 40 KB | Tow truck silhouette with amber edge lighting representing a towing and roadside service directory | AI-OK generic or licensed stock; not company evidence |
| Contact / Request a Tow | `roadside-assistance-technician-related.webp` | 600x400; WebP; under 40 KB | Roadside technician beside a disabled vehicle at dusk in a protected roadside work area | AI-OK generic or licensed stock; not company evidence |
| Contact / Request a Tow | `towing-price-estimate-checklist-related.webp` | 600x400; WebP; under 40 KB | Navy and orange illustration of towing estimate factors and quote details | AI-OK generic or licensed stock; not company evidence |
| Contact / Request a Tow | `service-area-radar-range-related.webp` | 600x400; WebP; under 40 KB | Illustrative radar service-area map graphic with boundary placeholders | AI-OK generic or licensed stock; not company evidence |

## Batch 6 — additional Blog section images

| Page | Filename | Size | Alt text | Source |
|---|---|---|---|---|
| Blog / Roadside Safety Hub | `roadside-safety-breakdown-shoulder-blog-section.webp` | 1200x800; WebP; under 100 KB | Disabled passenger car on a wide shoulder with occupants waiting in a protected area | AI-OK generic scene or properly licensed stock; do not imply company ownership |
| Blog / Roadside Safety Hub | `roadside-safety-equipment-checklist-blog-section.webp` | 1200x800; WebP; under 100 KB | Roadside safety equipment checklist arranged beside a parked vehicle in a protected work area | AI-OK generic still life or licensed stock; no claim of company equipment |

| Blog / Roadside Safety Hub | `tow-truck-arrival-safe-waiting-blog-section.webp` | 1200x800; WebP; under 100 KB | Tow truck arriving behind a disabled car in a controlled roadside work area | AI-OK generic scene or properly licensed stock; do not imply company ownership |
