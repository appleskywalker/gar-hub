/**
 * Default slot values for every gar-hub content page. CREOS
 * /api/public/page-content/<pageKey> overrides any of these at
 * render time via lib/cmsCopy.ts. HTML placeholders in
 * content/<path>/index.html carry matching `{{slot}}` markers — do
 * not edit them by hand; re-run scripts/inject-slots.py after a
 * design update to regenerate both sides.
 *
 * page_key format: `gar-hub.<path>` with `/` → `.` as separator.
 */
import type { SlotMap } from './cmsCopy';

export const PAGE_SLOT_DEFAULTS: Record<string, SlotMap> = 
{
  "gar-hub.metal-lead": {
    "hero_headline": "LEAD",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.ind-marine": {
    "hero_headline": "MARINE &SHIPYARD",
    "section_1_title": "Equipment and plant we clear",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_5_title": "DECOMMISSIONING A YARD OR MARINE FACILITY?"
  },
  "gar-hub.demo": {
    "hero_headline": "PLANTDECOMMISSIONING",
    "section_1_title": "DEMOLITION SERVICES",
    "section_2_title": "FACILITY TYPES",
    "section_3_title": "SAFETY FIRST",
    "section_4_title": "PLAN YOUR DEMOLITION PROJECT"
  },
  "gar-hub.recycling": {
    "hero_headline": "INDUSTRIAL RECYCLING",
    "section_1_title": "RECYCLING SERVICES",
    "section_2_title": "MATERIALS",
    "section_3_title": "OUR PROCESS",
    "section_4_title": "READY TO RECYCLE?"
  },
  "gar-hub.metals-hta": {
    "hero_headline": "HIGH-TEMPERATUREALLOYS",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.metal-titanium": {
    "hero_headline": "TITANIUM",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.metal-tungsten-carbide": {
    "hero_headline": "TUNGSTENCARBIDE",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.contact": {
    "hero_headline": "CONTACTUS"
  },
  "gar-hub.transformer-value": {
    "hero_headline": "WHAT IS MY TRANSFORMERWORTH?",
    "section_1_title": "Five tiers, from scrap to retail",
    "section_2_title": "The reports that raise your offer",
    "section_3_title": "Beyond condition",
    "section_4_title": "A buyer with a price floor",
    "section_5_title": "Straight answers",
    "section_6_title": "Find out what yours is worth"
  },
  "gar-hub.metal-ferrous": {
    "hero_headline": "FERROUSSTEEL & IRON",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.metals": {
    "hero_headline": "METALSWE BUY",
    "section_1_title": "Eight streams, graded and poured",
    "section_2_title": "Four things that move the number",
    "section_3_title": "What comes across the weighbridge",
    "section_4_title": "Sell it, or keep it and toll it"
  },
  "gar-hub.transport": {
    "hero_headline": "HEAVYTRANSPORTATION",
    "section_1_title": "TRANSPORTATION SERVICES",
    "section_2_title": "EQUIPMENT",
    "section_3_title": "NEED A FREIGHT QUOTE?"
  },
  "gar-hub.privacy": {
    "hero_headline": "PRIVACYPOLICY"
  },
  "gar-hub.main-ar": {
    "hero_headline": "PLANT DECOMMISSIONING",
    "section_1_title": "OUR SERVICES",
    "section_2_title": "INDUSTRIES",
    "section_3_title": "JOIN OUR NEWSLETTER"
  },
  "gar-hub.main-ar.insights": {
    "hero_headline": "Field NotesFrom IndustrialAsset Work",
    "section_1_title": "How We Built a Recycling Stream Out of a Manufacturing Defect",
    "section_2_title": "5 Industrial Equipment Valuation Methods (And When Each Applies)",
    "section_3_title": "Plant Shutdown Checklist: The Full 90-Day Timeline",
    "section_4_title": "ITAR Compliance in Demilitarization: What Defense Contractors Need to Know",
    "section_5_title": "Scrap Value vs Recovery Value: The Difference That Costs Millions"
  },
  "gar-hub.main-ar.insights.scrap-value-vs-recovery-value": {
    "hero_headline": "Scrap Value vsRecovery ValueThe Difference That Costs Millions",
    "section_1_title": "What Is Scrap Value?",
    "section_2_title": "What Is Recovery Value?",
    "section_3_title": "Why the Gap Between Them Is So Wide",
    "section_4_title": "A Worked Example: 5-Ton Vertical Machining Center",
    "section_5_title": "When Scrap Is Actually the Right Answer",
    "section_6_title": "When Recovery Is Obviously the Right Answer",
    "section_7_title": "The Gray Zone: Where Most Inventory Falls",
    "section_8_title": "How We Decide Scrap vs. Recovery on Every Piece",
    "section_9_title": "Get Both Numbers on Your Inventory"
  },
  "gar-hub.main-ar.insights.industrial-equipment-valuation-methods": {
    "hero_headline": "5 Industrial EquipmentValuation Methods(And When Each Applies)",
    "section_1_title": "What Is Industrial Equipment Valuation?",
    "section_2_title": "Why the Valuation Method Matters",
    "section_3_title": "Method 1: Replacement Value (Also Called Replacement Cost New)",
    "section_4_title": "Method 2: Fair Market Value in Continued Use",
    "section_5_title": "Method 3: Fair Market Value in Exchange (Also Called FMV Removed)",
    "section_6_title": "Method 4: Orderly Liquidation Value",
    "section_7_title": "Method 5: Forced Liquidation Value (And Its Cousin, Scrap Value)",
    "section_8_title": "Side-by-Side: How the Five Methods Compare",
    "section_9_title": "How to Choose the Right Valuation Method",
    "section_10_title": "Common Valuation Mistakes We See",
    "section_11_title": "How Professional Appraisers Actually Work",
    "section_12_title": "Get the Right Number on Your Equipment"
  },
  "gar-hub.main-ar.insights.itar-compliance-demilitarization-defense-contractors": {
    "hero_headline": "ITAR Compliance inDemilitarizationA Defense Contractor's Guide",
    "section_1_title": "What Is ITAR?",
    "section_2_title": "Where ITAR and Demilitarization Overlap",
    "section_3_title": "Chain of Custody: The Non-Negotiable Baseline",
    "section_4_title": "The Documentation Auditors Actually Check",
    "section_5_title": "The 4 Most Common ITAR Compliance Failures in Demilitarization",
    "section_6_title": "Choosing a Demilitarization Contractor for ITAR-Controlled Work",
    "section_7_title": "The Cost of Getting ITAR Compliance Wrong",
    "section_8_title": "What Good ITAR Demilitarization Looks Like Operationally",
    "section_9_title": "Get a Scoped Proposal on Your Project"
  },
  "gar-hub.main-ar.insights.plant-shutdown-checklist-90-day-timeline": {
    "hero_headline": "Plant ShutdownChecklistA 90-Day Timeline",
    "section_1_title": "Why 90 Days Is the Right Planning Window for a Plant Shutdown",
    "section_2_title": "Overview: The 90-Day Plant Shutdown Timeline at a Glance",
    "section_3_title": "Weeks 13–11: Announcement & Planning",
    "section_4_title": "Weeks 10–9: Regulatory Notifications & Insurance",
    "section_5_title": "Weeks 8–7: Asset Inventory & Valuation",
    "section_6_title": "Weeks 6–5: Equipment Marketing & Buyer Outreach",
    "section_7_title": "Weeks 4–3: Physical Disposition & Liquidation",
    "section_8_title": "Weeks 2–1: Final Site Clearance & Documentation",
    "section_9_title": "Day 0 and After: Handoff",
    "section_10_title": "The 5 Most Common Plant Shutdown Mistakes",
    "section_11_title": "Get Help Running Your Shutdown"
  },
  "gar-hub.main-ar.case-studies.ammunition-defect-recycling": {
    "hero_headline": "How We Built aRecycling StreamOut of a Manufacturing Defect",
    "section_1_title": "The client's problem",
    "section_2_title": "Why other vendors said no",
    "section_3_title": "Why we said yes",
    "section_4_title": "What we built",
    "section_5_title": "The process gets copied",
    "section_6_title": "The next generation",
    "section_7_title": "Why this matters for you"
  },
  "gar-hub.main-ar.valuation": {
    "hero_headline": "Request aValuation",
    "section_1_title": "PROJECT DETAILS"
  },
  "gar-hub.magix": {
    "hero_headline": "MAGIX"
  },
  "gar-hub.scrap-metal": {
    "hero_headline": "SELL YOURSCRAP METAL",
    "section_1_title": "If it melts, we’ll price it",
    "section_2_title": "Every metal paid as what it is",
    "section_3_title": "Where the metal comes from",
    "section_4_title": "Straight to the melt",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what you have"
  },
  "gar-hub.scrap-metal.e-scrap": {
    "hero_headline": "SELL YOURE-SCRAP",
    "section_1_title": "Boards to base metal",
    "section_2_title": "The boards and the base metal, both",
    "section_3_title": "Where the e-scrap comes from",
    "section_4_title": "Straight to the metal",
    "section_5_title": "Buy outright or toll",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what e-scrap you have"
  },
  "gar-hub.scrap-metal.carbide": {
    "hero_headline": "SELL YOURTUNGSTEN CARBIDE",
    "section_1_title": "If it’s carbide, we want it",
    "section_2_title": "Not thrown in with the steel",
    "section_3_title": "Where the carbide comes from",
    "section_4_title": "Fewer hands in the middle",
    "section_5_title": "Buy outright or toll",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what carbide you have"
  },
  "gar-hub.scrap-metal.copper": {
    "hero_headline": "SELL YOURCOPPER SCRAP",
    "section_1_title": "Every grade priced on its own",
    "section_2_title": "Bright paid as bright, not as #2",
    "section_3_title": "Where the copper comes from",
    "section_4_title": "Straight to the melt",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what copper you have"
  },
  "gar-hub.scrap-metal.high-temp-alloys": {
    "hero_headline": "SELL YOURHIGH-TEMP ALLOYS",
    "section_1_title": "The scrap that pays on assay",
    "section_2_title": "Paid on assay, not on a guess",
    "section_3_title": "Where the alloys come from",
    "section_4_title": "Straight to the melt",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what alloys you have"
  },
  "gar-hub.scrap-metal.aluminum": {
    "hero_headline": "SELL YOURALUMINUM SCRAP",
    "section_1_title": "Every grade priced on its own",
    "section_2_title": "Paid as aluminum, not downgraded",
    "section_3_title": "Where the aluminum comes from",
    "section_4_title": "Straight to the melt",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what aluminum you have"
  },
  "gar-hub.scrap-metal.stainless": {
    "hero_headline": "SELL YOURSTAINLESS SCRAP",
    "section_1_title": "304, 316 and beyond",
    "section_2_title": "Paid on grade, with the reading to prove it",
    "section_3_title": "Where the stainless comes from",
    "section_4_title": "Straight to the melt",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what stainless you have"
  },
  "gar-hub.ind-pharmaceutical": {
    "hero_headline": "PHARMACEUTICAL",
    "section_1_title": "Equipment and plant we clear",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_5_title": "DECOMMISSIONING A LIFE-SCIENCE FACILITY?"
  },
  "gar-hub.ind-mining": {
    "hero_headline": "MINING &MINERALS",
    "section_1_title": "Equipment and plant we clear",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_5_title": "CLOSING A MINE OR MILL?"
  },
  "gar-hub.terms": {
    "hero_headline": "TERMS OFSERVICE"
  },
  "gar-hub.industries": {
    "hero_headline": "INDUSTRIESWE SERVE",
    "section_1_title": "Where we work",
    "section_2_title": "Sectors covered by our core service pages",
    "section_3_title": "Whatever the sector, the job is the same shape",
    "section_4_title": "NOT SURE WHICH BOX YOUR SITE FITS?"
  },
  "gar-hub.recoverable": {
    "hero_headline": "THEPLATFORM",
    "section_1_title": "Every asset tagged, from intake to disposition",
    "section_2_title": "Your own login, not a PDF at the end",
    "section_3_title": "Nobody else in this trade offers it",
    "section_4_title": "WANT TO SEE IT?"
  },
  "gar-hub.ingot": {
    "hero_headline": "INGOT &CUSTOM ALLOY",
    "section_1_title": "Formats",
    "section_2_title": "Commodity metal and alloy to specification",
    "section_3_title": "The chemistry is checked by someone else",
    "section_4_title": "Poured, not traded",
    "section_5_title": "The case for buying recovered metal"
  },
  "gar-hub.metal-brass-bronze": {
    "hero_headline": "BRASS &BRONZE",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.mfg": {
    "hero_headline": "MANUFACTURING ASSET RECOVERY",
    "section_1_title": "YOUR SITUATION",
    "section_2_title": "OUR SERVICES",
    "section_3_title": "MANUFACTURING EQUIPMENT",
    "section_4_title": "MANUFACTURING CHALLENGES?"
  },
  "gar-hub.aero": {
    "hero_headline": "AEROSPACE ASSET RECOVERY",
    "section_1_title": "SPECIALIZED SOLUTIONS",
    "section_2_title": "COMPLIANCE & SECURITY",
    "section_3_title": "AEROSPACE REQUIREMENTS?"
  },
  "gar-hub.about": {
    "hero_headline": "ABOUTG.A. RITTENHOUSE",
    "section_1_title": "A smelter with a recovery division"
  },
  "gar-hub.ind-chemical": {
    "hero_headline": "CHEMICAL &PETROCHEMICAL",
    "section_1_title": "Equipment and plant we clear",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_5_title": "CLOSING A CHEMICAL OR PETROCHEMICAL UNIT?"
  },
  "gar-hub.scrap-transformers": {
    "hero_headline": "SCRAP ELECTRICTRANSFORMERS",
    "section_1_title": "The problem with selling scrap transformers to a yard",
    "section_2_title": "Paid on the copper, aluminum and steel",
    "section_3_title": "If it’s past saving, we still want it",
    "section_4_title": "No middleman between your scrap and the melt",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us what you have"
  },
  "gar-hub.range-brass-recycling": {
    "hero_headline": "RANGE BRASSRECYCLING",
    "section_1_title": "If it gets shot, we’ll take the brass",
    "section_2_title": "Every case paid as what it is",
    "section_3_title": "Pickup to ingot",
    "section_4_title": "Straight to the melt",
    "section_5_title": "Buy outright or toll",
    "section_6_title": "Most ranges have us do the cleanup too",
    "section_7_title": "Straight answers",
    "section_8_title": "Tell us what you have"
  },
  "gar-hub.metal-aluminum": {
    "hero_headline": "ALUMINUM",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.downloads-ar": {
    "hero_headline": "DOWNLOADS& COLLATERAL"
  },
  "gar-hub.surplus-transformers": {
    "hero_headline": "OBSOLETE & SURPLUSTRANSFORMERS",
    "section_1_title": "Every yard has a few of these",
    "section_2_title": "Stored equipment loses value",
    "section_3_title": "What makes surplus worth more",
    "section_4_title": "One unit or a whole yard",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us what’s in the yard"
  },
  "gar-hub.ind-food-beverage": {
    "hero_headline": "FOOD &BEVERAGE",
    "section_1_title": "Equipment and plant we clear",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_5_title": "CLOSING OR CONSOLIDATING A PLANT?"
  },
  "gar-hub.ind-pulp-paper": {
    "hero_headline": "PULP &PAPER",
    "section_1_title": "Equipment and plant we clear",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_5_title": "CLOSING A MILL?"
  },
  "gar-hub.toll-melting": {
    "hero_headline": "TOLLMELTING",
    "section_1_title": "Your metal in. Your metal back.",
    "section_2_title": "Three furnaces, because one will not do",
    "section_3_title": "Alloy families we will run",
    "section_4_title": "Verified by an independent laboratory",
    "section_5_title": "Your lot, run on its own",
    "section_6_title": "When tolling is the wrong call"
  },
  "gar-hub.burnt-out-transformers": {
    "hero_headline": "BURNT-OUTTRANSFORMERS",
    "section_1_title": "However it died, we’ll look at it",
    "section_2_title": "The windings are still there",
    "section_3_title": "From failed unit to offer",
    "section_4_title": "We take it off your hands",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us about the failed unit"
  },
  "gar-hub.cms": {
    "hero_headline": "GAR CMS"
  },
  "gar-hub.sell-transformers": {
    "hero_headline": "WE BUYTRANSFORMERS",
    "section_1_title": "If it moved power, we'll look at it",
    "section_2_title": "What actually raises your number",
    "section_3_title": "Whatever shape it’s in",
    "section_4_title": "Tell us what you have",
    "section_5_title": "GOT IT — REFERENCE ' + j.reference + '"
  },
  "gar-hub.outdoor-range-berm-recovery": {
    "hero_headline": "OUTDOOR RANGE &BERM RECOVERY",
    "section_1_title": "Every kind of backstop",
    "section_2_title": "The lead comes out, the soil goes back",
    "section_3_title": "A backstop that still stops rounds",
    "section_4_title": "From berm to furnace",
    "section_5_title": "We run it, start to finish",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us about your range"
  },
  "gar-hub.petro": {
    "hero_headline": "OIL & GAS DECOMMISSIONING",
    "section_1_title": "SPECIALIZED SOLUTIONS",
    "section_2_title": "OUR SERVICES",
    "section_3_title": "ENERGY SECTOR CHALLENGES?"
  },
  "gar-hub.ammo": {
    "hero_headline": "AMMUNITION DEMILITARIZATION",
    "section_1_title": "SPECIALIZED SOLUTIONS",
    "section_2_title": "OUR SERVICES",
    "section_3_title": "RANGE BRASS, CLEANUP & BULLET POPPING",
    "section_4_title": "AMMUNITION INDUSTRY NEEDS?"
  },
  "gar-hub.ar": {
    "hero_headline": "INDUSTRIAL ASSET RECOVERY",
    "section_1_title": "ASSET RECOVERY SERVICES",
    "section_2_title": "OUR PROCESS",
    "section_3_title": "EQUIPMENT WE RECOVER",
    "section_4_title": "READY TO RECOVER VALUE?"
  },
  "gar-hub.metal-copper": {
    "hero_headline": "COPPER",
    "section_1_title": "The shape it actually turns up in",
    "section_2_title": "How the trade grades it",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_5_title": "We take more than one metal"
  },
  "gar-hub.shooting-range-cleanup": {
    "hero_headline": "SHOOTING RANGECLEANUP",
    "section_1_title": "We quarterback the entire project",
    "section_2_title": "Everything that stopped downrange",
    "section_3_title": "Berms, backstops and the soil behind them",
    "section_4_title": "Traps serviced, lead dust contained",
    "section_5_title": "From berm to furnace",
    "section_6_title": "Lead doesn’t leave loose ends",
    "section_7_title": "The metal is worth something",
    "section_8_title": "Straight answers",
    "section_9_title": "Tell us about your range"
  },
  "gar-hub.smelting": {
    "hero_headline": "SECONDARYSMELTING",
    "section_1_title": "Scrap in. Verified metal out.",
    "section_2_title": "Three furnaces, chosen per lot",
    "section_3_title": "From weighbridge to poured metal",
    "section_4_title": "The furnaces, working",
    "section_5_title": "Sell it to us, or keep it and pay us to melt it",
    "section_6_title": "Owning the furnace changes the offer"
  },
  "gar-hub.main": {
    "hero_headline": "WE OWN THE FURNACE",
    "section_1_title": "What we do with it",
    "section_2_title": "INDUSTRIES",
    "section_3_title": "JOIN OUR NEWSLETTER"
  },
  "gar-hub.consult": {
    "hero_headline": "INDUSTRIAL CONSULTING",
    "section_1_title": "CONSULTING SERVICES",
    "section_2_title": "INDUSTRY KNOWLEDGE",
    "section_3_title": "LET'S DISCUSS YOUR PROJECT"
  },
  "gar-hub.downloads": {
    "hero_headline": "DOWNLOADS& COLLATERAL"
  },
  "gar-hub.indoor-range-cleanup": {
    "hero_headline": "INDOOR RANGECLEANUP",
    "section_1_title": "Traps, dust and the metal inside",
    "section_2_title": "Lead you can’t see is the problem",
    "section_3_title": "In, serviced, out",
    "section_4_title": "We run it, start to finish",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us about your range"
  },
  "gar-hub.ind-power-utility": {
    "hero_headline": "POWER &UTILITY",
    "section_1_title": "Equipment and plant we clear",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_5_title": "RETIRING GENERATING OR SUBSTATION ASSETS?"
  },
  "gar-hub.bullet-popping": {
    "hero_headline": "BULLET POPPING& LIVE ROUND DEMIL",
    "section_1_title": "The rounds nobody else wants",
    "section_2_title": "Defective, surplus or just unwanted",
    "section_3_title": "Popped, then melted",
    "section_4_title": "Inert brass and lead, melted",
    "section_5_title": "Why it comes back to the furnace",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what needs popping"
  },
  "gar-hub.demil": {
    "hero_headline": "DEMILITARIZATION SERVICES",
    "section_1_title": "DEMILITARIZATION SERVICES",
    "section_2_title": "COMPLIANCE & SECURITY",
    "section_3_title": "EQUIPMENT TYPES",
    "section_4_title": "RANGE BRASS, CLEANUP & BULLET POPPING",
    "section_5_title": "DEMILITARIZATION REQUIREMENTS?"
  }
}
;

/** Convert a content dir path (as the dynamic route receives) to its page_key. */
export function pageKeyForPath(contentPath: string): string {
  return 'gar-hub.' + contentPath.split('/').join('.');
}