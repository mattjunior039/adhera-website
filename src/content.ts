// All homepage copy lives here.
// Wording follows the claims rules in the MedCarousel M2 SPEC §16.6: describe what the device does
// (releases a pre-sorted dose on a button press, detects passage at the chute), never outcomes
// ("improves adherence", "ensures the medicine was taken", "prevents errors", "FDA cleared").

export const site = {
  name: 'Adhera',
  product: 'Adhera Carousel',
  contactEmail: 'matthew.flowerhill@gmail.com',
  contactPhone: { label: '(608) 448-5111', href: 'tel:6084485111' },
  nav: [
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Team', href: '#team' },
    { label: 'Inside', href: '#inside' },
    { label: 'Compare', href: '#comparison' },
  ],
  primaryCta: { label: 'Contact the team', href: '#contact' },
  secondaryCta: { label: 'See how it works', href: '#how-it-works' },
}

export const hero = {
  kicker: 'Adhera Carousel / Smart medication dispenser',
  headline: ['Every dose on time,', 'at home or on the go.'],
  facts: [
    { value: '28', label: 'dose events per cassette' },
    { value: '48 h+', label: 'battery design runtime' },
    { value: '1', label: 'button to release a dose' },
  ],
}

export const problem = {
  heading: 'Taking medication on schedule is harder than it looks.',
  source: {
    label: 'World Health Organization, Adherence to Long-Term Therapies (2003)',
    href: 'https://iris.who.int/handle/10665/42682',
  },
  stat: { value: '~50%', caption: 'of people on long-term medication do not take it as prescribed' },
  cards: [
    {
      icon: 'clock',
      title: 'Forgotten doses',
      body: 'A morning dose slips by. A plastic weekly box cannot remind anyone, and nobody notices until later.',
    },
    {
      icon: 'copy',
      title: 'Doses taken twice',
      body: 'Was it taken already? With every compartment open, a second dose is one uncertain moment away.',
    },
    {
      icon: 'users',
      title: 'Caregivers far away',
      body: 'Adult children supporting a parent from across town often fall back on daily check-in calls.',
    },
    {
      icon: 'receipt',
      title: 'Monthly fees that never end',
      body: 'Connected dispensers often cost $30 to $50 every month, out of reach for many fixed-income households.',
    },
  ],
}

export const howItWorks = {
  heading: 'From a filled cassette to a dose in the cup.',
  steps: [
    {
      key: 'fill',
      label: 'Fill',
      title: 'Fill the cassette',
      body: 'The app walks the caregiver through each compartment, one at a time under the fill window. An NFC tag confirms the right cassette is docked.',
    },
    {
      key: 'alert',
      label: 'Alert',
      title: 'Remind at dose time',
      body: 'The base lights up, speaks a reminder, and shows the dose on its screen. The dose was staged one step before the chute in advance.',
    },
    {
      key: 'press',
      label: 'Press',
      title: 'Press to release',
      body: 'One press of the 35 mm button inside the dose window turns the carousel the final 12 degrees. No app, cloud or voice command can do this.',
    },
    {
      key: 'sense',
      label: 'Sense',
      title: 'Detect passage',
      body: 'Three infrared beams watch the chute as pills fall into the cup. They detect passage, not which pill it was or whether it was swallowed.',
    },
    {
      key: 'protect',
      label: 'Protect',
      title: 'Lock away missed doses',
      body: 'A dose that is missed or late is never left in the cup. It is diverted into a locked bin that only a caregiver can open.',
    },
    {
      key: 'report',
      label: 'Report',
      title: 'Keep family informed',
      body: 'Every event goes into a tamper-evident log and syncs to the caregiver app over Wi-Fi, or through the phone by Bluetooth, with alerts for missed doses, jams and low battery.',
    },
  ],
}

export const inside = {
  heading: 'Take it apart.',
  sub: 'Drag to rotate. Switch views, or select a part to see what it does.',
  parts: [
    {
      id: 'cassette',
      title: 'Carousel cassette',
      body: '28 dose compartments plus a solid home sector, on 12-degree steps. Detachable, with an NFC identity tag.',
    },
    {
      id: 'knob',
      title: 'Travel knob',
      body: 'Off the base, the cassette is a manual pillbox. Lift and turn the knob to open the next compartment; the app says how many clicks.',
    },
    {
      id: 'drive',
      title: 'Drive and encoder',
      body: 'One small gearmotor turns the carousel. A magnetic encoder and motor current sensing flag a jam.',
    },
    {
      id: 'chute',
      title: 'Chute and beams',
      body: 'A low-friction chute with three infrared beam pairs at the throat, then a diverter that sends each dose to the cup or the bin.',
    },
    {
      id: 'console',
      title: 'Screen, button, voice',
      body: 'A screen, one large illuminated button and a speaker. Voice commands are recognised offline on the device, and no audio is stored.',
    },
    {
      id: 'electronics',
      title: 'Safety core and battery',
      body: 'An ESP32-S3 holds the only authority to release a dose. A 21.6 Wh battery pack powers it for 48 hours or more.',
    },
    {
      id: 'bin',
      title: 'Locked bin and cup',
      body: 'A removable cup for the due dose, and a key-locked drawer that collects missed doses.',
    },
  ],
}

