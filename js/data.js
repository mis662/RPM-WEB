/* Edit products and use cases here. The page builds itself from these lists. */

// One place for the contact details the buttons use
const CONTACT = { whatsapp: "919820879111", email: "info@reliablepapermart.com" };

// family > group > [name, what it is, what it is used for, swatch colour]
const CATALOGUE = {
  "Writing and printing": {
    "Coated papers and boards": [
      ["Art Paper", "Coated both sides, gloss or matt", "Brochures, catalogues, magazines", "#fbfbfd"],
      ["Art Card", "Heavy coated board, gloss or matt", "Covers, cards, luxury print packs", "#f7f8fb"],
      ["Chromo Paper", "Coated on one side", "Wet-glue labels, stickers, posters", "#fafafa"],
      ["Mirror / Cast Coated", "Mirror-gloss paper and board", "Premium labels, perfume and cosmetic boxes", "#eef3f8"]],
    "Uncoated papers": [
      ["Maplitho (Woodfree)", "Bright, opaque chemical-pulp paper", "Books, commercial printing", "#fdfdfb"],
      ["Creamwove", "Everyday high-bulk uncoated paper", "Notebooks, textbooks, bill books", "#f8f1dc"],
      ["Copier Paper", "A4, A3 and Foolscap, Indian and imported brands", "Laser and inkjet printing", "#ffffff"],
      ["Colour Printing Paper", "Tinted woodfree paper", "Inserts, leaflets, colour-coded forms", "#f6c945"],
      ["Bond Paper", "Watermarked, textured or smooth", "Letterheads, legal documents", "#f7f5ee"],
      ["Ledger Paper", "Durable and hard to tear", "Account registers, permanent records", "#e9efdf"],
      ["Bible Paper", "Very light yet opaque", "Holy books, dictionaries, medicine inserts", "#faf6ea"]],
    "Cards": [
      ["Ivory Card", "Bright, very smooth board", "Visiting cards, certificates, invitations", "#fdfaf0"],
      ["Bristol Board / Brief Card", "Heavy multi-ply card", "Index cards, tags, covers", "#f3efe6"],
      ["M.G. Card and Paper", "One glossy side, one rough side", "Covers, wrapping, folders", "#efe9dc"]]
  },
  "Packaging": {
    "Carton boards": [
      ["FBB (Folding Box Board)", "Virgin fibre, GC1 and GC2", "FMCG and pharma cartons", "#fbf8ec"],
      ["SBS (Solid Bleached Board)", "100% virgin bleached pulp", "Cosmetic, pharma and food packs", "#ffffff"],
      ["Duplex Board", "Coated board, grey or white back", "Mono cartons, matchboxes, retail boxes", "#b9b6b0"],
      ["White Back Board", "Clean white on the reverse", "Boxes that look good inside too", "#f5f4f0"]],
    "Kraft": [
      ["Virgin Kraft Liner", "High burst factor, unbleached", "Corrugated shipping boxes", "#b98549"],
      ["M.G. Brown Kraft", "Glazed on one side", "Grocery bags, shopping bags, wrapping", "#c4935a"],
      ["M.F. Brown Kraft", "Smooth machine finish", "Multiwall sacks, lamination", "#ad7b42"],
      ["M.G. Bleached Kraft", "Strong white glazed kraft", "Food delivery bags, pouches", "#f6f2e8"],
      ["M.F. Bleached Kraft", "Even-finish white kraft", "Medical pouches, flexible laminates", "#f2efe9"]],
    "Barrier and protective": [
      ["Food Grade Paper and Board", "Resists grease and moisture", "Food boxes, trays and wraps", "#eadbbd"],
      ["Greaseproof Paper", "Keeps oil and fat in", "Bakery, butter wrap, fast-food liners", "#f4ecd2"],
      ["M.F. Tissue Paper", "Soft and acid-free", "Wrapping shoes, garments and jewellery", "#fbeef0"],
      ["M.G. Poster Paper", "Light, strong, glazed", "Bottle labels, bangle packs, laminations", "#f2d7dc"]]
  },
  "Speciality": {
    "Speciality papers": [
      ["Glassine Paper", "Dense, translucent, airtight", "Pharma sachets, window envelopes, stamps", "#e6edf0"],
      ["Butter Paper", "Non-stick and heat resistant", "Baking, sweets, food wrapping", "#f7eecb"],
      ["Release Paper", "Silicone coated", "Adhesive tape, sanitary liners, label backing", "#f4e08a"],
      ["Self-Adhesive / Gumming Sheet", "Pre-glued sticker paper", "Barcodes, logistics and product labels", "#fafafa"],
      ["Carbon and OTC Base Paper", "Light carbonising tissue", "Duplicate and triplicate sets", "#3b4468"],
      ["Sublimation Paper", "Coated heat-transfer paper", "Textile and ceramic printing", "#dfe9f7"],
      ["Sulphite Paper", "High-purity glazed paper", "Food, confectionery and fruit wrapping", "#f9f7f0"]]
  },
  "Industrial": {
    "Industrial papers": [
      ["Electrical Insulating Kraft", "Free from metallic impurities", "Transformer windings, capacitors", "#a87640"],
      ["Absorbent Kraft", "Controlled resin absorbency", "Decorative and industrial laminates", "#9c6b3c"],
      ["Acid-Free Paper", "Neutralised, slow to age", "Archives, art, metal interleaving", "#f9f8f3"],
      ["Crepe Tissue", "High-stretch paper", "Cable wrapping, bandages, tape backing", "#e7c9a0"],
      ["Tissue Parent Rolls", "Soft, light tissue in rolls", "Napkins, facial tissue, kitchen towels", "#ffffff"]]
  },
  "Handmade and eco": {
    "Handmade and tree-free papers": [
      ["Seed Paper", "Handmade with live plant seeds", "Cards and tags you can plant", "#cfd8b0"],
      ["Cotton Rag Paper", "100% recycled cotton textile fibre", "Wedding invitations, watercolour sheets", "#f5f0e4"],
      ["Banana Fibre Paper", "Made from farm by-product", "Gift packs, journals, tags", "#dcc48f"],
      ["Grass Paper", "Blended with sun-dried grass", "Eco packaging, labels, stationery", "#c3c48a"],
      ["Elephant Dung Paper", "Sanitised, no wood pulp", "Notebooks, gifts, craft", "#cdb58b"]]
  }
};

