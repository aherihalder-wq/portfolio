/* ==========================================================================
   YOUR PORTFOLIO CONTENT. Edit this file only; the website updates itself.

   HOW TO...
   - Change your email or social links:  edit ME below.
   - Edit a project:                       change the text inside its { ... } block.
   - Add a project:                        copy one whole { ... } block, paste it
                                           after the last one (keep the comma
                                           between blocks), give it a new "id".
   - Remove a project:                     delete its whole { ... } block.
   - Reorder projects:                     move the blocks up or down.
   - Add an image:                         put the file in assets/img/ and write
                                           its path, e.g. "assets/img/new.jpg".
   - Hide something:                       leave it empty: "" or [].

   Rules: keep text inside "double quotes", and put a comma after every line
   and every block except the last one in a list.
   ========================================================================== */

const ME = {
  name: "Aheri Halder",
  title: "Product Designer",
  email: "aheridesign@gmail.com",
  emailSubject: "Hiring enquiry from your portfolio",
  photo: "assets/img/aheri.jpg",

  // When you scroll, your photo card travels down and flips over to show this photo
  // in the "What I do" section. Use an upright photo.
  photoBack: "assets/img/aheri-presenting.jpg",

  // Your "worlds". Projects go into a world by their "group": "industrial", "uiux" or "electronics".
  worlds: {
    industrial:   { name: "Product Design",       line: "Physical products shaped around real bodies and real places." },
    uiux:         { name: "UI/UX Design",         line: "Apps and services built from research, flows and tested screens." },
    electronics:  { name: "Phygital Lab",         line: "Where hardware, code and play meet: objects that sense, think and respond." },
    illustration: { name: "Digital Illustration", line: "A different side of my work. Step through to another world." }
  },

  // Top of the page: the two big words around your photo
  heroTop: "Product",
  heroBottom: "Designer.",
  heroSub: "Designing products, interactions and meaningful experiences.",
  available: "Open to internships",   // text in the small pill at the top
  headline: "I design objects and the interfaces that run them.",
  intro: "Beds for rural maternal care, a dry fruit slicer that is easier on the hands, an app that tracks student spending, a board game run by a microcontroller. I start with the people who use these things and build until the whole system works.",

  // About me section
  aboutLead: "Hi, I'm Aheri. I'm a product design student who works where physical products and digital interfaces meet.",
  aboutText: "I like problems where an object, a screen and the people around them all have to work together: a bed that an ASHA worker can deliver and set up, a kitchen tool that takes the strain off your wrist, a board game whose rules live inside an ESP32. I start with research (surveys, interviews, sitting in the actual chairs) and I test ideas by building them.",
  // "What I do" list: [name, description, picture shown beside it]
  services: [
    ["Product Design", "Products shaped around real bodies and real places: sketching, CAD and rendering, ergonomics, prototyping and costing.", "assets/img/aheri-sketchbook.jpg"],
    ["UI/UX Design", "Research-led apps and interfaces, from surveys and personas to user flows, wireframes and tested screens.", "assets/img/do-uiux.jpg"],
    ["User Research", "Surveys, interviews, field visits, journey maps and personas that decide what is worth building.", "assets/img/maathri-research.jpg"],
    ["Prototyping & Electronics", "Physical prototypes and working electronics with Arduino and ESP32, plus React Native for apps.", "assets/img/do-electronics.jpg"],
    ["Digital Illustration", "Hand-drawn characters, patterns and everyday Indian scenes, digitised for games, cards and brands.", "assets/img/do-illustration.jpg"]
  ],

  // Last section
  hireTitle: "Have an internship or project in mind?",
  hireText: "I'm open to internships and freelance work in product, industrial and interaction design. Send me a line and I'll reply.",

  // "handle" is the account ID shown as text in About me and on your ID card
  socials: [
    { name: "LinkedIn",  handle: "in/aheri-halder-419018394", url: "https://www.linkedin.com/in/aheri-halder-419018394" },
    { name: "Instagram", handle: "@aheri_designstudio",       url: "https://www.instagram.com/aheri_designstudio" },   // add qr: "assets/img/instagram-qr.svg" to show the QR card again
    { name: "YouTube",   handle: "@aherihalder",              url: "https://www.youtube.com/@aherihalder" }
  ],

  // Your resume ID card (opens when someone clicks your photo in About me).
  // Anything left empty is hidden on the card.
  resume: {
    idNo: "AH · 2026 · PD",
    location: "",            // left empty on purpose (not shown)
    education: [             // ["Course", "College / school", "Years"]
      ["Bachelor of Product Design, Healthcare minor", "Anant National University", "2024 – 28"],
      ["Class 12, Computer Science", "St. Mary's Convent School", ""]
    ],
    experience: [            // ["Role", "Where", "When", "What you did (optional)"]
      ["Design Intern", "Banao", "May – Jul 2024", "Design system for Tagsen"],
      ["Freelance Designer", "", "", ""]
    ],
    certifications: ["Python", "LLMs", "UI/UX Design"],
    languages: ["Hindi", "Bengali", "English"],
    interests: ["Illustration", "Sketching", "Animation"],
    pdf: ""                  // a PDF resume to download, e.g. "assets/Aheri-Halder-Resume.pdf"
  }
};

/* Software you use, shown as app icons (no text) just before "Let's work together".
   Names come from the built-in icon set: photoshop, illustrator, affinity, figma, procreate,
   solidworks, autocad, blender, python, androidstudio, claudecode, cursor, llm.
   "|" adds a small divider. To add a tool that isn't built in, use
   { name: "Rhino", img: "assets/icons/rhino.png" }  (a square app-icon picture). */
const TOOLS = [
  "photoshop", "illustrator", "affinity", "figma", "procreate", "|",
  "solidworks", "autocad", "blender", "|",
  "python", "androidstudio", "claudecode", "cursor", "llm"
];

/* Your digital illustrations, shown on illustration.html (the "other world").
   Empty for now, so that page shows empty frames and "coming soon".
   Add one like this:
   { title: "Chai Stall", img: "assets/illustrations/chai.jpg", note: "Procreate, 2026" },
*/
const ILLUSTRATIONS = [
];

