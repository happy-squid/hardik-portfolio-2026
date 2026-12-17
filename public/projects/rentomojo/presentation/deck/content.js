/* Case study content; recommendations remain hypotheses. */
const REFERENCES = {
  "images": {
    "publisher": "Baymard Institute",
    "title": "Ensure sufficient image resolution and zoom",
    "url": "https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom",
    "date": "2 April 2020 · Edward Scott",
    "context": "Published findings from large-scale product-page usability testing: 56% of first actions involved exploring product images.",
    "limit": "First action is not share of time. This is not a study of Rentomojo, parents, Indian shoppers, or the supplied artwork.",
    "use": "Why the product gallery deserves design attention"
  },
  "scale": {
    "publisher": "Baymard Institute",
    "title": "All products need at least one “in scale” image",
    "url": "https://baymard.com/research-articles/in-scale-product-images",
    "date": "30 May 2017 · Christian Holst",
    "context": "Product-page testing found 42% attempted to infer product size from imagery. Familiar surroundings or objects can help provide a size reference.",
    "limit": "A decorative room alone does not establish accurate scale. Our chair scenes need verified proportions and explicit dimensions.",
    "use": "Contextual lifestyle imagery"
  },
  "highlights": {
    "publisher": "Baymard Institute",
    "title": "Structuring product descriptions by highlights",
    "url": "https://baymard.com/research-articles/structure-descriptions-by-highlights",
    "date": "24 April 2018 · Edward Scott",
    "context": "Usability observations found that image-led feature sections encouraged closer investigation of individual features compared with text blocks and bullets.",
    "limit": "Evidence concerns a feature-highlight structure with explanatory text. It does not rank these three annotated chair images or prove conversion improvement.",
    "use": "Feature communication"
  },
  "thumbnails": {
    "publisher": "Baymard Institute",
    "title": "Always provide 3 or more product thumbnails",
    "url": "https://baymard.com/research-articles/secondary-hover-information",
    "date": "5 November 2024 · Iva Olah",
    "context": "Furniture, home-decor and apparel testing illustrates complementary roles for cut-out, scale, feature and lifestyle images when evaluating products.",
    "limit": "Article focuses on product-list thumbnails. Its examples support the roles of image types, not a claim that our carousel will increase basket size.",
    "use": "Complementary image roles"
  },
  "accessories": {
    "publisher": "Baymard Institute",
    "title": "Clarify included and optional accessories",
    "url": "https://baymard.com/research-articles/included-accessories-image",
    "date": "19 February 2019 · Edward Scott",
    "context": "Product-page testing observed people inferring what is included from gallery imagery; missing clarity caused uncertainty.",
    "limit": "Use as a caution for scene props and product bundles. It is not a measured effect for our scenes.",
    "use": "Expectation accuracy and trust"
  },
  "motion": {
    "publisher": "Nielsen Norman Group",
    "title": "Animation for attention and comprehension",
    "url": "https://www.nngroup.com/articles/animation-usability/",
    "date": "21 September 2014 · Aurora Harley",
    "context": "Usability guidance explains that movement attracts attention and that timing, purpose and repetition determine whether it helps the task.",
    "limit": "This is design guidance, not an experiment comparing our banner, icon or backgrounds. Motion can distract from product discovery.",
    "use": "Catalogue motion tradeoffs"
  },
  "accessibility": {
    "publisher": "W3C WAI",
    "title": "Understanding animation from interactions",
    "url": "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions",
    "date": "Living WCAG 2.2 explanatory guidance · accessed 26 October 2026",
    "context": "Explains user control of nonessential interaction animation and distinguishes it from automatically starting motion.",
    "limit": "Accessibility guidance, not evidence of conversion uplift. Use alongside pause controls for automatic motion.",
    "use": "Reduced motion and user control"
  },
  "furlenco": {
    "publisher": "Ranjan Thangjam · Furlenco 2.0",
    "title": "Furlenco 2.0: product discovery and PDP redesign",
    "url": "https://www.ranjanthangjam.com/furlenco",
    "date": "Designer portfolio · undated case study; site updated September 2025",
    "context": "The designer reports 32% more PDP-to-add-to-cart conversions after a broader redesign. Work includes clearer choices near visuals and relevant products/accessories.",
    "limit": "Self-reported portfolio result. Sample, study period, control and component attribution are not disclosed. It does not establish an effect of imagery or animation alone, nor predict Rentomojo results.",
    "use": "Relevant furniture-rental design precedent"
  },
  "scenes": {
    "publisher": "Baymard Institute",
    "title": "Inspirational images should link to all depicted products",
    "url": "https://baymard.com/research-articles/inspirational-product-images-links",
    "date": "8 September 2020 · Kathryn Reeves",
    "context": "Desktop and mobile usability testing observed shoppers trying to find specific products in styled scenes, including secondary items. Curated product overlays can connect interest to the depicted products.",
    "limit": "Direct support for linking visible products; no quantified sales lift for this carousel. The article explicitly says individual-tag performance had not yet been verified. Props, stock and purchasable items need clear distinction.",
    "use": "Scene-based product discovery and add-ons"
  },
  "simulation": {
    "publisher": "Journal of Marketing",
    "title": "From Mentally Doing to Actually Doing",
    "url": "https://journals.sagepub.com/doi/10.1177/00222429231181071",
    "date": "Online 25 May 2023; Volume 88(2), 2024 · Ceylan, Diehl & Wood",
    "context": "Meta-analysis of 237 effect sizes and 40,705 respondents found a small positive average effect of induced positive consumption simulations on behavioral responses.",
    "limit": "Effects vary by approach and context. This is not evidence that a static room photo, hotspot, or specific Rentomojo scene increases product discovery or sales.",
    "use": "Bounded evidence for helping customers imagine use"
  },
  "pinterest": {
    "publisher": "Pinterest researchers · KDD 2020",
    "title": "Shop The Look: a large-scale visual shopping system",
    "url": "https://arxiv.org/abs/2006.10866",
    "date": "18 June 2020 · Raymond Shiau et al.",
    "context": "A production visual-shopping system lets people discover products inside images, evaluated through relevance judgments and online experiments.",
    "limit": "System improvements include detection and recommendations, not isolated scene imagery or hotspots. Do not transfer its reported engagement gains to this prototype.",
    "use": "Technical precedent for image-led product discovery"
  },
  "appliedFilters": {
    "publisher": "Baymard Institute",
    "title": "Display “Applied Filters” in an Overview",
    "url": "https://baymard.com/research-articles/how-to-design-applied-filters",
    "date": "Updated 13 May 2026; originally 6 October 2020 · Kathryn Reeves",
    "context": "Desktop and mobile usability observations: an overview confirms selections, supports removal and preserves list context.",
    "limit": "Not a Rentomojo audit or an experiment establishing conversion lift. Supplied Rentomojo screenshots do not show a confirmed post-apply state.",
    "use": "Visible, removable applied-filter values"
  },
  "promotedFilters": {
    "publisher": "Baymard Institute",
    "title": "Consider Promoting Important Filters",
    "url": "https://baymard.com/research-articles/promoting-product-filters",
    "date": "21 November 2023 · Edward Scott",
    "context": "Large-scale product-list usability testing supports surfacing popular, useful filters as shortcuts above results, while retaining them in the normal filter interface.",
    "limit": "Select filters from category needs and usage evidence. Not every filter deserves promotion; existing Budget access already provides a shortcut.",
    "use": "Category-relevant filter shortcuts"
  },
  "parentConcerns": {
    "publisher": "C.S. Mott Children’s Hospital · University of Michigan",
    "title": "Used but still safe? Parent views on pre-owned child equipment",
    "url": "https://mottnpch.org/reports/used-still-safe-parent-views-pre-owned-child-equipment",
    "date": "15 May 2023 · Clark, Schultz, Gebremariam, Singer, Freed & Woolford",
    "context": "A weighted U.S. household poll, fielded February 2023 by Ipsos KnowledgePanel. This report covers 932 parents of children aged 0–7. 63% reported difficulty judging whether pre-owned child equipment was safe; 90% said they were very likely to inspect for damage and 88% to sanitize it.",
    "limit": "Self-reported views and intentions, not observed purchases. U.S. pre-owned equipment, not an Indian rental study. The poll does not establish that these icons improve trust, rental conversion, or actual product safety. Reported margins of error range from ±1 to 5 percentage points.",
    "use": "Why visible hygiene and condition information deserves testing"
  }
};