// [title, image, [[grade from the catalogue, typical weight, why]]]
const USES = [
  ["Catalogues", "catalogues", [["Art Paper", "90–170 GSM", "Sharp colour on the inside pages"], ["Art Card", "210–300 GSM", "A cover that holds its shape"]]],
  ["Food packs", "foodpacks", [["Food Grade Paper and Board", "230–350 GSM", "Boxes and trays that touch food"], ["Greaseproof Paper", "35–60 GSM", "Liners and wraps that hold back oil"], ["SBS (Solid Bleached Board)", "230–350 GSM", "Clean white premium food cartons"]]],
  ["Stickers", "stickers", [["Chromo Paper", "70–100 GSM", "Glossy labels applied with wet glue"], ["Self-Adhesive / Gumming Sheet", "70–90 GSM", "Ready to peel and stick"], ["Release Paper", "60–120 GSM", "The backing that peels away"]]],
  ["Envelopes", "envelopes", [["Maplitho (Woodfree)", "80–100 GSM", "Everyday business envelopes"], ["Colour Printing Paper", "80–120 GSM", "Bright envelopes for cards and gifts"], ["Glassine Paper", "40–50 GSM", "The window in a window envelope"]]],
  ["Brochures", "brochures", [["Art Paper", "130–170 GSM", "Folds well and prints rich colour"], ["Maplitho (Woodfree)", "90–120 GSM", "A natural, uncoated feel"]]],
  ["Wrapping", "bags", [["M.G. Brown Kraft", "40–120 GSM", "Bags, wraps and parcels"], ["M.G. Bleached Kraft", "40–100 GSM", "White bags that take print"], ["M.F. Tissue Paper", "17–30 GSM", "Soft wrap for garments and shoes"]]],
  ["Calendars", "calendars", [["Art Card", "210–300 GSM", "Desk calendars that stand up"], ["Art Paper", "130–170 GSM", "Wall calendar pages"]]],
  ["Stationery", "stationery", [["Creamwove", "54–70 GSM", "Notebooks and school books"], ["Bond Paper", "80–100 GSM", "Letterheads"], ["Ledger Paper", "80–100 GSM", "Registers that last"]]],
  ["Invitations", "invitations", [["Cotton Rag Paper", "120–300 GSM", "Handmade texture for weddings"], ["Seed Paper", "150–250 GSM", "A card guests can plant"], ["Ivory Card", "210–300 GSM", "Smooth, bright and formal"]]],
  ["Posters", "posters", [["Art Paper", "130–170 GSM", "Full-colour posters"], ["Chromo Paper", "80–100 GSM", "Posters that will be pasted up"]]],
  ["Booklets", "booklets", [["Maplitho (Woodfree)", "60–100 GSM", "Easy to read, no glare"], ["Art Card", "210–250 GSM", "The cover"]]],
  ["Flyers", "flyers", [["Art Paper", "90–130 GSM", "Colour on both sides"], ["Colour Printing Paper", "60–80 GSM", "One-ink printing that still stands out"]]],
  ["Invoices", "invoices", [["Copier Paper", "70–80 GSM", "Office laser and inkjet"], ["Creamwove", "54–60 GSM", "Bill books"], ["Carbon and OTC Base Paper", "17–30 GSM", "Instant duplicate copies"]]],
  ["Forms", "forms", [["Maplitho (Woodfree)", "58–80 GSM", "Takes pen and print well"], ["Colour Printing Paper", "60–80 GSM", "One colour for each copy"]]],
  ["Tissue", "tissue", [["Tissue Parent Rolls", "13–40 GSM", "Convert into napkins, rolls and towels"]]]
];

// Weight guide: [grade, lightest GSM, heaviest GSM]. Typical trade ranges.
const WEIGHTS = [
  ["Tissue", 13, 40], ["Greaseproof Paper", 35, 60], ["Creamwove", 54, 70], ["Copier Paper", 70, 80],
  ["Chromo Paper", 70, 100], ["Brown Kraft", 40, 120], ["Maplitho", 54, 120], ["Art Paper", 90, 170],
  ["Art Card", 210, 350], ["FBB and SBS", 200, 400], ["Duplex Board", 200, 450], ["Kappa Board", 600, 1500]
];

// Sheet sizes: [label, width, length, unit]
const SIZES = [["A4", 210, 297, "mm"], ["A3", 297, 420, "mm"], ["18 × 23", 18, 23, "in"], ["22 × 28", 22, 28, "in"],
  ["20 × 30", 20, 30, "in"], ["23 × 36", 23, 36, "in"], ["25 × 36", 25, 36, "in"], ["30 × 40", 30, 40, "in"]];