/* Fields for each project
   id        short name, letters/numbers/hyphens only
   group     "industrial" (Product Design), "uiux" (UI/UX Design) or "electronics" (Phygital Lab)
   status    "" for finished, or something like "In progress"
   title     project name
   kind      short label, e.g. "Product Design · Healthcare"
   one       one-sentence summary (shown on cards)
   img       cover image
   doorImg   (optional) a different picture for the world door on the main page
   tags      small labels
   team      e.g. "Group project" or "Solo project" ("" to hide)
   specs     key facts as ["Label", "Value"] pairs
   overview  2-3 sentences that open the case study
   problem   the problem or How-Might-We
   forWhom   who you are designing for            } shown in the highlighted
   why       why you chose this solution          } "1 · Problem & Design Thinking" panel
   process   [["Research", "..."], ["Ideate", "..."], ["Prototype", "..."], ["Test", "..."], ["Refine", "..."]]
   note      a short handwritten note shown beside the title (optional)
   outcome   the final product in one or two sentences   } "2 · Design Process & Final Outcome" panel
   outcomeImg picture of the final product                }
   story     the case study, one block per step:
             { h: "Heading", text: "Paragraph", points: ["bullet", ...], imgs: ["path", ...], cap: "caption under the pictures" }
             every part except h is optional
   links     buttons like ["View full project", "https://..."]
*/
const PROJECTS = [

  /* ---------------------------------------------------------------- MAAThri */
  {
    id: "maathri",
    group: "industrial",
    status: "",
    title: "MAAThri",
    kind: "Product Design · Healthcare",
    one: "A foldable, tilting bed that helps pregnant women in rural India sleep safely on their left side.",
    note: "₹2,000, folds flat, needs no electricity.",
    img: "assets/img/maathri.jpg",
    tags: ["Field research", "CAD", "Service system", "Costing"],
    team: "Group project",
    specs: [
      ["Size", "1900 × 900 × 500 mm"],
      ["Frame", "Mild steel, hollow tube"],
      ["Cost", "≈ ₹2,000 per bed"],
      ["Users", "Mothers, ASHA workers"]
    ],
    overview: "MAAThri, “nurturing the womb, empowering the mother”, is a low-cost bed for pregnant women in rural India. It tilts gently so the mother rests on her left side, the position doctors recommend in late pregnancy. The bed is lent out through the public health system, so one bed can serve many mothers.",
    problem: "How might we help with a sleep support solution for pregnant women in rural areas, so that it improves maternal well-being in low-resource settings?",
    // 1 · Problem & Design Thinking
    forWhom: "Pregnant women in rural India, and the ASHA workers who deliver, set up and collect the bed.",
    why: "Doctors told us side-lying is essential, but pillows slip and ordinary beds stay flat. A controlled tilt solves the medical problem with no electricity and no extra parts. Lending it through ASHA workers makes it affordable for a whole village, not just one family.",
    // 2 · Design Process & Final Outcome  (steps: Research, Ideate, Prototype, Test, Refine; leave out any you didn't do)
    process: [
      ["Research", "Stakeholder map, on-site doctor interviews, a survey, an empathy map and a pregnancy-simulator sleep trial."],
      ["Ideate", "Must/should/could feature priorities, tilt and support sketches, and a system map for lending and reuse."],
      ["Prototype", "CAD model of a mild-steel bed with removable tilt grips, folding hinges and colour-coded legs."],
      ["Test", "Checked every feature against the sleep-trial findings and doctor insights, and costed every part."],
      ["Refine", "Added grip storage inside the frame and colour coding so set-up is always right, and made it fold for transport."]
    ],
    outcome: "A ₹2,000 folding bed (1900 × 900 × 500 mm) that tilts the mother onto her left side, with a lend, return, clean and reuse system run through ASHA workers.",
    outcomeImg: "assets/img/maathri-cad.jpg",
    story: [
      {
        h: "Why the left side matters",
        text: "The inferior vena cava, the body's largest vein, runs along the right side of the spine and carries blood from the lower body back to the heart. When a pregnant woman lies flat on her back, the heavy uterus presses backwards onto this vein and can reduce blood flow to her heart and to the baby. The pressure comes from gravity, so the answer is to change the angle of the body, not to add more pillows.",
        points: [
          "Vena cava sits on the right of the spine; the uterus is a heavy mass in front of it",
          "Compression happens when the uterus falls backwards, not sideways",
          "Side-lying, especially on the left, keeps the weight off the vein"
        ],
        imgs: ["assets/img/cs/maathri-06.jpg", "assets/img/cs/maathri-07.jpg"],
        cap: "Understanding the anatomy first decided the main feature of the bed: a controlled tilt."
      },
      {
        h: "Who is involved",
        text: "A bed for rural mothers is never used by the mother alone. We mapped everyone who would touch it, from the family at home to the health workers who would deliver it and the state department that would pay for it.",
        points: [
          "Primary: pregnant women, ASHA workers, auxiliary nurse midwives",
          "Supporting: family members, Anganwadi workers, ASHA facilitators",
          "System: state health department, self-help groups that could manufacture it, local transport"
        ],
        imgs: ["assets/img/cs/maathri-09.jpg"]
      },
      {
        h: "What we learned in the field",
        text: "Interviews and surveys showed that a medical-looking bed would simply not be used. The product had to fit into how rural homes already sleep, store and clean things.",
        points: [
          "Social: sleep decisions are often made by the husband or mother-in-law, and sleeping spaces are shared",
          "Cultural: chatai, gadda and charpai are the normal beds; floor sleeping is common; bedding is folded away in the day",
          "Hygiene: the product is reused, so it must be washable; sun-drying and wiping are the usual ways to clean",
          "Economic: a community or rental model works better than ownership; it must be durable and low-maintenance"
        ],
        imgs: ["assets/img/cs/maathri-08.jpg"]
      },
      {
        h: "Listening to mothers and doctors",
        text: "We interviewed doctors on site and ran a survey on how women currently support themselves at night: blankets, regular pillows or nothing at all. An empathy map captured what mothers say, think and feel. Doctors confirmed the size of the problem.",
        points: [
          "92% of doctors said side-lying posture is essential",
          "90% see back and pelvic pain as widespread",
          "89% see a need for affordable, modular support",
          "84% said extra pillows don't work, and 76% said floor sleeping makes discomfort worse for rural women"
        ],
        imgs: ["assets/img/cs/maathri-10.jpg", "assets/img/cs/maathri-18.jpg"],
        cap: "Empathy map and doctor insights."
      },
      {
        h: "Living it: a simulated pregnancy sleep trial",
        text: "To feel the problem ourselves, we wore a pregnancy simulator and tried to lie down, sleep and get up from ordinary beds.",
        points: [
          "Flat surfaces failed to support the weight of the belly, which felt unstable",
          "Getting in and out needed a lot of upper-body effort and strained the back and arms",
          "The body naturally rolled to the side for safety; lying flat was hard to tolerate",
          "No edge support meant a constant fear of falling, which stopped natural movement in sleep"
        ],
        imgs: ["assets/img/cs/maathri-16.jpg", "assets/img/cs/maathri-17.jpg"]
      },
      {
        h: "Designing the system around the bed",
        text: "A bed alone doesn't reach a village. We designed the whole journey: the government owns the beds, they are kept at the gram panchayat or health sub-centre, an ASHA worker identifies a mother who needs one, and it is lent to her for a fixed period.",
        points: [
          "Identify, allocate and dispatch through the ASHA worker",
          "Carry it home folded, set it up in minutes, use it through late pregnancy",
          "ASHA checks comfort during visits",
          "Return, clean, check and repair, store, and lend to the next mother"
        ],
        imgs: ["assets/img/cs/maathri-14.jpg", "assets/img/cs/maathri-15.jpg"],
        cap: "System map and the ideal task flow."
      },
      {
        h: "Deciding what matters most",
        text: "All the findings were sorted into must-have, should-have and could-have features so the design stayed simple and affordable.",
        points: [
          "Must: low height and wide base, adjustable backrest (15–30°), handles for standing up, hip and knee support, anti-slip feet, washable cover, non-medical look, tilt to the left",
          "Should: reclined feeding posture, clip-on baby space, compact folding, moisture-resistant core",
          "Could: earthy, homely colours and replaceable modular parts"
        ],
        imgs: ["assets/img/cs/maathri-20.jpg"]
      },
      {
        h: "The design",
        text: "MAAThri is a simple mild-steel bed, 1900 × 900 × 500 mm, made from hollow tubes and a perforated sheet so any small workshop can build it.",
        points: [
          "Safe tilting: taller grips slide onto the three right-side legs, so the bed leans gently and the mother rests on her left",
          "Flexible slanting: the same grips can go on the head or foot legs to raise the upper body or the feet",
          "Easy storage: spare grips live in holes inside the frame, so they never get lost",
          "Colour coding: right-side legs and their grips are dark blue, so an ASHA worker always sets it up correctly",
          "Portable: piano hinges let it fold flat for carrying on a rickshaw",
          "Handles for getting in and out, and space beside it for a baby cradle after birth"
        ],
        imgs: ["assets/img/maathri-cad.jpg", "assets/img/cs/maathri-24.jpg", "assets/img/cs/maathri-29.jpg", "assets/img/cs/maathri-30.jpg"]
      },
      {
        h: "What it costs",
        text: "We costed every part so the bed could realistically be bought by a state health programme.",
        points: [
          "Raw materials (tubes, sheet, brackets): about ₹1,220",
          "Cutting, bending and welding: about ₹420",
          "Paint, fasteners, handling and transport: about ₹310",
          "Total: about ₹1,950, rounded to ₹2,000 per bed"
        ],
        imgs: ["assets/img/cs/maathri-32.jpg"]
      },
      {
        h: "In use, and after",
        text: "After the pregnancy, the bed goes back into the system and is reused by the next mother. It also works beyond pregnancy, for example for recovery or for elderly family members.",
        imgs: ["assets/img/cs/maathri-36.jpg", "assets/img/cs/maathri-37.jpg"]
      }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- GRATEO */
  {
    id: "grateo",
    group: "industrial",
    status: "",
    title: "GRATEO",
    kind: "Product Design · Kitchen",
    one: "A dry fruit slicer that grates in both twist directions, so a short back-and-forth twist replaces tiring full rotations.",
    note: "Twist, grate, collect. No more full 360° turns!",
    img: "assets/img/grateo-wide.jpg",
    tags: ["User study", "Ergonomics", "Mechanism", "Sketching", "3D render"],
    team: "Solo project",
    specs: [
      ["Product", "Hand-held dry fruit slicer"],
      ["Motion", "Short back-and-forth twist"],
      ["Blade", "6 slits, opposite angles"],
      ["Materials", "Food-grade ABS, stainless steel"]
    ],
    overview: "GRATEO is a hand-held dry fruit slicer redesigned around the body. Existing twist slicers only cut in one direction, so people rotate the cap a full 360° again and again, which strains the wrist, elbow and shoulder. GRATEO cuts in both directions, so a short, natural back-and-forth twist does the job. Twist. Done.",
    problem: "Existing hand-held slicers need continuous 360° rotation in one direction. Hard dry fruits resist the blade, so the repeated grip, twist and release cycle concentrates stress on the wrist and pushes force up to the elbow and shoulder.",
    // 1 · Problem & Design Thinking
    forWhom: "Indian households, including elderly users and teens, and small food businesses such as mithai shops, bakeries and cafés that slice dry fruits often.",
    why: "People avoid kitchen tools that take effort, so the fix had to remove effort rather than add features. Making the blade and the inner flaps work in both directions turns a full rotation into a short twist: the product stays familiar, but the strain goes away.",
    // 2 · Design Process & Final Outcome
    process: [
      ["Research", "History of slicing tools, typical and atypical slicing methods, user behaviour, stakeholders, a product teardown, a material study and competitor benchmarking."],
      ["Ideate", "Mapped the mechanism, the hand interaction and body strain, then brainstormed and sketched blade, flap and body ideas."],
      ["Prototype", "Final concept sketches, a 3D model with exploded parts, and renders."],
      ["Test", "Compared the new short twist with the old full rotation: minimal wrist strain, no elbow or shoulder involvement, faster cutting and less fatigue."],
      ["Refine", "Added clearance so the two flaps pass and re-engage smoothly every time the twist changes direction."]
    ],
    outcome: "GRATEO: a compact slicer with six opposite-angled blade slits and two opposing flaps, so it grates on both the forward and the return twist and collects the slices in a clear container. Twist → Grate → Collect.",
    outcomeImg: "assets/img/cs/grateo-19.jpg",
    story: [
      {
        h: "How people slice dry fruits today",
        text: "I started by tracing how slicing tools evolved, then looked at the conventional and improvised ways people actually cut dry fruits at home, including unsafe ones.",
        points: [
          "Early: basic knives, fully dependent on the user's skill and control",
          "Mid: graters and slicers, more consistent with less manual effort",
          "Late: rotary and press-based hand-held slicers that amplify force",
          "Now: compact multi-function products that combine storage, slicing and safety"
        ],
        imgs: ["assets/img/cs/grateo-02.jpg", "assets/img/cs/grateo-03.jpg"],
        cap: "History of slicing tools, and a map of typical and atypical slicing methods."
      },
      {
        h: "What users actually do",
        points: [
          "Most people prefer eating dry fruits directly rather than preparing them",
          "Dry fruits are often broken by hand instead of sliced",
          "Tools come out only for cooking or garnishing",
          "People avoid tools that take effort or are hard to clean",
          "Primary users: Indian households, elderly users, children and teens",
          "Secondary users: mithai shop owners, bakeries and cafés"
        ],
        imgs: ["assets/img/cs/grateo-04.jpg"]
      },
      {
        h: "Taking an existing slicer apart",
        big: true,
        text: "I took apart a typical twist slicer to understand every part and how people use and clean it.",
        points: [
          "Parts: collector lid, dry fruit loading chamber, stainless steel cutting blade, body, O-ring lock and twisting grip cap",
          "Use: put the dry fruits in, place the top grip, rotate",
          "Cleaning: open the O-ring (only some models allow this), then open the main body"
        ],
        imgs: ["assets/img/cs/grateo-05.jpg", "assets/img/cs/grateo-07.jpg"]
      },
      {
        h: "Materials",
        points: [
          "Food-grade ABS body: safe for food contact, easy to mould into complex shapes in any colour, with good impact, heat and abrasion resistance",
          "A transparent container shows how many slices have collected without opening it",
          "The round form seals completely, so no pieces escape",
          "Stainless steel cross blade: with at least 10% chromium, it forms a protective layer that resists rust and heals itself when scratched"
        ],
        imgs: ["assets/img/cs/grateo-06.jpg"]
      },
      {
        h: "Competitive benchmarking",
        text: "I compared knives, graters, twist slicers, lever slicers and choppers on ease of use, effort, output consistency, safety, cleaning and portability.",
        points: [
          "Knives are flexible and portable but inconsistent and unsafe",
          "Graters give consistent output but are hard to clean",
          "Twist slicers are safe and portable but need a lot of effort",
          "Lever slicers and choppers are easy to use but bulky or hard to clean",
          "Every product trades effort against control, which left room for a balanced solution"
        ],
        imgs: ["assets/img/cs/grateo-08.jpg"]
      },
      {
        h: "How the mechanism works",
        big: true,
        points: [
          "Dry fruits sit in the chamber where the blades attach",
          "A flap inside the body holds the nuts so they don't spin with the cap",
          "The user twists the upper grip a full 360° in one direction",
          "Cross blades rotate against the stationary dry fruits and cut them into fine pieces"
        ],
        imgs: ["assets/img/cs/grateo-09.jpg"]
      },
      {
        h: "Interaction and body strain",
        big: true,
        text: "Watching people use the slicer showed where the effort really goes. The motion breaks into a cycle that repeats until the fruit is cut: grip, twist, release, reposition, repeat.",
        points: [
          "Continuous rotation creates localised stress on the wrist joint",
          "Hard dry fruits resist the blade, pushing force up to the elbow and shoulder",
          "The single-direction motion means half of every hand movement is wasted"
        ],
        imgs: ["assets/img/cs/grateo-11.jpg", "assets/img/cs/grateo-10.jpg"]
      },
      {
        h: "Pain points and design brief",
        points: [
          "Pain points: repetitive strain, wrist fatigue, discomfort and an interrupted workflow",
          "Opportunity: redesign the interaction to cut strain and repetitive motion",
          "Opportunity: improve the mechanism so the hand moves naturally",
          "Opportunity: improve the blade so it cuts faster"
        ],
        text: "Brief: redesign the hand-held dry fruit slicer around its core ergonomic failure, so cutting motion is shared by both hands equally and the strain of repeated grip, twist and release cycles is removed.",
        imgs: ["assets/img/cs/grateo-12.jpg"]
      },
      {
        h: "Brainstorming and ideation",
        big: true,
        text: "I sketched many body forms, then explored blade, flap and lid details until the bi-directional idea took shape.",
        imgs: ["assets/img/cs/grateo-13.jpg", "assets/img/cs/grateo-14.jpg"]
      },
      {
        h: "Final concept",
        big: true,
        text: "The final concept keeps the familiar stacked form (grip cap, blade, body and container) and changes how it moves.",
        imgs: ["assets/img/cs/grateo-16.jpg"]
      },
      {
        h: "Key design innovations",
        big: true,
        points: [
          "Blade: the old single-direction blade needs full rotation; GRATEO's six slits with opposite angles cut in both directions",
          "Flaps: one flap only grips in one direction; two opposite flaps grip in both twist directions",
          "Clearance: designed gaps let the flaps pass and re-engage smoothly when the twist reverses",
          "Motion: a short back-and-forth twist replaces full rotation"
        ],
        text: "Impact: minimal wrist strain, no elbow or shoulder involvement, faster cutting and less fatigue.",
        imgs: ["assets/img/cs/grateo-17-parts.jpg", "assets/img/cs/grateo-18.jpg"],
        cap: "Exploded view: grip cap, collector, two-way blade, body with two flaps, and twist base."
      },
      {
        h: "The final product",
        big: true,
        text: "Twist → Grate → Collect.",
        imgs: ["assets/img/cs/grateo-19.jpg", "assets/img/cs/grateo-20.jpg", "assets/img/grateo.jpg"]
      }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- Posture */
  {
    id: "posture",
    group: "industrial",
    status: "",
    title: "Posture Ergonomics",
    kind: "Product Design · Ergonomics",
    one: "An add-on back support that improves posture on the existing Learning Commons chairs.",
    note: "We did not replace a single chair. We gave them a back.",
    img: "assets/img/posture-banner.jpg",
    tags: ["Posture study", "Anthropometry", "Prototype"],
    team: "Group project",
    specs: [
      ["Data", "5th–95th percentile"],
      ["Method", "Marker-based posture readings"],
      ["Approach", "Add-on, not a redesign"]
    ],
    overview: "Students sit on the Learning Commons chairs for hours, but the chairs give almost no support to the lower back. Replacing every chair wasn't possible, so we designed a back support that attaches to the existing chair and fixes the posture problem.",
    problem: "Students slouch on chairs that give no lumbar support. Could a simple add-on fix that without replacing the chairs?",
    // 1 · Problem & Design Thinking
    forWhom: "Students who sit for hours on the Learning Commons chairs.",
    why: "Replacing every chair wasn't practical. An add-on support fixes the missing lumbar support for a fraction of the cost and works on the chairs that already exist.",
    // 2 · Design Process & Final Outcome  (steps: Research, Ideate, Prototype, Test, Refine; leave out any you didn't do)
    process: [
      ["Research", "Ergonomics study, posture observation across campus, marker-based posture readings and Indian anthropometric data."],
      ["Ideate", "Sketches of detachable back supports sized for the 5th–95th percentile range."],
      ["Prototype", "Hands-on prototypes through material exploration and form testing."],
      ["Test", "Tested on the real chair: better posture, less slouching and better back alignment."],
      ["Refine", "Adjusted the form from comfort feedback and extended the support up the whole back."]
    ],
    outcome: "An attachable, curved back support with cushioning that follows the spine, made for the existing Learning Commons chair.",
    outcomeImg: "assets/img/posture.jpg",
    story: [
      {
        h: "What makes a chair ergonomic",
        text: "Good posture on a chair depends on four things: lumbar support, the right seat height, enough seat depth and a supportive backrest. Together they keep the spine aligned and prevent fatigue and long-term pain.",
        imgs: ["assets/img/cs/posture-03.jpg"]
      },
      {
        h: "Observing how people sit",
        text: "We observed students in different seating places across campus.",
        points: [
          "Slouching was the most common posture",
          "Necks pushed forward towards screens",
          "Weight unevenly spread across the seat",
          "Back support, where it existed, was rarely used"
        ],
        imgs: ["assets/img/cs/posture-04.jpg"]
      },
      {
        h: "The Learning Commons chair",
        text: "We chose the Learning Commons chair because it is used so widely. It gives minimal lower back support, pushes users into a slouch, and its material isn't comfortable for long sitting.",
        imgs: ["assets/img/cs/posture-05.jpg"]
      },
      {
        h: "Posture readings",
        text: "We placed visual markers on the body and photographed students while they worked, to read the angles of the spine, arms and legs.",
        points: [
          "Too much curvature in the lower spine",
          "No lumbar support, leading to slouching",
          "Arms placed badly because the table height didn't match",
          "Legs in unnatural positions, without proper grounding"
        ],
        imgs: ["assets/img/posture-readings.jpg"]
      },
      {
        h: "Using Indian body data",
        text: "We used Indian anthropometric data to size the support, taking the range from the 5th percentile female to the 95th percentile male for the lower back. The lower lumbar region became the key area of intervention, and the support was shaped as an arc that follows the natural curve of the spine.",
        imgs: ["assets/img/cs/posture-07.jpg"]
      },
      {
        h: "Concepts and prototype",
        text: "We explored several detachable supports in sketches, then built and tested them with real material and comfort feedback.",
        points: [
          "Attachable to the existing chair, without changing it",
          "Flexible structure that adapts to the chair",
          "Focused support for the lower back",
          "Lightweight and quick to attach"
        ],
        imgs: ["assets/img/cs/posture-08.jpg", "assets/img/cs/posture-09.jpg"]
      },
      {
        h: "Final design",
        text: "The final support extends the backrest all the way up, with enough cushioning to rest the back and a curve that follows the spine. Tested in real use, it improved sitting posture, reduced slouching and gave better back alignment.",
        imgs: ["assets/img/posture.jpg"]
      }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- Budget Buddy */
  {
    id: "budgetbuddy",
    group: "uiux",
    status: "",
    title: "Budget Buddy",
    kind: "UI/UX · Mobile app",
    one: "A money tracker for students that logs UPI payments automatically and remembers who owes you.",
    note: "Buddy talks back in Hinglish too :)",
    img: "assets/img/budgetbuddy-dark.jpg",
    doorImg: "assets/img/budgetbuddy-door.jpg",     // picture on the UI/UX world door (your real phone screen)
    tags: ["UX research", "App design", "React Native"],
    team: "Solo project",
    specs: [
      ["Survey", "44 students"],
      ["Interviews", "4"],
      ["Competitors", "6 apps"],
      ["SMS parser", "31 / 31 tests pass"]
    ],
    overview: "Budget Buddy is a friendly money tracker that does the remembering for students. It reads bank payment SMS on the phone, turns them into expenses with one tap, shows how much budget is left, and keeps track of money lent to friends. I researched, designed and built it myself, and it runs on Android.",
    problem: "“I only know I am overspending after my account balance drops.” Students track money by looking back at bank history, not ahead.",
    // 1 · Problem & Design Thinking
    forWhom: "College students on a monthly allowance (hostellers, PG residents and day scholars) who pay almost everything by UPI.",
    why: "Students already get a bank SMS for every UPI payment, but nobody reads them. Turning those SMS into one-tap expenses removes manual logging, the main reason people give up on budgeting apps. And none of 6 competitor apps tracked money lent to friends.",
    // 2 · Design Process & Final Outcome  (steps: Research, Ideate, Prototype, Test, Refine; leave out any you didn't do)
    process: [
      ["Research", "Literature review, a survey of 44 students, 4 interviews, affinity mapping and 6 competitor apps."],
      ["Ideate", "UX canvas, 3 personas, card sorting into must/should/could, and user flows."],
      ["Prototype", "Two wireframe rounds, then a working Android app in React Native with a Kotlin SMS module."],
      ["Test", "16 Android test builds on a real phone; the SMS parser passes 31 of 31 test messages."],
      ["Refine", "Swapped OTP for email and Google sign-in, made “money left” the main number, and added Buddy for first-time users."]
    ],
    outcome: "A working Android app: automatic UPI tracking with Accept or Deny, a money-left dashboard, a lend tracker, savings goals, and Buddy, who answers in English and Hinglish.",
    outcomeImg: "assets/img/cs/budgetbuddy-23.jpg",
    // Clickable app prototype shown at the end of the case study.
    // Each screen has tap areas ("hot") in % of the screen: x, y, width, height, and which screen it opens ("to").
    prototype: {
      title: "Try the app prototype",
      note: "Tap around the real screens: the bell, the Buddy face, the tabs and the close button all work.",
      link: ["Download the APK on GitHub", "https://github.com/aherihalder-wq/budget-buddy"],
      screens: [
        { id: "dashboard", name: "Dashboard", img: "assets/img/proto/dashboard.jpg", hot: [
          { x: 85, y: 2, w: 13, h: 6, to: "notifications", label: "Notifications" },
          { x: 3, y: 81, w: 15, h: 7, to: "buddy", label: "Ask Buddy" },
          { x: 55, y: 91, w: 21, h: 8, to: "analytics", label: "Analytics" } ] },
        { id: "buddy", name: "Buddy", img: "assets/img/proto/buddy.jpg", hot: [
          { x: 86, y: 41, w: 12, h: 6, to: "dashboard", label: "Close Buddy" } ] },
        { id: "analytics", name: "Analytics", img: "assets/img/proto/analytics.jpg", hot: [
          { x: 2, y: 91, w: 24, h: 8, to: "dashboard", label: "Dashboard" },
          { x: 85, y: 1, w: 13, h: 6, to: "notifications", label: "Notifications" },
          { x: 2, y: 76, w: 16, h: 8, to: "buddy", label: "Ask Buddy" } ] },
        { id: "notifications", name: "Notifications", img: "assets/img/proto/notifications.jpg", hot: [
          { x: 2, y: 1, w: 14, h: 6, to: "dashboard", label: "Back" },
          { x: 85, y: 1, w: 13, h: 6, to: "dashboard", label: "Back" },
          { x: 2, y: 89, w: 16, h: 9, to: "buddy", label: "Ask Buddy" } ] }
      ]
    },
    story: [
      {
        h: "The problem in numbers",
        text: "A survey of 44 students showed that money slips away in small UPI payments that nobody writes down.",
        points: [
          "55% only check their bank or UPI history",
          "59% overspend on non-essentials, and 52% spend the most on food",
          "82% go over their budget at least once a month",
          "Only 4.5% use a budgeting app"
        ],
        imgs: ["assets/img/cs/budgetbuddy-03.jpg", "assets/img/cs/budgetbuddy-10.jpg"]
      },
      {
        h: "Mapping the whole problem",
        text: "Before drawing any screen, I mapped problems, users, motives, fears, alternatives and solutions on one UX canvas. The biggest fears were running out of money before month-end, privacy risks from reading SMS, complex setup, and the awkwardness of asking friends to repay.",
        imgs: ["assets/img/cs/budgetbuddy-05.jpg"]
      },
      {
        h: "Listening first",
        text: "Five research papers on student money habits, UPI use and why people stop logging expenses, then interviews with four students aged 19 to 22: a hosteller, a day scholar, an intern and a student who lends money often.",
        points: [
          "“I remember big expenses but forget tea, snacks and cab payments.”",
          "“I check bank history instead of using budgeting apps.”",
          "“Sometimes I lend money to friends and completely forget about it.”"
        ],
        imgs: ["assets/img/cs/budgetbuddy-08.jpg", "assets/img/cs/budgetbuddy-11.jpg"],
        cap: "What students told us, and the features they rated highest (77% would use an app like this)."
      },
      {
        h: "Making sense of it",
        text: "Research notes were grouped by affinity mapping into five clusters, which became five insights.",
        points: [
          "Students prefer low-effort or automatic tracking over manual logging",
          "They need simple visual guidance to stay within a monthly budget",
          "They want goal-based saving, not just expense tracking",
          "They need clear spending insights and timely reminders before overspending",
          "Existing budgeting apps feel complex and aren't made for students"
        ],
        imgs: ["assets/img/cs/budgetbuddy-12.jpg", "assets/img/cs/budgetbuddy-13.jpg"]
      },
      {
        h: "From insight to design decision",
        text: "Every feature answers something students said.",
        points: [
          "Manual logging gets forgotten → bank SMS detected automatically; the student taps Accept or Deny",
          "Overspending is noticed too late → the dashboard leads with money left, plus an alert at 80%",
          "Lent money is forgotten → a lend tracker with reminders",
          "Saving needs a target → savings goals with progress",
          "Existing apps feel complex → calm design and Buddy, a helper who speaks English and Hinglish"
        ],
        imgs: ["assets/img/cs/budgetbuddy-14.jpg"]
      },
      {
        h: "The gap in the market",
        text: "I compared six money apps (Walnut, Money Manager, Monefy, Wallet by BudgetBakers, Ivy Wallet and Fold Money) feature by feature. None of them let students track money lent to friends.",
        imgs: ["assets/img/cs/budgetbuddy-15.jpg", "assets/img/cs/budgetbuddy-16.jpg"]
      },
      {
        h: "Who it's for",
        text: "Three personas guided every screen: Rohit, a hosteller on a fixed allowance who forgets small daily expenses; Riya, who shares a PG and juggles rent and several payment apps; and Karan, who commutes from home on pocket money and spends heavily on food delivery and outings. Card sorting then split features into must-have, should-have and could-have.",
        imgs: ["assets/img/cs/budgetbuddy-17.jpg", "assets/img/cs/budgetbuddy-18.jpg"]
      },
      {
        h: "Flows and iterations",
        text: "I mapped sign-up, SMS permission, budget setup and the overspending path, then designed in three rounds.",
        points: [
          "Round 1 wireframes: OTP login and a busy dashboard with too many widgets",
          "Round 2: one number leads, money left, with shorter onboarding and a calmer dashboard",
          "Final build: email and Google sign-in, a calm violet theme, and Buddy to guide first-time users"
        ],
        imgs: ["assets/img/cs/budgetbuddy-20.jpg", "assets/img/cs/budgetbuddy-21.jpg", "assets/img/cs/budgetbuddy-22.jpg"]
      },
      {
        h: "The finished app",
        text: "A payment SMS arrives, the amount and merchant are spotted, a notification appears, and the student taps Accept or Deny. The budget left updates instantly. Buddy answers questions like “kitna bacha?” with real numbers and can log “spent 50 on tea” in one line.",
        points: [
          "Dashboard, analytics with a monthly PDF report, sorted notifications",
          "Lend tracker, savings goals, friendly reminders at most once a day",
          "10 currencies, custom month start, dark mode and app lock"
        ],
        imgs: ["assets/img/cs/budgetbuddy-23.jpg", "assets/img/cs/budgetbuddy-24.jpg", "assets/img/budgetbuddy-phone.jpg"]
      },
      {
        h: "Building it for real",
        text: "The app is one TypeScript codebase in React Native and Expo, with a Kotlin module for reading SMS, on-phone storage and Firebase sign-in and backup. Testing on a real phone surfaced problems the preview never showed.",
        points: [
          "Release build crashed at start: fixed build settings that removed background-task code",
          "SMS permission was blocked: installed over USB with permission granted",
          "Bank SMS not detected: rewrote the parser until 31 of 31 test messages passed",
          "Private by design: no account means data never leaves the phone, and only bank payment SMS are read"
        ],
        imgs: ["assets/img/cs/budgetbuddy-26.jpg", "assets/img/cs/budgetbuddy-27.jpg", "assets/img/cs/budgetbuddy-28.jpg"]
      },
      {
        h: "What I learned, and what's next",
        points: [
          "Automation needs a human check: Accept and Deny made SMS tracking feel trustworthy, not creepy",
          "Test on a real phone early: the hardest problems only appeared on a device",
          "Platform rules shape design: Android's SMS rules decided how the app can be installed",
          "Next: a Google Play closed test with 12 testers, more banks' SMS formats, and shared budgets for roommates"
        ],
        imgs: ["assets/img/cs/budgetbuddy-30.jpg", "assets/img/cs/budgetbuddy-31.jpg"]
      }
    ],
    links: [
      ["Code and APK on GitHub", "https://github.com/aherihalder-wq/budget-buddy"]
    ]
  },

  /* ---------------------------------------------------------------- Kestrowe Roofing */
  {
    id: "kestrowe",
    group: "uiux",
    status: "",
    title: "Kestrowe Roofing",
    kind: "UI/UX · Brand and mobile website",
    one: "A roofing website that gets a homeowner with a leaking ceiling to a phone call, and everyone else to a free quote.",
    note: "Concept project for a fictional client.",
    img: "assets/img/kestrowe.jpg",
    doorImg: "assets/img/kestrowe-door.jpg",
    // Case study masthead: the K mark (redrawn from the logo), where the business is, and a summary row
    mark: '<svg viewBox="0 0 567 412"><path d="M0 0h99v150L0 232z"/><path d="M332 0h152L0 408V279z"/><path d="M310 195l257 217H414L232 258z"/></svg>',
    place: "Roofing · Hamilton and Niagara, Ontario",
    meta: [["Role", "Solo brand and UX designer"], ["Platform", "Mobile web"], ["Tools", "Figma, Procreate"], ["Deliverables", "Logo, colour system, mobile homepage, quote flow"]],
    tags: ["Brand identity", "Mobile web", "User flows"],
    team: "Solo project",
    specs: [
      ["Visitor types", "3"],
      ["Quote flow", "3 steps"],
      ["Homepage versions", "3"],
      ["Type", "Concept project"]
    ],
    overview: "Kestrowe is a fictional family-run roofing company in Hamilton and Niagara, Ontario. Working from a written brief, I designed its logo, colours, mobile homepage and free-quote flow. The site has one job: help people who need to trust a roofer quickly to call or ask for a quote.",
    problem: "Three people land on the same page: one has water coming through the ceiling, one is comparing quotes, and one needs proof of insurance. How can one homepage give each of them the right next step?",
    // 1 · Problem & Design Thinking
    forWhom: "A homeowner with an active leak, a homeowner planning a new roof, and a property manager who checks licence and insurance before booking.",
    why: "These visitors arrive with different levels of urgency, so one shared journey would slow someone down. Emergencies get a call button, planners get a short quote form, and managers can ask for the insurance certificate or book an inspection.",
    // 2 · Design Process & Final Outcome
    process: [
      ["Research", "Broke down the brief into the business, its services, trust factors and three visitor types."],
      ["Ideate", "Compared each visitor's priority, concern and main action, then mapped their journeys and the site structure."],
      ["Prototype", "Two homepage wireframes, five logo sketches, then the final brand and screens in Figma."],
      ["Refine", "Moved urgent help and trust higher up, added an emergency path to the form, and designed an error state."]
    ],
    outcome: "A simple brand, a mobile homepage and a three-step quote flow, with an emergency path that puts a call button before the form.",
    outcomeImg: "assets/img/kestrowe.jpg",
    // Looping animation shown right after the two panels
    video: {
      title: "The quote flow in motion",
      note: "From the homepage to the confirmation, then the emergency path for an active leak.",
      src: "assets/video/kestrowe-flow.mp4",
      poster: "assets/img/kestrowe-flow-poster.jpg"
    },
    // Clickable prototype. "scroll: true" lets a long screen scroll inside the phone.
    prototype: {
      title: "Try the quote flow",
      note: "Scroll the homepage, tap Get a free quote, then try both Roof replacement and Active leak.",
      screens: [
        { id: "home", name: "Homepage", scroll: true, img: "assets/img/proto/kestrowe-home.jpg", hot: [
          { x: 7.5, y: 16.2, w: 83.9, h: 2.0, to: "service", label: "Get a free quote" },
          { x: 7.5, y: 86.6, w: 84.2, h: 2.0, to: "service", label: "Get a free quote" },
          { x: 51.6, y: 95.1, w: 42.8, h: 3.2, to: "service", label: "Get a free quote" } ] },
        { id: "service", name: "Choose a service", scroll: true, img: "assets/img/proto/kestrowe-service.jpg", hot: [
          { x: 7.5, y: 31.7, w: 84.3, h: 4.7, to: "selected", label: "Roof replacement" },
          { x: 7.5, y: 67.0, w: 84.3, h: 4.7, to: "emergency", label: "Active leak" },
          { x: 5.7, y: 8.7, w: 28.5, h: 3.3, to: "home", label: "Homepage" } ] },
        { id: "selected", name: "Service selected", scroll: true, img: "assets/img/proto/kestrowe-selected.jpg", hot: [
          { x: 8.0, y: 85.8, w: 84.2, h: 4.7, to: "details", label: "Continue" },
          { x: 7.5, y: 66.9, w: 84.3, h: 4.7, to: "emergency", label: "Active leak" },
          { x: 5.7, y: 7.2, w: 28.5, h: 3.3, to: "home", label: "Homepage" } ] },
        { id: "emergency", name: "Emergency", scroll: true, img: "assets/img/proto/kestrowe-emergency.jpg", hot: [
          { x: 8.1, y: 81.1, w: 84.1, h: 4.7, to: "service", label: "Back to services" },
          { x: 8.1, y: 86.6, w: 84.1, h: 4.7, to: "details", label: "Continue" } ] },
        { id: "details", name: "Your details", scroll: true, img: "assets/img/proto/kestrowe-details.jpg", hot: [
          { x: 7.3, y: 83.9, w: 84.1, h: 3.8, to: "review", label: "Continue" },
          { x: 7.3, y: 88.7, w: 84.1, h: 3.8, to: "selected", label: "Back" } ] },
        { id: "review", name: "Review", scroll: true, img: "assets/img/proto/kestrowe-review.jpg", hot: [
          { x: 7.2, y: 84.7, w: 84.2, h: 3.6, to: "confirmation", label: "Submit request" },
          { x: 7.2, y: 89.3, w: 84.2, h: 3.6, to: "details", label: "Back" } ] },
        { id: "confirmation", name: "Confirmation", scroll: true, img: "assets/img/proto/kestrowe-confirmation.jpg", hot: [
          { x: 7.6, y: 89.4, w: 84.1, h: 4.6, to: "home", label: "Back to homepage" } ] }
      ]
    },
    story: [
      {
        h: "Three visitors, one page",
        text: "The brief described three situations. I put them side by side to see what each person needs first, and that table became the plan for the homepage.",
        points: [
          "Emergency: needs speed, worries about damage, wants to call",
          "Planning: needs confidence, worries about price and quality, wants a quote",
          "Property manager: needs verification, worries about liability, wants to book an inspection"
        ],
        imgs: ["assets/img/cs/kestrowe-table.jpg"]
      },
      {
        h: "Mapping the journeys",
        text: "I followed each visitor from arriving on the site to getting an answer. I also listed what could make the site fail them: a hidden phone number, too much text before the main action, unclear insurance proof and a long form.",
        imgs: ["assets/img/cs/kestrowe-journey.jpg"]
      },
      {
        h: "From wireframe to homepage",
        text: "The first wireframe mostly served someone planning a new roof. The second gave the other two visitors a way in.",
        points: [
          "The headline now speaks to both damage and new roofs",
          "The emergency button shows 24/7 and has space for the phone number",
          "Insurance certificate and inspection links were added for property managers",
          "Reviews, warranty and a fixed Call and Quote bar were added"
        ],
        imgs: ["assets/img/cs/kestrowe-wireframes.jpg"],
        cap: "First wireframe, second wireframe and final homepage."
      },
      {
        h: "Drawing the logo",
        text: "I sketched roofs, a bird and a letter K in Procreate. The K was the simplest, and its two slanted strokes already look like the slopes of a roof. I redrew it in Figma with even strokes and gaps.",
        imgs: ["assets/img/cs/kestrowe-logo-sketches.jpg", "assets/img/cs/kestrowe-logo.jpg"],
        big: true
      },
      {
        h: "A colour for every job",
        text: "Slate and copper give the brand a solid, warm feel. Red is kept for emergencies and form errors, so it always means “look here now”. The type is Inter throughout.",
        imgs: ["assets/img/cs/kestrowe-palette.jpg"]
      },
      {
        h: "The homepage",
        text: "Both main actions appear near the top, followed by licence, warranty and inspection details. Services, the company story and reviews come after that for people who are still comparing.",
        imgs: ["assets/img/cs/kestrowe-homepage.jpg"]
      },
      {
        h: "Asking for a quote",
        text: "The form asks for a service, a few details and a final check. Every step has a way back, and the confirmation screen explains what happens next.",
        imgs: ["assets/img/cs/kestrowe-flow.jpg"]
      },
      {
        h: "When it can't wait",
        tone: "alert",
        text: "Someone with an active leak shouldn't have to fill in a form. Choosing that option brings up a large call button straight away. They can still continue with a quote if it isn't urgent.",
        imgs: ["assets/img/cs/kestrowe-emergency.jpg"]
      },
      {
        h: "When something goes wrong",
        text: "If the postal code isn't valid, the field turns red and a short message says what to fix.",
        imgs: ["assets/img/cs/kestrowe-error.jpg"]
      },
      {
        h: "What's next",
        points: [
          "Next: test the flow with homeowners, since the visitor types came from the brief and not from interviews",
          "Fictional client: the reviews are samples and the photos are placeholders"
        ]
      }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- First Five Minutes */
  {
    id: "firstfive",
    group: "uiux",
    status: "In progress",
    title: "First Five Minutes",
    kind: "UI/UX · Service",
    one: "Helping untrained bystanders take the right first steps in a public cardiac emergency.",
    note: "Still in progress: wireframes are next.",
    img: "assets/img/firstfive.jpg",
    tags: ["Research", "Personas", "Journey mapping", "IA"],
    team: "Solo project",
    specs: [
      ["Critical window", "4–6 minutes"],
      ["Personas", "4"],
      ["Insights", "7"],
      ["Stage", "Research and concept"]
    ],
    overview: "When someone collapses in a street, a station or a market, the first five minutes decide whether they survive. Ambulances usually arrive later, and the people nearby rarely act. This project is designing a service, an app and a public first-aid pod, that helps an untrained bystander do the right thing in those minutes.",
    problem: "How might we empower untrained bystanders to take correct first-aid action during the critical first five minutes?",
    // 1 · Problem & Design Thinking
    forWhom: "Untrained bystanders in public places: students, office workers, parents and street vendors with basic phones.",
    why: "People don't freeze because they don't care. They freeze because they don't know what to do and fear doing it wrong. Step-by-step guidance in the moment, plus a public first-aid pod that works even without the app, gives anyone the confidence to act inside the survival window.",
    // 2 · Design Process & Final Outcome  (steps: Research, Ideate, Prototype, Test, Refine; leave out any you didn't do)
    process: [
      ["Research", "CPR survival window, why bystanders hesitate, the Good Samaritan Law, and 7 insights."],
      ["Ideate", "4 personas, a minute-by-minute journey map, a point of view, app information architecture and the 3-layer Pod."],
      ["Prototype", "Next: wireframes for the emergency flow and a physical pod prototype."]
    ],
    outcome: "In progress: a defined service concept (an emergency guidance app and a public first-aid Pod) ready for wireframing and prototyping.",
    outcomeImg: "assets/img/cs/firstfive-19.jpg",
    story: [
      {
        h: "Choosing the emergency",
        text: "I first looked at many kinds of public emergencies (road accidents, sudden collapse, violence, safety, natural disasters) and the places they happen, then focused on sudden cardiac arrest, where bystander action matters most.",
        imgs: ["assets/img/cs/firstfive-04.jpg"]
      },
      {
        h: "The survival window",
        text: "Treatment for cardiac arrest has to start right away. Brain damage can begin after about four minutes without oxygen, and survival drops sharply after eight to ten minutes without CPR.",
        points: [
          "CPR should start within 4–6 minutes of collapse",
          "Immediate CPR can double or triple the chance of survival",
          "Advanced life support should follow within 10–12 minutes, but ambulances often arrive after the window"
        ],
        imgs: ["assets/img/cs/firstfive-05.jpg"]
      },
      {
        h: "Why people hesitate",
        text: "People don't stay back because they don't care. They stay back because they are afraid of doing something wrong.",
        points: [
          "Fear of causing more harm",
          "Legal and procedural hassles",
          "Safety and hygiene concerns",
          "The bystander effect: everyone waits for someone else",
          "No training and no confidence"
        ],
        imgs: ["assets/img/cs/firstfive-06.jpg", "assets/img/cs/firstfive-07.jpg"],
        cap: "India's Good Samaritan Law (Section 134A of the Motor Vehicles Act) protects people who help, but few know about it."
      },
      {
        h: "Seven insights",
        points: [
          "People hesitate not because they don't care, but because they are afraid of doing something wrong",
          "The first responder is almost always an untrained civilian",
          "The survival gap lies between collapse and ambulance arrival",
          "People need real-time guidance in the moment, not prior training",
          "Fear of legal or social consequences is stronger than the instinct to help",
          "Most bystanders try to call an ambulance first, but lack clarity on how to assess the person",
          "In the first moments, bystanders try basic help but lack structured guidance, leading to confusion and delay"
        ],
        imgs: ["assets/img/cs/firstfive-09.jpg", "assets/img/cs/firstfive-10.jpg"]
      },
      {
        h: "Four people in the crowd",
        text: "Personas cover very different bystanders: Rohan, a 21-year-old design student at a metro station; Bhavya, 25, in an office canteen; Bhairavi, 42, a marketing manager walking with her daughter; and Ramesh, 45, a street vendor with a basic phone who mainly calls.",
        imgs: ["assets/img/firstfive-persona.jpg", "assets/img/cs/firstfive-12.jpg", "assets/img/cs/firstfive-13.jpg", "assets/img/cs/firstfive-14.jpg"]
      },
      {
        h: "The journey, minute by minute",
        text: "A journey map follows Rohan from witnessing the collapse through panic, deciding, seeking help and using the app until help arrives, tracking his actions, thoughts, emotions and stress at each step.",
        imgs: ["assets/img/firstfive.jpg"]
      },
      {
        h: "Point of view",
        text: "Haygriv, a 21-year-old design student, needs a way to know exactly what to do instantly during a public medical emergency, because panic and the fear of doing something wrong cause him to freeze and take no action.",
        imgs: ["assets/img/cs/firstfive-17.jpg"]
      },
      {
        h: "App structure",
        text: "The information architecture keeps the emergency path one tap from home: Emergency → what you can see → symptoms → first aid → pod → help arriving → “you did great”. Signing up is a gentle nudge after the emergency, never a barrier before it.",
        imgs: ["assets/img/cs/firstfive-18.jpg"]
      },
      {
        h: "The Pod",
        text: "Pods are public first-aid boxes, like AED boxes but made affordable and suited to India, with three layers so they work for everyone.",
        points: [
          "Layer 1, mechanical: a simple pull latch that anyone can open, no technology needed",
          "Layer 2, accountability: opening it sends an automatic SMS with time and location, over a basic network",
          "Layer 3, digital (optional): app users get notified and build a “lives saved” profile"
        ],
        imgs: ["assets/img/cs/firstfive-19.jpg", "assets/img/cs/firstfive-20.jpg"]
      },
      {
        h: "Next steps",
        text: "The research and concept are done. Next: wireframes and screens for the emergency flow, and a physical prototype of the pod."
      }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- The Indian Jhamela */
  {
    id: "jhamela",
    group: "electronics",
    status: "",
    title: "The Indian Jhamela",
    kind: "Interactive game · ESP32",
    one: "A board game about everyday Indian chaos, run by a tap-card station that hands out tasks.",
    note: "103 tasks of pure chaos. Tap a card and good luck!",
    img: "assets/img/jhamela-poster.jpg",
    tags: ["ESP32", "NFC", "Illustration", "Game design"],
    team: "",
    specs: [
      ["Board", "6 magnetic sections"],
      ["Controller", "ESP32 + 3.5\" TFT"],
      ["Input", "PN532 NFC cards"],
      ["Tasks", "103"]
    ],
    overview: "The Indian Jhamela is a hybrid board game inspired by the daily hustle of Indian life: traffic, detours, chaos and the people around us. Players move around a hexagonal board, tap cards on an electronic Tap Station to get funny tasks, mess with each other's progress, and try to finish with the fewest steps.",
    problem: "How can a board game turn the humour and unpredictability of everyday Indian life into its actual mechanics, not just its decoration?",
    // 1 · Problem & Design Thinking
    forWhom: "Friends and families who play board games together, and anyone who knows the everyday Indian “jhamela”.",
    why: "We wanted Indian culture inside the rules, not only in the artwork. A Tap Station gives every turn a surprise task, lets players pass tasks to each other and keeps score automatically, which a printed board alone can't do.",
    // 2 · Design Process & Final Outcome  (steps: Research, Ideate, Prototype, Test, Refine; leave out any you didn't do)
    process: [
      ["Research", "Everyday Indian situations, and how board games create social interaction and replay value."],
      ["Ideate", "Rules built on “fewest steps wins”, special cards, and sketch iterations of the Tap Station form."],
      ["Prototype", "Built the Tap Station with an ESP32, a TFT screen and an NFC reader; hand-drew and digitised the board and cards."],
      ["Refine", "Simplified the Tap Station from bulky forms to one compact angled housing with an inclined screen and tap area."]
    ],
    outcome: "A playable hybrid board game: a 6-part magnetic board, tokens, NFC cards and a working Tap Station with 103 tasks.",
    outcomeImg: "assets/img/jhamela-poster.jpg",
    story: [
      {
        h: "Why this game",
        text: "Traditional Indian games show our heritage, but contemporary Indian life (traffic, delays, social chaos) has its own humour. We wanted to move beyond using Indian culture as decoration and build it into how the game works. The core rule, finishing with the fewest steps, comes from our everyday habit of looking for shortcuts.",
        imgs: ["assets/img/cs/jhamela-02.jpg", "assets/img/cs/jhamela-05.jpg"]
      },
      {
        h: "The brief",
        text: "A physical, modular board combined with player identification, task generation, challenges and digitally triggered chance events.",
        points: [
          "Cultural: translate everyday Indian experiences into gameplay",
          "Social: encourage face-to-face play and interaction between players",
          "Mechanics: tasks, scoring, chance and player intervention as separate but linked systems",
          "Physical–digital: a Tap Station and card inputs trigger tasks and events",
          "Modular: a hexagonal board of six magnetic triangles; replayable and easy to learn"
        ],
        imgs: ["assets/img/cs/jhamela-03.jpg"]
      },
      {
        h: "Designing the Tap Station",
        text: "The Tap Station is the brain of the game. Sketch iterations explored its geometry, screen orientation, surface angle and where the parts sit, removing bulky forms and clutter until it became one compact, angled housing.",
        points: [
          "Inclined screen: easy to read tasks and scores from a seated position",
          "Inclined tap area: a clear, easy zone to tap cards",
          "Accessible switch: one press confirms a task, a long press ends the game"
        ],
        imgs: ["assets/img/cs/jhamela-06.jpg", "assets/img/cs/jhamela-07.jpg", "assets/img/cs/jhamela-08.jpg"]
      },
      {
        h: "Visual identity",
        text: "Every illustration on the board and cards was hand-drawn and then digitised, inspired by Indian culture, traditional patterns and everyday desi life: auto-rickshaws, chai, mirchi, jamun and kesar.",
        imgs: ["assets/img/cs/jhamela-09.jpg", "assets/img/cs/jhamela-11.jpg", "assets/img/cs/jhamela-12.jpg"]
      },
      {
        h: "How it plays",
        points: [
          "Roll the dice and move your token",
          "Tap your Player ID card on the Tap Station to get a task, then do it",
          "Press the switch to confirm; only task outcomes change your step score, not the dice",
          "Jhamela card: four times a game, pass a task to another player",
          "Mauke Pe Chauka card: land on a chance space and trigger a random event",
          "Reach END with the lowest step score to win"
        ],
        imgs: ["assets/img/cs/jhamela-13.jpg", "assets/img/cs/jhamela-14.jpg", "assets/img/cs/jhamela-15.jpg"]
      },
      {
        h: "Electronics",
        text: "The Tap Station runs on an ESP32-WROOM-32E board with a built-in 3.5-inch TFT screen. A PN532 NFC reader identifies cards, a push button gives short-press and long-press input, and USB-C powers and programs it.",
        imgs: ["assets/img/cs/jhamela-17.jpg", "assets/img/cs/jhamela-20.jpg"],
        cap: "Components and the circuit diagram."
      },
      {
        h: "Software",
        text: "The game logic is written in C++ with the Arduino framework. The main loop checks for card taps, works out who tapped, picks one of 103 tasks or a special event, updates scores and refreshes the screen, then shows a final scoreboard.",
        points: [
          "System start-up → card detection → player or card identification",
          "Task and movement processing → display and score update",
          "Game completion and final scoreboard"
        ],
        imgs: ["assets/img/cs/jhamela-19.jpg"]
      },
      {
        h: "The final game",
        imgs: ["assets/img/cs/jhamela-23.jpg"]
      }
    ],
    links: []
  }
];