const LIFESTYLES = [
  {
    "name": "Graphic playroom",
    "image": 1,
    "description": "Color blocks and a single oversized artwork create a repeatable visual signature.",
    "caution": "The rug and sculpture may compete with the chair; keep product proportions consistent.",
    "evaluation": [
      "Strong central silhouette",
      "Use is suggested by the room",
      "Clean product at small sizes",
      "Distinct geometric composition",
      "Repeatable set rules",
      "Art direction and prop sourcing"
    ],
    "hypothesis": "A consistent color-block composition could improve recognition across the baby catalogue.",
    "metric": "Test unaided brand recognition across several products, alongside correct chair identification."
  },
  {
    "name": "Everyday creative",
    "image": 2,
    "description": "Drawing materials and the nearby table give the chair a plausible role in everyday play.",
    "caution": "The table, pencils and artwork are props; make the rental contents explicit.",
    "evaluation": [
      "Chair stays central",
      "Activity suggests a use case",
      "Test recognition of small props",
      "Recognizable creative vocabulary",
      "Repeat activity cues across products",
      "Requires product-specific styling"
    ],
    "hypothesis": "Showing a believable use could help parents explain where and how the chair fits their routine.",
    "metric": "Test correct use-case description and product-fit confidence; pair with rental-intent behavior."
  },
  {
    "name": "Modern Indian home",
    "image": 3,
    "description": "A neutral room and restrained craft details explore a contemporary local context.",
    "caution": "One craft vocabulary cannot represent every Indian home or customer preference.",
    "evaluation": [
      "Chair isolated against neutral wall",
      "Home context, less activity",
      "Quiet backdrop supports silhouette",
      "Craft cues differentiate the scene",
      "Needs a coherent, varied craft library",
      "Regional sourcing and review effort"
    ],
    "hypothesis": "A familiar setting may help some customers imagine the chair at home; audience fit needs testing.",
    "metric": "Test relevance across varied households and expected product appearance, not aesthetic liking alone."
  }
];