// Competitor facts come from each manufacturer's site and major retailer listings (checked Nov 2026):
// herohealth.com/our-product, epill.com/dispense.html, LiveFine listings on livefineproduct.com and walmart.com.
// Re-check before changing; keep wording to what those pages state.
export const comparison = {
  heading: 'Caregiver alerts, without the monthly bill.',
  sub: 'Connected dispensers usually mean a subscription. Here is what each option costs to own for three years.',
  costTitle: 'Cost to own over three years',
  costs: [
    { name: 'Hero', low: 1440, high: 2160, value: '$1,440 to $2,160', detail: '$39.99 to $59.99 a month', alerts: true },
    { name: 'e-pill MedSmart PLUS', low: 790, value: '$790', detail: '$789.95 device', alerts: true },
    { name: 'Adhera Carousel', low: 249, value: '$249', detail: 'Target price, no required subscription', alerts: true, ours: true },
    { name: 'LiveFine 28-day', low: 90, value: '$90', detail: '$89.99 device, alarm only', alerts: false },
  ],
  columns: ['Hero', 'e-pill MedSmart PLUS', 'LiveFine 28-day', 'Adhera Carousel'],
  rows: [
    { label: 'How you pay', values: ['Monthly plan, 12-month minimum on lower rates', 'Device purchase', 'Device purchase', 'One-time purchase'] },
    { label: 'Caregiver alerts', values: ['App alerts over Wi-Fi', 'Phone call through a phone jack', 'None on this model', 'App alerts over Wi-Fi, or relayed by phone over Bluetooth'] },
    { label: 'Access to pills', values: ['Passcode protection', 'Tamper resistant', 'Key-locked lid', 'Locked until a button press in the dose window'] },
  ],
  extrasTitle: 'Also built into Adhera Carousel',
  extras: [
    { icon: 'lock', text: 'Missed doses go to a locked bin' },
    { icon: 'travel', text: 'Cassette doubles as a travel pillbox' },
    { icon: 'battery', text: '48 h+ battery, carry it room to room' },
    { icon: 'beams', text: 'Beams detect pills passing into the cup' },
    { icon: 'voice', text: 'Offline voice, no audio stored' },
  ],
  note: 'Competitor prices and features are from each manufacturer\u2019s website and major retailers, checked November 2026, and may change. Hero\u2019s three-year cost uses its $39.99 prepaid and $59.99 no-commitment monthly rates. Adhera Carousel is a prototype and its price is a design target.',
}

export const story = {
  heading: 'Why we built it.',
  paragraphs: [
    'We watched our grandmother manage a weekly organizer on her own. Some days we simply did not know whether she had taken her medication, and a phone call was the only way to find out.',
    'Our first prototype, PillBox, added a camera to a familiar organizer. Building it, and talking with pharmacists and families, taught us how much the moment of taking a dose matters: the reminder, the access, and what happens when a dose is missed.',
    'Adhera Carousel is the result: one button for the patient, a clear picture for the family, and no monthly bill.',
  ],
}

export const team = {
  heading: 'The team.',
  members: [
    { name: 'Matthew Flowerhill', role: 'Software and AI Engineer', photo: 'team-matthew.jpg', linkedin: 'https://www.linkedin.com/in/matthew-flowerhill-82647a429' },
    { name: 'Neil Gupta', role: 'Hardware & IoT Integration', photo: 'team-neil.jpg', linkedin: 'https://www.linkedin.com/in/neil-gupta-a85a51430' },
    { name: 'Ved Gandhi', role: 'Product Manager', photo: 'team-ved.jpg', linkedin: 'https://www.linkedin.com/in/ved-gandhi-710622348' },
  ],
  collective:
    'Our team brings experience across healthcare, machine learning, software development, and medical-data environments, including internships and research work with organizations such as Kaiser Permanente, Cedars-Sinai Medical Center, the University of Cambridge, and UCLA.',
  disclaimer: 'These organizations are listed to describe team members’ prior experience and do not endorse Adhera.',
}

export const contact = {
  heading: 'Help us test Adhera Carousel.',
  sub: 'We are looking for pharmacists, caregivers, home-care agencies, researchers and advisors who can pressure-test the design before a pilot.',
}

export const footer = {
  tagline: 'Every dose on time, at home or on the go.',
  disclaimer:
    'Adhera Carousel is an engineering prototype and is not available for sale. It has not been validated or reviewed by any regulator and must not be used with real medication. Prices and specifications are design targets and may change.',
}
