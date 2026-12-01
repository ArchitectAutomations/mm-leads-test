/* Mobile Mixology (MM): DRAFT page config for the Client CRM port (stage P2, round R4). NEVER PUBLISHED IN P2.
   Built from design/MM_PORT_PLAN.md section 1 (Kevin's rulings, word for word), section 3.5, section 3.6 and design/MM_PORT_P2_PLAN.md section 3.2 (approved "Yes, all A").
   No key, no secret: the two CV_CONFIG values below are placeholders; tools/publish_client.sh fills the publishable key from P4 on.
   The words in stageWordsOverride are approved: Kevin "Decisions 1-7 approved" (Words A, 11-28) (table: .workflow/scratch/mm-port/p2/mm_words.md). */
/* HTTPS only: a page served over plain HTTP could be rewritten on the way. This runs first, before any other script. */
if (location.protocol === 'http:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
  location.replace('https://' + location.host + location.pathname + location.search + location.hash);
}
window.CV_BUILD = "20261201-1654-5b50fa7fd";
window.CV_CONFIG = {
  SUPABASE_URL: 'https://boemketbopegjgqrgydu.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_tMWyBA4OBWCNL_xY45fn4w_LgIYbceT'
};

window.CV_CUSTOM = {
  businessName: 'Mobile Mixology',
  shortName: 'MM Leads',

  // Kevin's rule 60 / 30 / 10: forest green (page, header, menu), sand (rows, cards, sheets), purple only as the accent.
  // The FULL token set (page/config.js explains why): every text colour here was checked for WCAG AA in R4 (r4_notes.md lists the ratios).
  theme: {
    primary: '#1F3D2B', secondary: '#E8DCC4', accent: '#8B5CF6',
    primaryDeep: '#18311F', primaryRaised: '#2A4D38', lineOnPrimary: '#456B54', onPrimary: '#F5EFE2', mutedOnPrimary: '#CFD8C9',
    secondaryDeep: '#D8C9A9', onSecondary: '#1C241E', mutedOnSecondary: '#4D473B',
    accentStrong: '#6A3FD1', accentLight: '#C9B8FD', accentTint: '#E6DCFA', accentInk: '#3A1F86', accentWash: '#DDD1F6', onAccent: '#FFFFFF',
    dangerOnPrimary: '#FFB8A6', dangerOnSecondary: '#9B2C18', cardRing: '#CDBB98', bubbleOut: '#D8C9A9', fieldBorder: '#756A55'
  },

  locale: 'en-CA',
  currency: 'CAD',
  timeZone: 'America/Toronto',

  // Parent plan section 3.6 (Kevin 11): everything ON except forecast, Ask, Help & support and staff (team). Night hold stays off (a database switch).
  // P2 switches (OFF unless exactly true): optOutTag ("Opted out" is a tag, Kevin 1A), beforeCrm (Kevin 8A), adForm (ad leads, 3 + 5A + 9A) OFF since
  // Kevin 12-01 "Ad screen: off" (ads deferred to about March; turn it back on with the ad-lead path), enquiries (4A).
  features: { followups: true, calendar: true, quote: true, value: true, metrics: true, forecast: false, pastEvents: true, search: true, notes: true, push: true, addLead: true,
    support: false, export: true, ask: false, team: false, quoteSend: true, noQuoteFilter: true, quoteDraft: true, guide: true, editLead: true, money: true, hideLead: true,
    addLeadNoPhone: true, desktop: true, desktopLeads: true, desktopPipeline: true, desktopDashboard: true, desktopKeys: true, quoteCard: true, today: true, stages: true,
    optOutTag: true, beforeCrm: true, adForm: false, enquiries: true },

  // Kevin 1A: New, Quote sent, In talks, Booked, Lost. Offer sent is never used for MM (hidden everywhere).
  stageSteps: ['contacted', 'negotiation', 'booked', 'lost'],
  // quoted (D3, chair 11-24): a website-form lead the assistant priced automatically sits under New with the chip "Price texted" (never "Quoted" beside the step Quote sent).
  statusLabels: { contacted: 'Quote sent', negotiation: 'In talks', booked: 'Booked', quoted: 'Price texted' },
  // D3 A: the history line for a price the owner texted reads "Price texted" on MM only (the lab keeps "Quote sent").
  historyLabels: { quote_sent: 'Price texted' },
  // W5 A, Kevin 11-28: the lead page's C2 line asks "Sent them a price?" with the button "Mark quote sent" (the lab keeps "Reached them?" / "Mark contacted"). "Not yet" stays.
  reachedTextOverride: { ask: 'Sent them a price?', yes: 'Mark quote sent' },
  // Kevin 2A: a send from the CRM moves the lead to Quote sent and sets up the one follow-up (ticked). Same value as cv_config quote_send_moves_to.
  quoteSendMovesTo: 'contacted',
  // Q14 A: must-fill before pricing an ad lead = exact event date, hours, exact guest count, bar rental yes / no; city / venue = "confirm", never blocks.
  // The list lives in the DATABASE (sql/059): cv_config quote_required_fields = ["event_date","hours","guests","bar_rental","city"] on MM from P4
  // (city listed so the page can say "Confirm: city or venue"; the page always shows city as confirm only, never as missing). No page key.

  // The MM word table (approved: Words A, Kevin 11-28). Each key = one sentence of lib.js STAGE_WORDS / GUIDE_STAGE / the Pipeline (P_*).
  // Most are the lab's own words from before the stages switch ("booked" instead of "closed"), since MM calls the step Booked.
  stageWordsOverride: {
    W3: 'Nobody in talks right now. Tap In talks on a lead while you agree the price.',
    W4: 'No bookings yet. Tap Booked on a lead when they say yes.',
    W26: "This lead is already booked, so it can't go back to Quote sent.",
    W30: '{m} booked',
    W31: 'Booked at {m}',
    W32: 'This lead is not booked any more, so the tick was not saved. The page is up to date now.',
    W33: 'Money you kept after the cancellation, for example a deposit. It is counted on its own line in Metrics, never in Money booked.',
    W33b: 'Not included in Money booked.',
    W36: 'Booked, lost and future events are left alone.',
    W38: ' It is booked for {m}, and that leaves Metrics too.',
    W48: 'Include leads not booked yet',
    W49no: 'Not booked yet',
    W50: 'Nothing booked in {m} yet.',
    W51: 'Nothing booked on this day. Turn on \u201CInclude leads not booked yet\u201D to also see leads not booked yet.',
    W52a: '{n} booked',
    W52b: '{n} not booked yet',
    W53: 'Not booked yet',
    W54: 'Nothing booked in the next 7 days.',
    W55: '{m} events booked',
    W56: 'Nothing booked for {m} yet',
    W57: 'Money booked',
    W58: 'Nothing booked yet.',
    W59: '{n} booked',
    W60: 'Solid = booked. Outline = open quotes for that month, counted in full.',
    W61: 'Already booked, by event month',
    W62: 'Nothing booked',
    W63: ' booked',
    W64: 'Not enough history yet to estimate what will book.',
    W66: 'Booked money and open quotes by event month. ',
    W66b: '{m}: {a} booked, {b} in open quotes',
    NEG1: 'In talks since {d}.',
    NEG2: 'In talks.',
    QS1: 'Price texted {t}, no reply',
    QS2: 'Price texted, no reply yet',
    WL1: 'Price texted automatically',
    NA2: "This lead is already in talks, so it can't go back to Quote sent.",
    NC1: 'Not reached yet',
    NC2: 'not reached yet',
    P_negotiation: 'Nobody in talks.',
    P_booked: 'No bookings yet.',
    G_outcome_title: 'Mark a lead {booked} or {lost}',
    G_outcome_deposit: 'On a {booked} lead, tick Deposit received once it arrives. If the booking is cancelled, tap {lost}, pick Cancelled after booking and type what you kept.',
    G_calendar: 'Tap {tab_calendar}. This week and Later list coming events; the month grid shows booked ones. Switch on Include leads not booked yet to add the rest.',
    G_metrics: '{metrics_open}. Scroll through sections such as Money booked, Money on the table, Close rate and Speed.',
    G_forecast: 'Looking ahead shows bookings by event month, open quotes at full price, and a likely range once there is enough history.'
  },

  waitWarnHours: 24,
  quoteAgeWarnDays: 21,

  // Saved views (computer only): a draft for Kevin; MM's own list is his call.
  savedViews: [
    { id: 'ad-leads', label: 'Ad leads', sources: ['ad'] },
    { id: 'events-2027', label: 'Events in 2027', eventFrom: '2027-01-01', eventTo: '2027-12-31' },
    { id: 'big-parties', label: '100 guests or more', minGuests: 100 }
  ],

  // The booking form's Occasion list (Tally lb2Jjk / 4aQv1A), same words, same order.
  quoteOccasions: ['Wedding', 'Corporate event', 'Birthday', 'Private party', 'Other'],
  // MM promotions (Kevin 5A): David picks from these rows; "Free bar setup" matches the ad's free bar promise.
  quotePromos: [
    { code: 'barsetup-all', label: 'Free bar setup', gives: 'The bar rental fee is waived when the bar is rented (old booking form)', from: '2026-10-08', to: '2027-01-01' },
    { code: 'bundle700-all', label: '$700 event bundle', gives: '1 bartender for 4 hours, the bar and delivery for $700, 1 to 100 guests, $50 per extra hour up to 8 (new booking form)',
      from: '2026-11-01', to: '2027-02-01', eventFrom: '2026-11-01', eventTo: '2027-01-31' }
  ],

  // No ask, support or team (OFF). Before the CRM sits first under More.
  tabs: ['list', 'beforeCrm', 'followups', 'calendar', 'quote', 'guide', 'export', 'hidden', 'metrics'],
  tabLabels: { today: 'Today', list: 'Leads', followups: 'Follow-ups', calendar: 'Calendar', metrics: 'Metrics', more: 'More', quote: 'Quote calculator', guide: 'How to use the CRM',
    export: 'Download spreadsheet', hidden: 'Hidden leads', beforecrm: 'Before the CRM', pipeline: 'Pipeline', dashboard: 'Dashboard', settings: 'Settings' },

  contactActions: ['call', 'text', 'email'],
  tierLabels: { high: 'High value', medium: 'Medium', low: 'Low', none: 'No quote yet' },
  lostReasons: { price: 'Price', date_taken: 'Date taken', no_reply: 'No reply', went_elsewhere: 'Went elsewhere', other: 'Other', old_lead: 'Old lead', cancelled: 'Cancelled after booking' },
  // ad_form (Kevin 5A): the ad-form source word on the record, the spreadsheet, the filter and Metrics.
  sourceLabels: { instagram: 'Instagram', phone_call: 'Phone call', referral: 'Referral', other: 'Other', ad_form: 'Ad form' },
  // No forecast (OFF for David).
  metrics: ['booked', 'sources', 'open', 'value', 'close_rate', 'lost_reasons', 'speed']
};
