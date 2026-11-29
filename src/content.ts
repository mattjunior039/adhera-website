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
    { label: 'Product', href: '#introducing' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Inside', href: '#inside' },
    { label: 'Safety', href: '#safety' },
    { label: 'Team', href: '#team' },
  ],
  primaryCta: { label: 'Contact the team', href: '#contact' },
  secondaryCta: { label: 'See how it works', href: '#how-it-works' },
  statusNote: 'Engineering prototype. Not for use with real medication.',
}

export const hero = {
  kicker: 'Adhera Carousel / Smart medication dispenser',
  headline: ['Every dose on time,', 'at home or on the go.'],
  sub: 'A cordless dispenser that reminds, waits for one button press, and releases the dose that is due. Missed doses are moved into a locked bin, and family members get an alert.',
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

export const introducing = {
  heading: 'Meet Adhera Carousel.',
  body: 'A mug-sized dispenser with a detachable 28-compartment cassette. A caregiver pre-sorts a week of doses. At each scheduled time the base lights up, speaks, and releases that dose into a cup only when the patient presses one large button.',
  parts: [
    {
      icon: 'battery',
      title: 'Cordless base',
      body: 'USB-C charging and an 18650 battery pack designed for 48 hours or more. Carry it room to room, and keep going through a power cut.',
    },
    {
      icon: 'carousel',
      title: 'Travel cassette',
      body: 'Lift the cassette out and it becomes a manual pillbox for a trip. When it is docked again, past doses are moved to the locked bin.',
    },
    {
      icon: 'phone',
      title: 'Caregiver app',
      body: 'Guided filling, alerts for missed doses, jams and low battery, and a clear history, over Wi-Fi or through the phone by Bluetooth.',
    },
  ],
  positioning: 'Designed as a one-time purchase. Local reminders and dispensing work without a subscription.',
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
      body: 'Every event goes into a tamper-evident log and syncs to the caregiver app, with push alerts for missed doses, jams and low battery.',
    },
  ],
}

export const inside = {
  heading: 'Take it apart.',
  sub: 'Drag to rotate. Select a part to see where it sits and what it does.',
  parts: [
    {
      id: 'cassette',
      title: 'Carousel cassette',
      body: '28 dose compartments plus a solid home sector, on 12-degree steps. Detachable, with an NFC identity tag.',
    },
    {
      id: 'knob',
      title: 'Travel knob',
      body: 'Undocked, lift and turn the knob to open the next compartment by hand. The app says how many clicks to turn.',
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
      body: 'A screen, one large illuminated button and a speaker. Wake word and commands are recognised offline on the device.',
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

export const safety = {
  heading: 'Only a button press can release a dose.',
  sub: 'The release decision lives on the device, behind a physical press inside the dose window. Everything else can remind, report and schedule, but nothing else can dispense.',
  flow: [
    { key: 'schedule', label: 'Caregiver app', detail: 'Sets the schedule. Has no dispense command.' },
    { key: 'cloud', label: 'Cloud and phone', detail: 'Relay signed messages. Cannot forge commands.' },
    { key: 'core', label: 'Safety core', detail: 'Checks the dose window and every interlock.' },
    { key: 'press', label: 'Patient press', detail: 'The only action that completes the release.' },
  ],
  promises: [
    'No remote dispense command exists at any layer',
    'Missed doses are diverted into a locked bin',
    'Events are hash-chained, so gaps and edits show',
    'Voice runs offline. No audio or transcripts are stored',
  ],
}

export const specs = {
  heading: 'Small enough to carry. Built to keep working.',
  items: [
    { value: 'Ø189 × 175', unit: 'mm', label: 'About the size of a large mug, around 1.4 kg' },
    { value: '28', unit: 'doses', label: 'One week at four doses a day, in one cassette' },
    { value: '48', unit: 'h+', label: 'Battery design runtime, with USB-C charging' },
    { value: '3', unit: 'beams', label: 'Infrared beam pairs detect passage at the chute' },
    { value: '0', unit: 'required fees', label: 'Local reminders and dispensing need no subscription' },
    { value: '1,800+', unit: 'tests', label: 'Automated engineering tests across the full design' },
  ],
}

export const comparison = {
  heading: 'How it compares.',
  note: 'Typical features and public list prices for each category. Indicative only.',
  columns: ['Plastic pillbox', 'Alarm carousel', 'Subscription dispenser', 'Adhera Carousel'],
  rows: [
    { label: 'Cost to own', values: ['About $10', 'About $90, one time', '$30 to $50 a month', '$249 target, no required fee'] },
    { label: 'Reminders', values: ['None', 'Alarm', 'Yes', 'Light, voice, screen and app'] },
    { label: 'Locks future doses', values: ['No', 'Partly', 'Yes', 'Yes'] },
    { label: 'Missed doses', values: ['Left in the box', 'Left in the tray', 'Varies', 'Diverted to a locked bin'] },
    { label: 'Pill passage sensing', values: ['No', 'No', 'Varies', 'Three beams and jam detection'] },
    { label: 'Caregiver alerts', values: ['No', 'No', 'Yes', 'Wi-Fi or phone relay'] },
    { label: 'Battery and travel', values: ['Travels, no power', 'Basic battery', 'Usually mains, stays home', '48 h+ battery, travel cassette'] },
  ],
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
    { name: 'Matthew Flowerhill', role: 'Software and AI Engineer', photo: 'team-matthew.png' },
    { name: 'Neil Gupta', role: 'Hardware & IoT Integration', photo: 'team-neil.png' },
    { name: 'Ved Gandhi', role: 'Product Manager', photo: 'team-ved.png' },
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