const FEATURES = [
  {
    "name": "Paper-cut",
    "image": 4,
    "description": "Bold labels, paper texture and arrows give the feature story a confident, playful voice.",
    "caution": "Four saturated labels can dominate the chair. Arrow targets must stay precise at mobile size.",
    "evaluation": [
      "Labels dominate the frame",
      "Direct arrows connect labels to parts",
      "Large type; verify four labels at 360 px",
      "Strong primary-color signature",
      "Reusable label system",
      "Texture and connector placement effort"
    ],
    "hypothesis": "High-contrast feature labels could make the main parts easier to locate quickly.",
    "metric": "Measure correct feature-to-part matching; record whether shoppers miss the product itself."
  },
  {
    "name": "Crayon",
    "image": 5,
    "description": "Consistent cream labels and navy lettering offer a clear candidate for feature communication.",
    "caution": "Hand-drawn detail can disappear when reduced; validate labels and benefit copy before release.",
    "evaluation": [
      "Balanced product and labels",
      "Icons reinforce the named parts",
      "Navy lettering is a promising starting point",
      "Recognizable drawing vocabulary",
      "Consistent labels can scale",
      "Reusable icon library plus connector QA"
    ],
    "hypothesis": "A consistent label system could improve feature comprehension without overwhelming the product.",
    "metric": "Test accurate feature recall at actual mobile width, then compare informed rental intent."
  },
  {
    "name": "Soft texture",
    "image": 6,
    "description": "Pastel scallops and stitched connectors explore a softer nursery identity.",
    "caution": "Texture and pastel edges may lose definition at mobile size; watch long connector paths.",
    "evaluation": [
      "Product shares attention with textures",
      "Connectors need careful tracing",
      "Test contrast after downscaling",
      "Distinct soft craft vocabulary",
      "Repeatable shapes with controlled palette",
      "Texture library and export QA"
    ],
    "hypothesis": "A softer graphic language may improve brand recognition if feature reading remains clear.",
    "metric": "Measure recognition and correct feature comprehension together; liking alone is insufficient."
  }
];

