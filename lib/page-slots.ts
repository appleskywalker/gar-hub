/**
 * Default slot values for every gar-hub content page. CREOS
 * /api/public/page-content/<pageKey> overrides any of these at
 * render time via lib/cmsCopy.ts. HTML placeholders in
 * content/<path>/index.html carry matching `{{slot}}` markers — do
 * not edit them by hand; re-run scripts/inject-slots.py after a
 * design update to regenerate both sides.
 *
 * page_key format: `gar-hub.<path>` with `/` → `.` as separator.
 *
 * Phase 3.5 slots: hero_headline, section_N_title.
 * Phase 3.6 slots: hero_lead_html, section_N_lead_html (raw HTML,
 * passes <strong>/<em>/<a> through unchanged).
 */
import type { SlotMap } from './cmsCopy';

export const PAGE_SLOT_DEFAULTS: Record<string, SlotMap> = 
{
  "gar-hub.metal-lead": {
    "hero_headline": "LEAD",
    "hero_lead_html": "Shielding, ballast, industrial lead.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Lead is straightforward metal handled under controlled conditions. Tell us what it came off before it moves &mdash; shielding out of a radiographic bay and ballast off a vessel are the same element and very different jobs.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Rotary, under controlled handling. Poured to ingot or pig for industrial reuse.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.ind-marine": {
    "hero_headline": "MARINE &SHIPYARD",
    "hero_lead_html": "Dry dock plant, cranes, fabrication, marine engines.",
    "section_1_title": "Equipment and plant we clear",
    "section_1_lead_html": "Yards carry an unusual mix: very heavy fixed plant, a fabrication shop full of resaleable machine tools, and more bronze and copper than most people expect. Our first liquidation was a marine diesel operation, so this is familiar ground.",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_4_lead_html": "Most closures cut across more than one of these. <a href=\"/industries/\">All industries we serve.</a>",
    "section_5_title": "DECOMMISSIONING A YARD OR MARINE FACILITY?",
    "section_5_lead_html": "The fabrication shop and the non-ferrous usually carry the value. Send us an equipment list."
  },
  "gar-hub.demo": {
    "hero_headline": "PLANTDECOMMISSIONING",
    "hero_lead_html": "Complete facility decommissioning and demolition services. From surgical selective dismantlement to total site clearance—executed with precision, safety, and environmental responsibility.",
    "section_1_title": "DEMOLITION SERVICES",
    "section_2_title": "FACILITY TYPES",
    "section_3_title": "SAFETY FIRST",
    "section_4_title": "PLAN YOUR DEMOLITION PROJECT",
    "section_4_lead_html": "Contact us for a site assessment and detailed project proposal tailored to your facility and timeline."
  },
  "gar-hub.recycling": {
    "hero_headline": "INDUSTRIAL RECYCLING",
    "hero_lead_html": "Environmentally responsible processing of industrial materials. From ferrous and non-ferrous metals to electronics and hazardous materials—we ensure compliance while maximizing material value recovery.",
    "section_1_title": "RECYCLING SERVICES",
    "section_2_title": "MATERIALS",
    "section_3_title": "OUR PROCESS",
    "section_4_title": "READY TO RECYCLE?",
    "section_4_lead_html": "Contact us today for competitive pricing on your industrial recyclables or to schedule a plant cleanout."
  },
  "gar-hub.metals-hta": {
    "hero_headline": "HIGH-TEMPERATUREALLOYS",
    "hero_lead_html": "Inconel, Hastelloy, Waspaloy, Ren&eacute;, Stellite.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Superalloys are the highest value per pound we take, and the stream where provenance is worth the most. A turbine section with a known history and a bin labelled &lsquo;nickel alloy&rsquo; are not the same offer, because one of them carries an uncertainty discount and the other does not.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Kept as a separated stream. Chemistry on anything blended to a specification is verified by an independent laboratory before it ships. Controlled articles go through documented demilitarization first.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.metal-titanium": {
    "hero_headline": "TITANIUM",
    "hero_lead_html": "Ti-6Al-4V and CP grades. Keep them apart.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Titanium rewards separation more than almost anything else we take. Alloy and commercially pure material look similar and price very differently, so a mixed container is graded as whatever the cheapest thing in it is. If you know what you have, say so &mdash; and if you do not, keep it apart until someone checks.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Handled as a separated stream. Where a lot is a controlled article rather than plain scrap, it goes through documented demilitarization before it is anywhere near a furnace.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.metal-tungsten-carbide": {
    "hero_headline": "TUNGSTENCARBIDE",
    "hero_lead_html": "Inserts, tooling, wear parts.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Carbide is the densest value per drum we handle, and the one most often thrown in a steel bin by mistake. A five-gallon pail of used inserts is worth calling about; the freight almost never decides it.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Handled as a separated stream rather than charged with general feed. Confirm the route with us before shipping so the lot is not down-graded on arrival.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.contact": {
    "hero_headline": "CONTACTUS",
    "hero_lead_html": "Talk to the people who actually price it."
  },
  "gar-hub.transformer-value": {
    "hero_headline": "WHAT IS MY TRANSFORMERWORTH?",
    "hero_lead_html": "The same transformer can be worth its scrap metal or many times that, depending on what you can prove about it. Here&rsquo;s how buyers actually decide &mdash; and what you can do to move your number up.",
    "section_1_title": "Five tiers, from scrap to retail",
    "section_2_title": "The reports that raise your offer",
    "section_3_title": "Beyond condition",
    "section_4_title": "A buyer with a price floor",
    "section_4_lead_html": "A dealer can only pay what they think they can resell a unit for. If it doesn&rsquo;t sell, they lose.",
    "section_5_title": "Straight answers",
    "section_6_title": "Find out what yours is worth",
    "section_6_lead_html": "Only your name and email are required. If all you have is a photo of the nameplate, send that &mdash; we&rsquo;ll read it and come back to you with a written offer within two business days."
  },
  "gar-hub.metal-ferrous": {
    "hero_headline": "FERROUSSTEEL & IRON",
    "hero_lead_html": "Structural, plate, cast iron, machine bases.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Ferrous is the tonnage on almost every teardown &mdash; the steel that has to move before anything else can. It is rarely the most valuable metal on a site, but it is usually the one deciding your schedule, so we clear it first and price it plainly.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Charged for melt or moved as prepared ferrous depending on size and grade. Cut to charge on site where the piece is too large to move whole.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.metals": {
    "hero_headline": "METALSWE BUY",
    "hero_lead_html": "From a single skid to a whole plant.",
    "section_1_title": "Eight streams, graded and poured",
    "section_1_lead_html": "From a single skid to a whole plant. We buy loose, prepared and still-installed material &mdash; and because we melt it ourselves, we can price it without finding a buyer first. Each stream has its own page: the forms it arrives in, how the trade grades it, and which furnace it goes to.",
    "section_2_title": "Four things that move the number",
    "section_3_title": "What comes across the weighbridge",
    "section_4_title": "Sell it, or keep it and toll it"
  },
  "gar-hub.transport": {
    "hero_headline": "HEAVYTRANSPORTATION",
    "hero_lead_html": "Specialized logistics for oversized and heavy industrial equipment. Complete rigging, hauling, and freight management with all permits, escorts, and route planning handled.",
    "section_1_title": "TRANSPORTATION SERVICES",
    "section_2_title": "EQUIPMENT",
    "section_3_title": "NEED A FREIGHT QUOTE?",
    "section_3_lead_html": "Contact us with your equipment dimensions, weight, and pickup/delivery locations for a competitive quote."
  },
  "gar-hub.privacy": {
    "hero_headline": "PRIVACYPOLICY",
    "hero_lead_html": "What we collect, and what we do with it."
  },
  "gar-hub.main-ar": {
    "hero_headline": "PLANT DECOMMISSIONING",
    "hero_lead_html": "INDUSTRIAL ASSET RECOVERY &amp; SITE CLEARANCE",
    "section_1_title": "OUR SERVICES",
    "section_2_title": "INDUSTRIES",
    "section_3_title": "JOIN OUR NEWSLETTER",
    "section_3_lead_html": "Get industry insights, market updates, and exclusive offers delivered to your inbox."
  },
  "gar-hub.main-ar.insights": {
    "hero_headline": "Field NotesFrom IndustrialAsset Work",
    "hero_lead_html": "Case studies, regulatory analysis, and technical reflections from three decades of industrial asset recovery, demilitarization, plant decommissioning, and complex disposition work. Written for the plant managers, procurement leads, and defense-adjacent operators we work with every day.",
    "section_1_title": "How We Built a Recycling Stream Out of a Manufacturing Defect",
    "section_1_lead_html": "An ammunition manufacturer had five-foot cubic boxes of loaded rejects that no other vendor would take. We designed a proprietary demilitarization process, watched competitors copy it, then rebuilt from scratch. What the current-generation process does differently.",
    "section_2_title": "5 Industrial Equipment Valuation Methods (And When Each Applies)",
    "section_2_lead_html": "Industrial equipment valuation isn't one number — it's five. Replacement value, fair market value in continued use, fair market value in exchange, orderly liquidation, and forced/scrap. When each applies, how professional appraisers pick, and the mistakes we see most often.",
    "section_3_title": "Plant Shutdown Checklist: The Full 90-Day Timeline",
    "section_3_lead_html": "Ninety days is the right planning window for a plant shutdown. Compress it and value drops. Extend it and momentum evaporates. Here's the week-by-week checklist we run when we're the disposition partner, plus the five most common mistakes.",
    "section_4_title": "ITAR Compliance in Demilitarization: What Defense Contractors Need to Know",
    "section_4_lead_html": "If your company makes, imports, brokers, or holds anything on the U.S. Munitions List, ITAR shapes how you dispose of it. Chain-of-custody requirements, documentation standards, the four most common failures, and what auditors actually check.",
    "section_5_title": "Scrap Value vs Recovery Value: The Difference That Costs Millions",
    "section_5_lead_html": "Most plant managers use these terms interchangeably. They aren't the same. The gap between them — often 5× to 20× on the same piece of equipment — is the single biggest lever on the economics of an asset disposition project. Worked example inside."
  },
  "gar-hub.main-ar.insights.scrap-value-vs-recovery-value": {
    "hero_headline": "Scrap Value vsRecovery ValueThe Difference That Costs Millions",
    "hero_lead_html": "Most plant managers use scrap value and recovery value interchangeably. They aren't. They're two different numbers, and the gap between them — often 5× to 20× on the same piece of equipment — is the single biggest lever on the economics of an asset disposition project.",
    "section_1_title": "What Is Scrap Value?",
    "section_1_lead_html": "<strong>Scrap value</strong> is what a piece of industrial equipment is worth by weight, sold to a metals recycler for the raw material content — ferrous, non-ferrous, or a mix. Scrap value ignores the equipment's function, condition, technology generation, or utility to any operator. It's pure commodity value.",
    "section_2_title": "What Is Recovery Value?",
    "section_2_lead_html": "<strong>Recovery value</strong> is what the same piece of equipment is worth as a piece of equipment — sold to an operator who wants to use it for its intended function, or to a dealer who wants to resell it to such an operator. Recovery value reflects the utility of the equipment, not just its material content.",
    "section_3_title": "Why the Gap Between Them Is So Wide",
    "section_3_lead_html": "Industrial equipment carries value beyond its material content because someone spent money on engineering, manufacturing, tolerancing, calibration, and installation. That embedded work is what makes it useful. Recovery value captures some fraction of that embedded work; scrap value captures none of it.",
    "section_4_title": "A Worked Example: 5-Ton Vertical Machining Center",
    "section_4_lead_html": "Consider a Haas VF-4SS vertical machining center, roughly ten years old, well-maintained, complete with tooling, in operating condition on a Texas manufacturing floor.",
    "section_5_title": "When Scrap Is Actually the Right Answer",
    "section_5_lead_html": "Not every piece of equipment justifies the effort of finding a proper buyer. Scrap is the right answer when:",
    "section_6_title": "When Recovery Is Obviously the Right Answer",
    "section_6_lead_html": "Recovery is the right answer when:",
    "section_7_title": "The Gray Zone: Where Most Inventory Falls",
    "section_7_lead_html": "Any real plant closure or disposition project involves inventory that isn't cleanly on either side. Some equipment obviously scraps; some obviously sells; a lot of equipment sits in the middle. That's where the valuation-and-tiering work pays off. Every piece gets a scrap value <em>and</em> a recovery value, and the disposition decision follows the numbers.",
    "section_8_title": "How We Decide Scrap vs. Recovery on Every Piece",
    "section_8_lead_html": "Our internal decision framework runs on four inputs per piece:",
    "section_9_title": "Get Both Numbers on Your Inventory",
    "section_9_lead_html": "Every serious disposition decision benefits from having both the scrap number and the recovery number in front of you. The gap between them is where the recovery-partner value shows up — and where the missed opportunities live."
  },
  "gar-hub.main-ar.insights.industrial-equipment-valuation-methods": {
    "hero_headline": "5 Industrial EquipmentValuation Methods(And When Each Applies)",
    "hero_lead_html": "Industrial equipment valuation isn't one number. It's five different numbers, and using the wrong method for the situation is the single most common mistake we see when clients try to price idle assets. Here's how the five methods differ, when each one applies, and how professional appraisers actually decide.",
    "section_1_title": "What Is Industrial Equipment Valuation?",
    "section_1_lead_html": "<strong>Industrial equipment valuation</strong> is the process of assigning a defensible dollar figure to capital machinery for a specific business purpose — insurance coverage, financial reporting, sale, acquisition, tax basis, disposition, or asset recovery. The critical word is <em>purpose</em>. The same forklift, CNC machine, or process line has a materially different value depending on why you're valuing it and who the buyer or beneficiary is.",
    "section_2_title": "Why the Valuation Method Matters",
    "section_2_lead_html": "The gap between the highest and lowest defensible valuation on a piece of industrial equipment is routinely 5×, sometimes 20×. A CNC lathe might carry a $180,000 replacement value, a $110,000 fair market value in continued use, a $65,000 fair market value in exchange, a $42,000 orderly liquidation value, an $18,000 forced liquidation value, and $2,400 in scrap. All six numbers are correct — they answer six different questions.",
    "section_3_title": "Method 1: Replacement Value (Also Called Replacement Cost New)",
    "section_3_lead_html": "<strong>Replacement value</strong> answers the question: <em>\"If this equipment vanished tomorrow, what would it cost to buy and install an equivalent unit brand new, at today's prices?\"</em>",
    "section_4_title": "Method 2: Fair Market Value in Continued Use",
    "section_4_lead_html": "<strong>Fair market value in continued use</strong> answers: <em>\"What would a willing buyer pay for this equipment if it stays in place and continues doing the exact same work it's doing now?\"</em>",
    "section_5_title": "Method 3: Fair Market Value in Exchange (Also Called FMV Removed)",
    "section_5_lead_html": "<strong>Fair market value in exchange</strong> answers: <em>\"What would a willing buyer pay for this equipment removed from its current location, transported, and set up somewhere else?\"</em>",
    "section_6_title": "Method 4: Orderly Liquidation Value",
    "section_6_lead_html": "<strong>Orderly liquidation value (OLV)</strong> answers: <em>\"What would this equipment realize in a well-marketed sale over a defined selling window — typically 60 to 180 days — with reasonable time to reach the buyer pool?\"</em>",
    "section_7_title": "Method 5: Forced Liquidation Value (And Its Cousin, Scrap Value)",
    "section_7_lead_html": "<strong>Forced liquidation value (FLV)</strong> answers: <em>\"What would this equipment realize in a rapid, time-compressed sale — auction or single-buyer disposition within 30 to 60 days?\"</em>",
    "section_8_title": "Side-by-Side: How the Five Methods Compare",
    "section_9_title": "How to Choose the Right Valuation Method",
    "section_9_lead_html": "The right method depends on three questions:",
    "section_10_title": "Common Valuation Mistakes We See",
    "section_11_title": "How Professional Appraisers Actually Work",
    "section_11_lead_html": "Formal industrial equipment appraisals follow the <a href=\"https://www.appraisalfoundation.org/imis/TAF/USPAP/USPAP.aspx\" rel=\"noopener nofollow\" target=\"_blank\">Uniform Standards of Professional Appraisal Practice (USPAP)</a> when a defensible written report is required. A certified appraisal typically includes:",
    "section_12_title": "Get the Right Number on Your Equipment",
    "section_12_lead_html": "If you're facing an insurance renewal, an acquisition, a disposition, or a plant closure, the valuation method matters more than the person doing the valuation. Get the method right and the rest follows."
  },
  "gar-hub.main-ar.insights.itar-compliance-demilitarization-defense-contractors": {
    "hero_headline": "ITAR Compliance inDemilitarizationA Defense Contractor's Guide",
    "hero_lead_html": "If your company makes, imports, brokers, or holds anything on the U.S. Munitions List, ITAR shapes how you dispose of it. Get chain-of-custody wrong and you're looking at civil penalties, criminal exposure, or worst case — export-license suspension. Here's how ITAR-compliant demilitarization actually works and what auditors check for.",
    "section_1_title": "What Is ITAR?",
    "section_1_lead_html": "The <strong>International Traffic in Arms Regulations (ITAR)</strong> are a set of U.S. federal regulations, codified at 22 CFR Parts 120–130, that govern the manufacture, export, temporary import, and brokering of \"defense articles\" and \"defense services\" enumerated on the U.S. Munitions List (USML). ITAR is administered by the State Department's Directorate of Defense Trade Controls (DDTC).",
    "section_2_title": "Where ITAR and Demilitarization Overlap",
    "section_2_lead_html": "ITAR touches demilitarization at three specific points:",
    "section_3_title": "Chain of Custody: The Non-Negotiable Baseline",
    "section_3_lead_html": "<strong>Chain of custody</strong> is the auditable record of who had physical control of each article at each point in time, from manufacturer's floor to final disposition. For ITAR-controlled inventory, chain of custody needs to be:",
    "section_4_title": "The Documentation Auditors Actually Check",
    "section_4_lead_html": "ITAR audits vary by regulator and by contract, but there's a common core of documentation that gets pulled every time:",
    "section_5_title": "The 4 Most Common ITAR Compliance Failures in Demilitarization",
    "section_6_title": "Choosing a Demilitarization Contractor for ITAR-Controlled Work",
    "section_6_lead_html": "What a vendor actually needs scales with the article class. Verify, at minimum:",
    "section_7_title": "The Cost of Getting ITAR Compliance Wrong",
    "section_7_lead_html": "Civil penalties for ITAR violations can reach hundreds of thousands of dollars per violation. Criminal penalties for willful violations can include multi-year federal prison sentences and multi-million dollar fines. Export-license suspensions can shut down a defense contractor's ability to do business with the federal government or with foreign allies. Consent agreements — the DDTC's usual settlement tool — commonly include multi-year monitoring, expensive third-party compliance oversight, and public disclosure obligations that damage brand and customer trust for years.",
    "section_8_title": "What Good ITAR Demilitarization Looks Like Operationally",
    "section_8_lead_html": "An ITAR-compliant demilitarization project has a predictable rhythm:",
    "section_9_title": "Get a Scoped Proposal on Your Project",
    "section_9_lead_html": "ITAR-controlled disposition work happens quietly, for good reasons. If you're carrying inventory that needs to be handled properly — QC rejects, end-of-lifecycle articles, decommissioned equipment, contract-completion residuals — the earlier we're brought in, the cleaner the paperwork and the cheaper the project."
  },
  "gar-hub.main-ar.insights.plant-shutdown-checklist-90-day-timeline": {
    "hero_headline": "Plant ShutdownChecklistA 90-Day Timeline",
    "hero_lead_html": "Ninety days is the right planning window for a plant shutdown. Less than that, you'll leave money and options on the table. More than that, timelines slip and buyer momentum evaporates. Here's the week-by-week plant shutdown checklist we run when we're the disposition partner — with the five most common mistakes and how to avoid them.",
    "section_1_title": "Why 90 Days Is the Right Planning Window for a Plant Shutdown",
    "section_1_lead_html": "Every plant shutdown we work on falls into one of three timeline buckets: under 30 days, 60 to 120 days, or 6 months plus. The 90-day window is where the economics are best. Here's why.",
    "section_2_title": "Overview: The 90-Day Plant Shutdown Timeline at a Glance",
    "section_3_title": "Weeks 13–11: Announcement & Planning",
    "section_3_lead_html": "The first three weeks are almost entirely paper and people, not equipment. But every mistake made here compounds for the remaining 75 days.",
    "section_4_title": "Weeks 10–9: Regulatory Notifications & Insurance",
    "section_4_lead_html": "Regulatory paperwork moves at government cadence, which is slower than your Gantt chart. Get filings in early or the 90-day window compresses.",
    "section_5_title": "Weeks 8–7: Asset Inventory & Valuation",
    "section_5_lead_html": "Now the equipment work starts in earnest. The goal at the end of week 7 is a complete equipment schedule with valuations attached.",
    "section_6_title": "Weeks 6–5: Equipment Marketing & Buyer Outreach",
    "section_6_lead_html": "Two full weeks of marketing before physical disposition begins.",
    "section_7_title": "Weeks 4–3: Physical Disposition & Liquidation",
    "section_7_lead_html": "Two weeks of concentrated movement. Tier-1 buyers arrive to remove their purchases (with proper rigging and insurance). Tier-2 auction happens live or online. Tier-3 scrap contractors begin removing.",
    "section_8_title": "Weeks 2–1: Final Site Clearance & Documentation",
    "section_8_lead_html": "Everything remaining gets removed. Equipment that didn't sell gets scrapped or donated. The site gets swept — literally.",
    "section_9_title": "Day 0 and After: Handoff",
    "section_9_lead_html": "Empty facility. Final walkthrough with the landlord (or with your commercial real estate broker if the property is going on the market). Utilities transferred or terminated. Insurance switched to vacant-building or terminated. Employee separation paperwork closed. All disposition proceeds accounted for and reported to accounting.",
    "section_10_title": "The 5 Most Common Plant Shutdown Mistakes",
    "section_11_title": "Get Help Running Your Shutdown",
    "section_11_lead_html": "A plant shutdown is a project. It has milestones, dependencies, budgets, and stakeholders. It rewards preparation and punishes improvisation. If you're inside the 90-day window (or the 6-month window, or the 12-month window), the earlier the disposition partner is engaged the better the outcome."
  },
  "gar-hub.main-ar.case-studies.ammunition-defect-recycling": {
    "hero_headline": "How We Built aRecycling StreamOut of a Manufacturing Defect",
    "hero_lead_html": "A manufacturer had five-foot cubic boxes of loaded ammunition — manufacturing rejects that no vendor would take. We designed a proprietary demilitarization process to handle them. Then competitors copied it. Then we rebuilt it.",
    "section_1_title": "The client's problem",
    "section_1_lead_html": "An ammunition manufacturer approached us with a problem that had been growing quietly for months: they had accumulated dozens of five-foot cubic boxes full of loaded rounds — manufacturing defects that couldn't be sold, couldn't be shipped through normal channels, and couldn't be scrapped through any of the recycling vendors they had already contacted.",
    "section_2_title": "Why other vendors said no",
    "section_2_lead_html": "The reasons split roughly into three:",
    "section_3_title": "Why we said yes",
    "section_3_lead_html": "Two things drove our decision.",
    "section_4_title": "What we built",
    "section_4_lead_html": "We designed a process specifically for handling manufacturing-defect loaded ammunition — a controlled disassembly workflow that separated recoverable components (brass casings, lead cores, gilding metal) from destroyable components (propellant, primers) under regulated conditions.",
    "section_5_title": "The process gets copied",
    "section_5_lead_html": "Within a couple of years, we started seeing similar approaches offered by other vendors. Some elements had clearly been reverse-engineered from watching how our shipments moved. Others were parallel invention. Either way: the category we had built was no longer ours exclusively.",
    "section_6_title": "The next generation",
    "section_6_lead_html": "Rather than defend the original process, we retired it internally and rebuilt.",
    "section_7_title": "Why this matters for you",
    "section_7_lead_html": "If you're a defense-adjacent manufacturer with an accumulating problem — QC rejects, decommissioned inventory, end-of-lifecycle munitions or components — the question isn't whether it can be handled. It can. The question is whether you're working with the vendor who invented the category or a vendor who copied its first iteration."
  },
  "gar-hub.main-ar.valuation": {
    "hero_headline": "Request aValuation",
    "hero_lead_html": "Tell us what you have. Quantities, storage condition, timeline pressure, industry. If it's industrial and it can be recovered, demilitarized, or dispositioned, it's in our wheelhouse.",
    "section_1_title": "PROJECT DETAILS",
    "section_1_lead_html": "Fields marked with an orange asterisk are required."
  },
  "gar-hub.magix": {
    "hero_headline": "MAGIX",
    "hero_lead_html": "Inventory • Invoicing • Recycling • Reporting"
  },
  "gar-hub.scrap-metal": {
    "hero_headline": "SELL YOURSCRAP METAL",
    "hero_lead_html": "Ferrous and non-ferrous, loose or by the roll-off. We buy industrial scrap from plants, demolition crews, utilities and recyclers &mdash; and melt it in our own Houston furnace, so there is no broker between your yard and the smelter.",
    "section_1_title": "If it melts, we’ll price it",
    "section_2_title": "Every metal paid as what it is",
    "section_2_lead_html": "A mixed load is normal &mdash; a demolition pile or a plant clean-out is never one clean metal. We sort and grade it before we price it.",
    "section_3_title": "Where the metal comes from",
    "section_4_title": "Straight to the melt",
    "section_4_lead_html": "Most scrap buyers are a stop on the way to somebody else&rsquo;s smelter. We are the smelter.",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what you have",
    "section_7_lead_html": "Only your name, email and the kind of metal are required. A photo of the pile or the load is the fastest way to a number."
  },
  "gar-hub.scrap-metal.e-scrap": {
    "hero_headline": "SELL YOURE-SCRAP",
    "hero_lead_html": "Populated boards, memory and cards, telecom and server gear, and the copper and brass inside electronics. We buy the whole range, grade it, and recover the metal in our own Houston furnace operation.",
    "section_1_title": "Boards to base metal",
    "section_2_title": "The boards and the base metal, both",
    "section_2_lead_html": "Electronics are a stack of different values &mdash; high-grade boards and memory, low-grade power boards, and the copper, brass and aluminum in the chassis and transformers.",
    "section_3_title": "Where the e-scrap comes from",
    "section_4_title": "Straight to the metal",
    "section_4_lead_html": "Most e-scrap buyers are a stop on the way to somebody else&rsquo;s recovery. We run our own furnace operation for the base metal.",
    "section_5_title": "Buy outright or toll",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what e-scrap you have",
    "section_7_lead_html": "Only your name, email and the material are required. A photo of the gaylords or the gear is the fastest way to a number."
  },
  "gar-hub.scrap-metal.carbide": {
    "hero_headline": "SELL YOURTUNGSTEN CARBIDE",
    "hero_lead_html": "Inserts, end mills, drills, dies, wear parts and grinding sludge. Carbide is one of the most valuable scraps a shop makes &mdash; we buy it, sort it and pay it as carbide, not thrown in with the steel.",
    "section_1_title": "If it’s carbide, we want it",
    "section_2_title": "Not thrown in with the steel",
    "section_2_lead_html": "Carbide is worth many times what the steel around it is &mdash; and that&rsquo;s exactly how shops lose it, when inserts and tooling go into the general steel bin.",
    "section_3_title": "Where the carbide comes from",
    "section_4_title": "Fewer hands in the middle",
    "section_4_lead_html": "Most carbide buyers are a stop on the way to a processor. We take it straight, which is why we can pay more.",
    "section_5_title": "Buy outright or toll",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what carbide you have",
    "section_7_lead_html": "Only your name, email and the material are required. A photo of the bin or the drums is the fastest way to a number."
  },
  "gar-hub.scrap-metal.copper": {
    "hero_headline": "SELL YOURCOPPER SCRAP",
    "hero_lead_html": "Bare bright, #1 and #2, insulated wire and cable, bus bar and windings. We buy copper from plants, electricians, demolition crews and recyclers, grade it honestly, and melt it in our own Houston furnace. No broker between your yard and the smelter.",
    "section_1_title": "Every grade priced on its own",
    "section_2_title": "Bright paid as bright, not as #2",
    "section_2_lead_html": "Copper is a grading business. The gap between bare bright and #2 is real money, and a buyer who dumps it all into one bucket is paying you for the lowest grade in the pile.",
    "section_3_title": "Where the copper comes from",
    "section_4_title": "Straight to the melt",
    "section_4_lead_html": "Most copper buyers are a stop on the way to somebody else&rsquo;s smelter. We are the smelter.",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what copper you have",
    "section_7_lead_html": "Only your name, email and the grade are required. A photo of the pile or the reels is the fastest way to a number."
  },
  "gar-hub.scrap-metal.high-temp-alloys": {
    "hero_headline": "SELL YOURHIGH-TEMP ALLOYS",
    "hero_lead_html": "Inconel, Hastelloy, Monel, Waspaloy, titanium, cobalt and tungsten carbide &mdash; solids, turnings, sheet or grindings. We analyze it, pay you on assay and melt it ourselves. The high-value scrap that deserves more than a mixed-metal price.",
    "section_1_title": "The scrap that pays on assay",
    "section_2_title": "Paid on assay, not on a guess",
    "section_2_lead_html": "High-temp alloys are the most valuable scrap most shops generate &mdash; and the easiest to lose money on, because a mixed-metal buyer prices Inconel as stainless.",
    "section_3_title": "Where the alloys come from",
    "section_4_title": "Straight to the melt",
    "section_4_lead_html": "Most alloy buyers are a stop on the way to somebody else&rsquo;s smelter. We are the smelter.",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what alloys you have",
    "section_7_lead_html": "Only your name, email and the material are required. Alloy names, mill certs or an analyzer reading &mdash; or just a photo &mdash; get you a number fastest."
  },
  "gar-hub.scrap-metal.aluminum": {
    "hero_headline": "SELL YOURALUMINUM SCRAP",
    "hero_lead_html": "Extrusion, sheet, cast, borings or mixed &mdash; loose or by the roll-off. We buy aluminum scrap from plants, machine shops, fabricators and recyclers, and melt it in our own Houston furnace. No broker between your yard and the smelter.",
    "section_1_title": "Every grade priced on its own",
    "section_2_title": "Paid as aluminum, not downgraded",
    "section_2_lead_html": "Aluminum rarely shows up clean. Attached steel, stainless bolts, plastic and dirt all ride along &mdash; and a buyer who won&rsquo;t sort it just prices the whole load at the lowest grade in it.",
    "section_3_title": "Where the aluminum comes from",
    "section_4_title": "Straight to the melt",
    "section_4_lead_html": "Most aluminum buyers are a stop on the way to somebody else&rsquo;s smelter. We are the smelter.",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what aluminum you have",
    "section_7_lead_html": "Only your name, email and the grade are required. A photo of the pile or the drums is the fastest way to a number."
  },
  "gar-hub.scrap-metal.stainless": {
    "hero_headline": "SELL YOURSTAINLESS SCRAP",
    "hero_lead_html": "304, 316, 310, 400-series and mixed stainless &mdash; solids, turnings, sheet or tube. We analyze it, grade it and pay you on grade, then melt it in our own Houston furnace. No broker between your yard and the smelter.",
    "section_1_title": "304, 316 and beyond",
    "section_2_title": "Paid on grade, with the reading to prove it",
    "section_2_lead_html": "Stainless lives and dies on grade &mdash; 316 is worth meaningfully more than 304, and 304 more than 400-series. A buyer who lumps it all as &ldquo;stainless&rdquo; is paying you for the cheapest grade in the pile.",
    "section_3_title": "Where the stainless comes from",
    "section_4_title": "Straight to the melt",
    "section_4_lead_html": "Most stainless buyers are a stop on the way to somebody else&rsquo;s smelter. We are the smelter.",
    "section_5_title": "Buy outright or toll melt",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what stainless you have",
    "section_7_lead_html": "Only your name, email and the grade are required. A photo, or any mill or analyzer readings you already have, is the fastest way to a number."
  },
  "gar-hub.ind-pharmaceutical": {
    "hero_headline": "PHARMACEUTICAL",
    "hero_lead_html": "Clean rooms, reactors, lyophilisers, utilities.",
    "section_1_title": "Equipment and plant we clear",
    "section_1_lead_html": "Pharmaceutical facilities combine high-value equipment with documentation requirements that outlast the building. What matters is not just what a lyophiliser is worth, but being able to show where it went and that it left the site under control.",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_4_lead_html": "Most closures cut across more than one of these. <a href=\"/industries/\">All industries we serve.</a>",
    "section_5_title": "DECOMMISSIONING A LIFE-SCIENCE FACILITY?",
    "section_5_lead_html": "Documentation matters as much as value here. Tell us what the disposition requirements are and we will work to them."
  },
  "gar-hub.ind-mining": {
    "hero_headline": "MINING &MINERALS",
    "hero_lead_html": "Crushers, mills, conveyors, processing plant.",
    "section_1_title": "Equipment and plant we clear",
    "section_1_lead_html": "Mine and mill closures are a rigging problem before they are a recovery problem. The equipment is enormous, frequently remote, and the cost of moving it decides whether it is worth selling or melting. We run our own transport, which is why we can answer that question honestly.",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_4_lead_html": "Most closures cut across more than one of these. <a href=\"/industries/\">All industries we serve.</a>",
    "section_5_title": "CLOSING A MINE OR MILL?",
    "section_5_lead_html": "Send us the plant list and the location. Freight decides more of this economics than the equipment does."
  },
  "gar-hub.terms": {
    "hero_headline": "TERMS OFSERVICE",
    "hero_lead_html": "The rules that apply to this site and our offers."
  },
  "gar-hub.industries": {
    "hero_headline": "INDUSTRIESWE SERVE",
    "hero_lead_html": "Heavy industry, from the substation to the shipyard.",
    "section_1_title": "Where we work",
    "section_1_lead_html": "Most closures cut across several of these at once &mdash; a food plant with its own substation, a mill with a fabrication shop. What stays constant is that we buy the whole asset, resell what has a second life, and melt the rest in our own furnaces.",
    "section_2_title": "Sectors covered by our core service pages",
    "section_3_title": "Whatever the sector, the job is the same shape",
    "section_4_title": "NOT SURE WHICH BOX YOUR SITE FITS?",
    "section_4_lead_html": "Most do not fit one. Send us an equipment list and we will tell you what is worth removing whole and what is worth melting."
  },
  "gar-hub.recoverable": {
    "hero_headline": "THEPLATFORM",
    "hero_lead_html": "We built the system this work runs on.",
    "section_1_title": "Every asset tagged, from intake to disposition",
    "section_1_lead_html": "Recoverable is our own platform. We built it because the tools in this industry are auction catalogues and spreadsheets, and neither of those can tell a client what happened to a specific machine six months later.",
    "section_2_title": "Your own login, not a PDF at the end",
    "section_2_lead_html": "Every liquidator will send you a final report. The question is what you can see while the work is still running.",
    "section_3_title": "Nobody else in this trade offers it",
    "section_3_lead_html": "The national firms publish auction catalogues so buyers can bid. That is a shop window, and a good one. It is not the same as giving the party whose plant is being cleared a login to their own assets, their own invoices and their own settlements.",
    "section_4_title": "WANT TO SEE IT?",
    "section_4_lead_html": "We will walk you through the platform on a live project. Ask when you request a valuation."
  },
  "gar-hub.ingot": {
    "hero_headline": "INGOT &CUSTOM ALLOY",
    "hero_lead_html": "What comes out of the furnace.",
    "section_1_title": "Formats",
    "section_1_lead_html": "Everything we buy comes back out of the furnace as product. What follows is what leaves the yard, and how it is verified before it does.",
    "section_2_title": "Commodity metal and alloy to specification",
    "section_2_lead_html": "We are a secondary smelter, not a foundry &mdash; we pour metal for the people who cast and roll it, and we are straightforward about which of those we are.",
    "section_3_title": "The chemistry is checked by someone else",
    "section_4_title": "Poured, not traded",
    "section_5_title": "The case for buying recovered metal"
  },
  "gar-hub.metal-brass-bronze": {
    "hero_headline": "BRASS &BRONZE",
    "hero_lead_html": "Valves, bearings, castings. Copper alloys, priced as alloys.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Brass and bronze share a page because they arrive together and grade together &mdash; off the same valve decks, pump houses and machine shops. What separates them commercially is what else is in the alloy, which is exactly what grading is for.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Induction for known chemistries, crucible for smaller lots and trial blends. Poured as commodity ingot or, more often here, blended to a customer&rsquo;s alloy specification.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.mfg": {
    "hero_headline": "MANUFACTURING ASSET RECOVERY",
    "hero_lead_html": "Complete lifecycle services for manufacturing operations. From plant closures and equipment liquidation to facility transitions and ongoing asset management—we maximize value at every stage.",
    "section_1_title": "YOUR SITUATION",
    "section_2_title": "OUR SERVICES",
    "section_3_title": "MANUFACTURING EQUIPMENT",
    "section_4_title": "MANUFACTURING CHALLENGES?",
    "section_4_lead_html": "Contact us to discuss how we can help with your plant closure, equipment surplus, or facility transition."
  },
  "gar-hub.aero": {
    "hero_headline": "AEROSPACE ASSET RECOVERY",
    "hero_lead_html": "Comprehensive services for aerospace manufacturers and defense contractors. Asset disposition, specialized demilitarization, and secure handling of controlled technologies, with documented chain of custody.",
    "section_1_title": "SPECIALIZED SOLUTIONS",
    "section_2_title": "COMPLIANCE & SECURITY",
    "section_3_title": "AEROSPACE REQUIREMENTS?",
    "section_3_lead_html": "Contact us to discuss your program needs. All inquiries handled with appropriate security protocols."
  },
  "gar-hub.about": {
    "hero_headline": "ABOUTG.A. RITTENHOUSE",
    "hero_lead_html": "Bringing it full circle.",
    "section_1_title": "A smelter with a recovery division",
    "section_1_lead_html": "Most firms in this business are brokers. They find a buyer, take a margin, and move on.\n        We are the buyer. Our furnaces need feeding, and our asset recovery division exists to\n        feed them &mdash; which is why we can price equipment that nobody else will quote."
  },
  "gar-hub.ind-chemical": {
    "hero_headline": "CHEMICAL &PETROCHEMICAL",
    "hero_lead_html": "Reactors, columns, exchangers, alloy piping.",
    "section_1_title": "Equipment and plant we clear",
    "section_1_lead_html": "Chemical sites carry the highest alloy content of anything we clear. Hastelloy and Inconel process equipment that a general demolition contractor prices as steel is worth many times that, and knowing the difference before the torch comes out is the whole job.",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_4_lead_html": "Most closures cut across more than one of these. <a href=\"/industries/\">All industries we serve.</a>",
    "section_5_title": "CLOSING A CHEMICAL OR PETROCHEMICAL UNIT?",
    "section_5_lead_html": "Send the equipment list and the metallurgy. The alloy content usually changes the economics of the whole project."
  },
  "gar-hub.scrap-transformers": {
    "hero_headline": "SCRAP ELECTRICTRANSFORMERS",
    "hero_lead_html": "Turn scrap transformers into revenue. We buy them whole, in any condition, and recover the copper, aluminum and steel in our own furnace &mdash; so you&rsquo;re paid on the metal, not discounted for the work of getting it out.",
    "section_1_title": "The problem with selling scrap transformers to a yard",
    "section_2_title": "Paid on the copper, aluminum and steel",
    "section_2_lead_html": "A transformer&rsquo;s scrap value comes down to three things: how much it weighs, whether the windings are copper or aluminum, and how much of the core and tank steel comes with it.",
    "section_3_title": "If it’s past saving, we still want it",
    "section_4_title": "No middleman between your scrap and the melt",
    "section_4_lead_html": "Most scrap transformers change hands two or three times before they reach a smelter, and each hand takes a cut. We are the smelter.",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us what you have",
    "section_6_lead_html": "Only your name and email are required. If all you have is a photo of the nameplate, send that &mdash; we&rsquo;ll read it and come back to you with a written offer within two business days."
  },
  "gar-hub.range-brass-recycling": {
    "hero_headline": "RANGE BRASSRECYCLING",
    "hero_lead_html": "We pick up your spent brass, sort out the steel and aluminum, deal with any live rounds mixed in, and melt it in our own Houston furnace. Sell it to us outright, or have us toll it &mdash; your call.",
    "section_1_title": "If it gets shot, we’ll take the brass",
    "section_2_title": "Every case paid as what it is",
    "section_2_lead_html": "Range brass is never just brass. Steel and aluminum cases, stray projectiles and the occasional live round all end up in the same bucket.",
    "section_3_title": "Pickup to ingot",
    "section_4_title": "Straight to the melt",
    "section_4_lead_html": "Most brass buyers are a stop on the way to somebody else&rsquo;s smelter. We are the smelter.",
    "section_5_title": "Buy outright or toll",
    "section_6_title": "Most ranges have us do the cleanup too",
    "section_6_lead_html": "The brass is only half of what&rsquo;s on your range. While our crew is on site we can recover the lead from your berms and traps and handle the live rounds &mdash; one visit, one company, and the recovered metal offsets the cost.",
    "section_7_title": "Straight answers",
    "section_8_title": "Tell us what you have",
    "section_8_lead_html": "Only your name and email are required. A photo of the pile or the buckets is the fastest way to a number."
  },
  "gar-hub.metal-aluminum": {
    "hero_headline": "ALUMINUM",
    "hero_lead_html": "Extrusion, sheet, cast. Coated and mixed feed welcome.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Aluminum is where owning more than one furnace pays. Clean extrusion belongs on induction where the chemistry holds; painted, coated and mixed feed goes to the rotary, which is built for exactly the material a clean-charge operation would turn away.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Rotary for coated, oily and mixed feed; induction where a specification has to be held. Out as ingot, sow or pig depending on what the receiving operation charges.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.downloads-ar": {
    "hero_headline": "DOWNLOADS& COLLATERAL",
    "hero_lead_html": "The decommissioning and recovery division, documented."
  },
  "gar-hub.surplus-transformers": {
    "hero_headline": "OBSOLETE & SURPLUSTRANSFORMERS",
    "hero_lead_html": "Spares that never got used. Units pulled in an upgrade. A whole substation from a plant that closed. If it&rsquo;s sitting in your yard, it&rsquo;s worth more sold than stored &mdash; and we&rsquo;ll take it away.",
    "section_1_title": "Every yard has a few of these",
    "section_2_title": "Stored equipment loses value",
    "section_2_lead_html": "A transformer sitting in a yard isn&rsquo;t holding its value. Weather works on the tank, gaskets and bushings, test results go stale, and the paperwork that proves its history gets harder to find.",
    "section_3_title": "What makes surplus worth more",
    "section_4_title": "One unit or a whole yard",
    "section_4_lead_html": "We buy single transformers and entire lots &mdash; including the breakers, switchgear, regulators and reactors that came out with them. One removal, one offer.",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us what’s in the yard",
    "section_6_lead_html": "Only your name and email are required. If all you have is a photo of the nameplate, send that &mdash; we&rsquo;ll read it and come back to you with a written offer within two business days."
  },
  "gar-hub.ind-food-beverage": {
    "hero_headline": "FOOD &BEVERAGE",
    "hero_lead_html": "Stainless lines, fillers, tanks, packaging.",
    "section_1_title": "Equipment and plant we clear",
    "section_1_lead_html": "Food and beverage plants are the strongest resale market we handle. The stainless is worth real money as metal, but the fillers, seamers and packaging lines are worth far more running &mdash; and there is a global buyer base for them that most demolition contractors have no access to.",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_4_lead_html": "Most closures cut across more than one of these. <a href=\"/industries/\">All industries we serve.</a>",
    "section_5_title": "CLOSING OR CONSOLIDATING A PLANT?",
    "section_5_lead_html": "The resale market for food and beverage equipment is deep. Let us tell you what is worth selling before anything is scrapped."
  },
  "gar-hub.ind-pulp-paper": {
    "hero_headline": "PULP &PAPER",
    "hero_lead_html": "Paper machines, digesters, boilers, converting.",
    "section_1_title": "Equipment and plant we clear",
    "section_1_lead_html": "A paper mill is one of the few sites where the metal genuinely rivals the equipment in value. Machine frames, dryer cans and the bronze in the wet end add up to tonnages that make the melt side of our business decisive rather than incidental.",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_4_lead_html": "Most closures cut across more than one of these. <a href=\"/industries/\">All industries we serve.</a>",
    "section_5_title": "CLOSING A MILL?",
    "section_5_lead_html": "Machine clauses and metal tonnage price very differently. We will tell you which side of the line each asset falls on."
  },
  "gar-hub.toll-melting": {
    "hero_headline": "TOLLMELTING",
    "hero_lead_html": "Your metal in. Your metal back.",
    "section_1_title": "Your metal in. Your metal back.",
    "section_1_lead_html": "Most secondary smelters will only buy. If you would rather keep your metal &mdash; because it is a known chemistry, because it is a proprietary blend, or because you simply want the value rather than the offer &mdash; we will run it and hand it back.",
    "section_2_title": "Three furnaces, because one will not do",
    "section_3_title": "Alloy families we will run",
    "section_4_title": "Verified by an independent laboratory",
    "section_5_title": "Your lot, run on its own",
    "section_6_title": "When tolling is the wrong call"
  },
  "gar-hub.burnt-out-transformers": {
    "hero_headline": "BURNT-OUTTRANSFORMERS",
    "hero_lead_html": "Failed, faulted, fire-damaged, flooded or struck by lightning &mdash; a dead transformer is still full of metal. We buy it as it stands, take it away, and recover what&rsquo;s inside in our own furnace.",
    "section_1_title": "However it died, we’ll look at it",
    "section_2_title": "The windings are still there",
    "section_2_lead_html": "When a transformer fails, the copper or aluminum in its windings doesn&rsquo;t go anywhere. Neither does the steel in its core and tank.",
    "section_3_title": "From failed unit to offer",
    "section_4_title": "We take it off your hands",
    "section_4_lead_html": "A failed transformer is often heavy, awkward and in the way of its replacement. We handle the rigging, loading and freight so your site is clear for the new unit.",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us about the failed unit",
    "section_6_lead_html": "Only your name and email are required. If all you have is a photo of the nameplate, send that &mdash; we&rsquo;ll read it and come back to you with a written offer within two business days."
  },
  "gar-hub.cms": {
    "hero_headline": "GAR CMS",
    "hero_lead_html": "Content Management System"
  },
  "gar-hub.sell-transformers": {
    "hero_headline": "WE BUYTRANSFORMERS",
    "hero_lead_html": "Oil-filled and dry type, 500 kVA to 100 MVA. Send us the nameplate and\n      you'll have a written purchase offer within two business days. We handle rigging, removal and freight.",
    "section_1_title": "If it moved power, we'll look at it",
    "section_2_title": "What actually raises your number",
    "section_3_title": "Whatever shape it’s in",
    "section_4_title": "Tell us what you have",
    "section_4_lead_html": "Nothing here is required except your name and\n        email. If all you have is a photo of the nameplate, send that &mdash; we'll read it and come back to you.",
    "section_5_title": "GOT IT — REFERENCE ' + j.reference + '"
  },
  "gar-hub.outdoor-range-berm-recovery": {
    "hero_headline": "OUTDOOR RANGE &BERM RECOVERY",
    "hero_lead_html": "Years of rounds build up in an impact berm. We mine and screen the berm, separate the lead and fragments from the soil, backfill the cleaned soil, rebuild the backstop, and recycle the metal in our own furnace.",
    "section_1_title": "Every kind of backstop",
    "section_2_title": "The lead comes out, the soil goes back",
    "section_2_lead_html": "We excavate the impact zone and run the material through screening equipment that separates the lead, jackets and fragments from the dirt. The metal leaves; the cleaned soil stays.",
    "section_3_title": "A backstop that still stops rounds",
    "section_3_lead_html": "A screened-out berm is no good to you as a pile of dirt. We backfill the cleaned soil, then reshape and rebuild the backstop so it keeps catching rounds safely.",
    "section_4_title": "From berm to furnace",
    "section_5_title": "We run it, start to finish",
    "section_5_lead_html": "Our crew does the recovery, the soil, the backstop and the recycling. If a site needs licensed environmental work, we bring in and manage qualified specialists &mdash; one contract, one point of accountability.",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us about your range",
    "section_7_lead_html": "Only your name and email are required. A photo of the berm helps us scope the job."
  },
  "gar-hub.petro": {
    "hero_headline": "OIL & GAS DECOMMISSIONING",
    "hero_lead_html": "Specialized services for the energy sector. Refinery decommissioning, petrochemical facility transitions, and comprehensive asset recovery for upstream, midstream, and downstream operations.",
    "section_1_title": "SPECIALIZED SOLUTIONS",
    "section_2_title": "OUR SERVICES",
    "section_3_title": "ENERGY SECTOR CHALLENGES?",
    "section_3_lead_html": "Contact us to discuss your refinery, petrochemical, or energy facility needs."
  },
  "gar-hub.ammo": {
    "hero_headline": "AMMUNITION DEMILITARIZATION",
    "hero_lead_html": "Specialized asset recovery and facility services for ammunition manufacturers, storage facilities, and defense contractors. Safe handling protocols, regulatory compliance, and secure disposition of munitions-related equipment.",
    "section_1_title": "SPECIALIZED SOLUTIONS",
    "section_2_title": "OUR SERVICES",
    "section_3_title": "RANGE BRASS, CLEANUP & BULLET POPPING",
    "section_4_title": "AMMUNITION INDUSTRY NEEDS?",
    "section_4_lead_html": "Contact us to discuss your facility requirements. All inquiries handled with appropriate confidentiality and security."
  },
  "gar-hub.ar": {
    "hero_headline": "INDUSTRIAL ASSET RECOVERY",
    "hero_lead_html": "Transform surplus capital equipment into immediate revenue. We acquire, evaluate, refurbish, and resell industrial machinery and equipment—maximizing returns on your idle or underutilized assets.",
    "section_1_title": "ASSET RECOVERY SERVICES",
    "section_2_title": "OUR PROCESS",
    "section_3_title": "EQUIPMENT WE RECOVER",
    "section_4_title": "READY TO RECOVER VALUE?",
    "section_4_lead_html": "Contact us today for a free, no-obligation asset assessment and discover what your surplus equipment is worth."
  },
  "gar-hub.metal-copper": {
    "hero_headline": "COPPER",
    "hero_lead_html": "Windings, bus bar, cable. Our highest-volume non-ferrous stream.",
    "section_1_title": "The shape it actually turns up in",
    "section_1_lead_html": "Copper is the metal we see most, because it is what comes out of the substations, motors and switchgear our recovery division clears. That volume is why we can usually price it the same day rather than going looking for a buyer.",
    "section_2_title": "How the trade grades it",
    "section_2_lead_html": "Grading is not our invention and it is not a negotiating tactic &mdash; it is how this material is priced everywhere. Knowing which grade you are holding is the difference between being paid for it and being paid for the cheapest thing in the container.",
    "section_3_title": "What it looks like when it arrives",
    "section_4_title": "From your dock to poured metal",
    "section_4_lead_html": "Copper runs on induction, where the chemistry can be held. It leaves as commodity ingot for mills and foundries, or as a blended alloy when someone has sent us a written specification.",
    "section_5_title": "We take more than one metal",
    "section_5_lead_html": "Most jobs arrive as a mix. Separated metal prices as itself, so it is worth knowing what else is in the pile. <a href=\"/metals/\">All metals we buy.</a>"
  },
  "gar-hub.shooting-range-cleanup": {
    "hero_headline": "SHOOTING RANGECLEANUP",
    "hero_lead_html": "Every round you&rsquo;ve ever fired is still downrange. One crew recovers the lead from your berms and bullet traps, cleans up the soil, rebuilds the backstop, and recycles the metal in our own furnace &mdash; which is why the metal can offset the cost of the job.",
    "section_1_title": "We quarterback the entire project",
    "section_1_lead_html": "You get one contract and one point of accountability. Our own crews do the recovery, handling and recycling. Where a site calls for licensed environmental work, we bring in and manage qualified specialists &mdash; so you still deal with one company, start to finish.",
    "section_2_title": "Everything that stopped downrange",
    "section_3_title": "Berms, backstops and the soil behind them",
    "section_3_lead_html": "Years of rounds build up in an impact berm. Our crew screens the berm, separates the lead and fragments from the soil, backfills the cleaned soil, and rebuilds the backstop so it keeps doing its job.",
    "section_4_title": "Traps serviced, lead dust contained",
    "section_4_lead_html": "Indoor ranges collect the same metal in a smaller space &mdash; plus lead dust that has to be handled carefully. We service steel and rubber bullet traps, HEPA-clean and contain the dust, and take the recovered metal back to our furnace.",
    "section_5_title": "From berm to furnace",
    "section_6_title": "Lead doesn’t leave loose ends",
    "section_7_title": "The metal is worth something",
    "section_8_title": "Straight answers",
    "section_9_title": "Tell us about your range",
    "section_9_lead_html": "Only your name and email are required. A photo of the berm or the trap helps us scope the job."
  },
  "gar-hub.smelting": {
    "hero_headline": "SECONDARYSMELTING",
    "hero_lead_html": "Scrap in. Verified metal out.",
    "section_1_title": "Scrap in. Verified metal out.",
    "section_2_title": "Three furnaces, chosen per lot",
    "section_2_lead_html": "Owning the furnace is the whole argument, so it is worth saying what the furnace is. Feed is routed by what the lot actually is, not by what is free that morning.",
    "section_3_title": "From weighbridge to poured metal",
    "section_4_title": "The furnaces, working",
    "section_5_title": "Sell it to us, or keep it and pay us to melt it",
    "section_6_title": "Owning the furnace changes the offer"
  },
  "gar-hub.main": {
    "hero_headline": "WE OWN THE FURNACE",
    "hero_lead_html": "SECONDARY SMELTING &amp; METAL RECYCLING",
    "section_1_title": "What we do with it",
    "section_2_title": "INDUSTRIES",
    "section_3_title": "JOIN OUR NEWSLETTER",
    "section_3_lead_html": "Get industry insights, market updates, and exclusive offers delivered to your inbox."
  },
  "gar-hub.consult": {
    "hero_headline": "INDUSTRIAL CONSULTING",
    "hero_lead_html": "Strategic advisory services for complex industrial challenges. From asset optimization and facility transitions to regulatory compliance and decommissioning planning—we deliver actionable solutions.",
    "section_1_title": "CONSULTING SERVICES",
    "section_2_title": "INDUSTRY KNOWLEDGE",
    "section_3_title": "LET'S DISCUSS YOUR PROJECT",
    "section_3_lead_html": "Schedule a confidential consultation to explore how we can help optimize your industrial assets and operations."
  },
  "gar-hub.downloads": {
    "hero_headline": "DOWNLOADS& COLLATERAL",
    "hero_lead_html": "Everything we do, in one document you can forward."
  },
  "gar-hub.indoor-range-cleanup": {
    "hero_headline": "INDOOR RANGECLEANUP",
    "hero_lead_html": "Indoor ranges collect the same lead as an outdoor berm &mdash; in a smaller space, with dust that has to be handled carefully. We service the traps, HEPA-clean and contain the lead, and recycle the metal in our own furnace.",
    "section_1_title": "Traps, dust and the metal inside",
    "section_2_title": "Lead you can’t see is the problem",
    "section_2_lead_html": "Outdoors, the lead sits in a berm. Indoors, firing drives lead dust onto floors, baffles and surfaces, and into the air &mdash; which is why cleanup indoors is as much about dust as it is about the trap.",
    "section_3_title": "In, serviced, out",
    "section_4_title": "We run it, start to finish",
    "section_4_lead_html": "Our crew does the trap service, lead-dust cleanup and recycling. If your facility requires certified air monitoring, clearance sampling or abatement, we bring in and manage licensed specialists &mdash; one contract, one point of accountability.",
    "section_5_title": "Straight answers",
    "section_6_title": "Tell us about your range",
    "section_6_lead_html": "Only your name and email are required. Your trap type and a photo help us scope the visit."
  },
  "gar-hub.ind-power-utility": {
    "hero_headline": "POWER &UTILITY",
    "hero_lead_html": "Generating stations, substations, transmission assets.",
    "section_1_title": "Equipment and plant we clear",
    "section_1_lead_html": "Utility work is where the recovery argument is strongest, because so much of what comes out is copper and it goes straight to our own furnaces. A substation clear-out is not a demolition job with a scrap credit bolted on &mdash; the metal is most of the value, and we price it as the buyer rather than passing it to one.",
    "section_2_title": "What the work looks like",
    "section_3_title": "Three things decide the number",
    "section_4_title": "We work across heavy industry",
    "section_4_lead_html": "Most closures cut across more than one of these. <a href=\"/industries/\">All industries we serve.</a>",
    "section_5_title": "RETIRING GENERATING OR SUBSTATION ASSETS?",
    "section_5_lead_html": "Send us the single-line and an equipment list. We will tell you what is worth removing whole and what is worth melting."
  },
  "gar-hub.bullet-popping": {
    "hero_headline": "BULLET POPPING& LIVE ROUND DEMIL",
    "hero_lead_html": "Our proprietary popping furnace, designed and built in-house. Live, defective and unwanted small-arms rounds go in; inert brass and lead come out, ready for our smelter. No live round ever reaches the melt, and every lot comes with a certificate of destruction.",
    "section_1_title": "The rounds nobody else wants",
    "section_2_title": "Defective, surplus or just unwanted",
    "section_2_lead_html": "Loaded rounds can&rsquo;t go into a melt. That&rsquo;s why most recyclers turn them away &mdash; and why we designed a proprietary furnace for them.",
    "section_3_title": "Popped, then melted",
    "section_4_title": "Inert brass and lead, melted",
    "section_4_lead_html": "After popping, the brass cases and the lead and copper of the projectiles go into our smelter in Houston &mdash; the same furnace operation that melts every other metal we buy.",
    "section_5_title": "Why it comes back to the furnace",
    "section_6_title": "Straight answers",
    "section_7_title": "Tell us what needs popping",
    "section_7_lead_html": "Only your name and email are required. Rough quantity and calibers help us quote it."
  },
  "gar-hub.demil": {
    "hero_headline": "DEMILITARIZATION SERVICES",
    "hero_lead_html": "Controlled demilitarization and disposal of defense-related equipment and materials, using our documented process: rigorous chain of custody, complete documentation, and destruction verification.",
    "section_1_title": "DEMILITARIZATION SERVICES",
    "section_2_title": "COMPLIANCE & SECURITY",
    "section_3_title": "EQUIPMENT TYPES",
    "section_4_title": "RANGE BRASS, CLEANUP & BULLET POPPING",
    "section_5_title": "DEMILITARIZATION REQUIREMENTS?",
    "section_5_lead_html": "Contact us to discuss your DEMIL needs. All inquiries handled with appropriate confidentiality."
  }
}
;

/** Convert a content dir path to its page_key. */
export function pageKeyForPath(contentPath: string): string {
  return 'gar-hub.' + contentPath.split('/').join('.');
}