const SLIDES = [
  {
    "type": "cover",
    "chapter": "Introduction",
    "label": "Category: Baby & Kids",
    "time": 25,
    "notes": "Open with Category: Baby & Kids — Interaction Design Explorations. The presentation contains four functional feature studies plus lifestyle directions. Use the appendix for additional image explorations. All expected business effects remain hypotheses."
  },
  {
    "type": "opening",
    "chapter": "Why it matters",
    "label": "A furniture-rental design precedent",
    "time": 60,
    "refs": [
      "furlenco"
    ],
    "notes": "Ranjan Thangjam’s Furlenco 2.0 case study reports a 32% increase in PDP-to-add-to-cart conversions for a broader redesign. It discusses product imagery as the hero, contextual choices near product visuals, and relevant products/accessories. The shared principle is to make product understanding and discovery easier. It is a self-reported portfolio case, without sample, timeframe or controlled attribution, so do not credit any one visual or interaction with the result."
  },
  {
    "type": "journey",
    "chapter": "The work",
    "label": "One journey, two design questions",
    "time": 35,
    "notes": "Three catalogue studies explore video, selection feedback and category backgrounds. The PDP scene carousel connects scenes with depicted products; lifestyle art direction explores context. Additional graphic explorations remain in the appendix rather than the main story."
  },
  {
    "type": "demo",
    "demo": "video",
    "chapter": "Catalogue / 01",
    "label": "Give the category an entrance",
    "title": "A little movement.<br>A clear entrance.",
    "lead": "Two video directions inside the same curved category banner.",
    "route": "catalogue",
    "time": 65,
    "refs": [
      "motion",
      "accessibility"
    ],
    "default": "original",
    "controls": [
      [
        "original",
        "Original loop"
      ],
      [
        "claude",
        "New animation"
      ]
    ],
    "decision": "Test whether category atmosphere leads to product exploration.",
    "impact": {
      "mechanism": "Curved framing plus category-specific video → more recognizable category context → a deliberate product visit.",
      "metric": "Compare catalogue-to-PDP visits per eligible session; pair with successful product-finding tasks and qualified rental starts.",
      "caution": "The banner appears above subcategories and products. Its height and download cost can displace inventory or delay a useful first interaction.",
      "test": "Compare the authored looping banner against a clearly identified still-frame control using the same space. Keep product order and traffic allocation consistent. Track loading performance and task completion.",
      "recommend": "Compare both supplied directions against a paused/still control. Keep placement and product order fixed. Do not infer success from video plays alone."
    },
    "notes": "Switch Original loop and New animation inside the same live catalogue. The second option uses the supplied claude-animation.mp4, replacing the earlier MOV request. Pause/play controls playback. Compare category clarity, product visibility and time to reach useful inventory; no uplift is claimed."
  },
  {
    "type": "demo",
    "demo": "icon",
    "chapter": "Catalogue / 02",
    "label": "Make the category respond",
    "title": "A small response<br>to a deliberate tap.",
    "lead": "Start in Appliances, then tap Baby & Kids to see selection feedback.",
    "route": "catalogue",
    "time": 70,
    "refs": [
      "motion"
    ],
    "default": "fade",
    "controls": [
      [
        "morph",
        "Line morph"
      ],
      [
        "fade",
        "Fade & pop"
      ],
      [
        "slide",
        "Slide from left"
      ]
    ],
    "decision": "The tap changes the selected category; motion explains that change.",
    "impact": {
      "mechanism": "Neutral Baby & Kids button → deliberate tap with visible feedback → clear transfer of selection from Appliances to Baby & Kids.",
      "metric": "Measure first-attempt category entry and time to a usable destination. Pair with icon/label recognition.",
      "caution": "The modified demo illustrates selection feedback. Product inventory is still the supplied baby catalogue; a real Appliances destination and cross-category navigation are not implemented.",
      "test": "Compare all three transitions with immediate state change and a no-motion control. Check correct selected-category recognition and task completion in a complete navigation implementation.",
      "recommend": "Fade & pop remains a candidate for testing. All versions now start neutral and play only in response to a category tap."
    },
    "notes": "On landing, Appliances is red and Baby & Kids is neutral. No animation plays automatically. Choosing an animation style only resets the starting state. Tap Baby & Kids inside the prototype to clear Appliances, play the chosen transition and settle in red. The existing mock catalogue remains baby inventory, so the initial Appliances selection is a transition demonstration, not an implemented appliances listing. Do not present this as a complete cross-category navigation test."
  },
  {
    "type": "demo",
    "demo": "background",
    "chapter": "Catalogue / 03",
    "label": "Give the category a quiet identity",
    "title": "Set the scene.<br>Keep products first.",
    "lead": "Four background treatments around the subcategory illustrations.",
    "route": "catalogue",
    "time": 70,
    "refs": [
      "motion",
      "accessibility"
    ],
    "default": "watercoloursky",
    "controls": [
      [
        "original",
        "Original hanging"
      ],
      [
        "canopy",
        "Clouds & stars"
      ],
      [
        "watercoloursky",
        "Watercolour sky"
      ],
      [
        "storybook",
        "Pastel bubbles"
      ]
    ],
    "decision": "Recommended for testing: Watercolour sky, initially paused.",
    "impact": {
      "mechanism": "A restrained category backdrop → clearer Baby & Kids identity without competing for attention → successful subcategory and product selection.",
      "metric": "Measure correct subcategory selection and time to find a suitable product. Pair with category recognition and downstream PDP visits.",
      "caution": "Motion sits directly behind actionable subcategories. Continuous drift may pull attention from labels, and a subtle palette still needs contrast checking.",
      "test": "Start with a frozen Watercolour sky against the unmodified baseline. Test movement only if it preserves task success; keep the product layout unchanged.",
      "recommend": "Watercolour sky is a candidate because broad washes add atmosphere without literal hanging objects or extra outlined shapes. This is visual judgment, not a measured ranking."
    },
    "notes": "Show the four treatments using the external selectors. The original has swaying hanging decor; Clouds & stars uses drifting cloud forms; Watercolour sky uses sage/lilac/peach washes; Pastel bubbles uses overlapping circles. Compare motion on and off. Favor the setting in which labels and product art remain easiest to find. Pause is a viewing control, not an additional authored style."
  },
  {
    "type": "demo",
    "demo": "baseline",
    "chapter": "Product page / 01",
    "label": "Explore little spaces",
    "title": "A scene becomes<br>a way to discover.",
    "lead": "Scene-based discovery, within the product page.",
    "route": "product/chair",
    "time": 80,
    "refs": [
      "scenes",
      "simulation",
      "pinterest",
      "accessories"
    ],
    "default": "0",
    "controls": [
      [
        "0",
        "Play & create"
      ],
      [
        "1",
        "Rest & recharge"
      ],
      [
        "2",
        "Out & about"
      ],
      [
        "3",
        "On the move"
      ]
    ],
    "decision": "Next to test: optional toys and sheets as scene-based add-ons.",
    "impact": {
      "mechanism": "A plausible play or rest scene → interest in a visible companion item → a direct route to that item, alongside the original rental choice.",
      "metric": "Measure discovery of relevant companion items and add-on attach rate per exposed session. Guard original-item rental starts and correct understanding of what is included.",
      "caution": "Make toys and sheets explicit optional items only when available and appropriate for the product. The prototype currently links its existing products; it does not contain toy or sheet SKUs. Untagged props must not look included.",
      "test": "Ask shoppers to find the hero item and a useful companion without prompting. Compare a static scene with an explicit Shop this scene/product list; test hotspot discoverability separately. Track companion PDP visits, attach rate and original rental task success.",
      "recommend": "Test this after image comprehension. It adds functional discovery, but a higher basket size is only a hypothesis. Scene order adapts to the current product."
    },
    "notes": "Baymard’s desktop/mobile observations directly support access to products shown in styled imagery, including secondary items. Its specific individual-hotspot pattern had not been validated, so test discoverability. A Journal of Marketing meta-analysis finds a small positive average behavioral effect of induced consumption simulations; it does not establish sales lift for these pictures. Pinterest’s Shop The Look provides a production precedent for discovering items inside images, not a causal test of this carousel. For future merchandising, toys beside a play chair and sheets alongside a cot are examples of add-on opportunities, subject to verified inventory, compatibility, age suitability and clear inclusion/pricing. They are not newly implemented SKUs in the prototype.",
    "researchLine": "Shoppers seek out secondary products they notice in styled scenes."
  },
  {
    "type": "lifestyle",
    "chapter": "Visual identity / 01",
    "label": "Three ways to place the same chair",
    "title": "Same chair.<br>Three worlds.",
    "lead": "Lifestyle imagery explores how Baby & Kids could look and feel.",
    "time": 60,
    "refs": [
      "scale",
      "accessories"
    ],
    "default": 1,
    "notes": "Switch the three original images at the same square framing. Graphic playroom uses geometric art and controlled color blocks. Everyday creative uses evidence of drawing and a practical table. Modern Indian home uses restrained contemporary craft cues. Favor Everyday creative for an initial task-based test because the use is legible. This is a design judgment. The props do not establish verified scale; confirm geometry and dimensions, and make rental inclusions clear. Cultural relevance must be checked with varied households."
  },
  {
    "type": "features",
    "chapter": "Visual identity / 02",
    "label": "Three ways to explain the chair",
    "title": "Make the details<br>easy to read.",
    "lead": "Feature visuals explore a graphic language that can repeat across products.",
    "time": 50,
    "refs": [
      "highlights"
    ],
    "default": 1,
    "notes": "Switch Paper-cut, Crayon and Soft texture. Preserve supplied labels in the artwork, but flag their status: Wide Backrest, Supportive Slat Back, Minimal Finish and Stable Tapered Legs are exploratory copy. “Supportive” and “stable” require verified product evidence; the image does not prove ergonomic or safety performance. Test the selected graphic at 360 CSS px before making a mobile legibility claim. Notes contain qualitative assessments across six criteria; they are not user-test scores."
  },
  {
    "type": "imageEvidence",
    "chapter": "Evidence / Imagery",
    "label": "The Mammut gallery, up close",
    "time": 65,
    "refs": [
      "images",
      "scale"
    ],
    "notes": "The 56% finding concerns first actions, not time spent. The live Mammut PDP is framed around its main image gallery at a larger scale. Tap thumbnails or gallery arrows; pinch inside the mock area to zoom in and out. The imagery evidence supports visual evaluation, not a claim that the chosen art direction has already improved trust or sales. The gallery keeps its original first image, followed by the supplied use/scale image (attachment 3), rounded-edge detail (attachment 4), feature graphic (attachment 1), and dimensions (attachment 2). Old images 2–4 are removed from this gallery. This entry is separate from the scene-carousel prototype.",
    "demo": "baseline",
    "route": "product/chair",
    "default": "top",
    "zoom": 1.5,
    "focus": "gallery",
    "entry": "gallery.html"
  },
  {
    "type": "validation",
    "chapter": "Next decision",
    "label": "Agree on what to test first",
    "time": 40,
    "notes": "Ask the category manager to confirm the business priority and review imagery/rental accuracy; ask the product designer to confirm interaction behavior and the mobile testing setup. Suggested sequence: validate image comprehension, test scene discovery, then test each catalogue motion independently. Start with moderated tasks using a small varied set of relevant customers to find problems; choose quantitative experiment size using current baseline and a meaningful minimum detectable change. No arbitrary uplift target is proposed. Reserve the remaining three minutes for live exploration and discussion."
  },
  {
    "type": "reassurance",
    "chapter": "PDP / Parent concerns",
    "label": "Answer hygiene and condition questions",
    "title": "Make hygiene and condition clear.",
    "time": 45,
    "demo": "baseline",
    "entry": "index.html",
    "route": "product/chair",
    "default": "top",
    "focus": "gallery",
    "refs": [
      "parentConcerns"
    ],
    "notes": "Show the real baseline PDP from its top. These three supplied illustrations are proposed communication cues placed beside the prototype; they are not existing verified PDP badges. Wipe: surface sanitization. Brush: deeper cleaning, especially crevices and fabrics where relevant. Stroller: inspection of condition and readiness for reuse. Keep these as questions until operations confirms the actual processes, product applicability, cleaning agents, inspection criteria and evidence. Do not equate cleaning with safety certification or imply that every baby product is appropriate for reuse. The University of Michigan poll supports concern about pre-owned equipment, not a causal effect of our visuals. It is U.S. survey evidence rather than research with Indian rental customers. Test whether people can explain the cleaning and inspection process, whether their remaining concerns are resolved and whether they understand limits. Ask the category team to provide process detail before testing benefit language. Keep any clinical or safety claims out unless separately substantiated.",
    "impact": {
      "mechanism": "Clear, verifiable cleaning and condition information near the rental decision → fewer unanswered questions about previous use → more informed rental consideration.",
      "metric": "Correct understanding of the actual cleaning and inspection process; unresolved hygiene/condition concerns; PDP-to-rental starts. Track hygiene-related support queries and mismatched expectations as guardrails.",
      "caution": "Icons alone are not evidence. Verify and explain the process for each product; avoid unsupported sanitization, sterility or safety guarantees.",
      "test": "Compare the current PDP with the same PDP plus clear, evidence-backed process cues. Ask relevant parents what they believe each cue promises before asking confidence or preference.",
      "recommend": "Recommended for testing after operations verifies the processes and customer-facing wording."
    }
  },
  {
    "type": "filters",
    "chapter": "Discovery / Filters",
    "label": "Make filter choices visible",
    "time": 55,
    "refs": [
      "appliedFilters",
      "promotedFilters"
    ],
    "notes": "60-second closing opportunity. Start with the two supplied Rentomojo mobile views: the listing already surfaces Budget and Most Rented, and the sheet shows Sort By, Rental and Configuration. These screenshots do not demonstrate a selected-filter state, so verify the results after applying a filter before asserting that applied-value chips are missing. Use Bed Bath & Beyond to explain visible, removable selections; use John Lewis and Raymour & Flanigan to illustrate prominent category-specific choices. The two quotations are article prose, not participant quotes. Open any screenshot for a full-size view. Recommendation for testing: add a removable applied-values overview if the state audit confirms it is missing, and evaluate which existing category-specific filters deserve promotion beyond the current shortcuts. Retain promoted choices in the full filter sheet. Mechanism: visible selections reduce reconfirmation effort; useful shortcuts reduce steps to a relevant list. Measure successful filter modification, time to a suitable product, qualified PDP visits and rental starts. Guard against accidental exclusions, excessive vertical space, zero results and inconsistent selection state. No measured Rentomojo effect or uplift is claimed."
  }
];
