// Single place to edit all copy, links and contact details.
// Contact details come from the owner's published Easy Payroll marketing card.
import payBanner from '../assets/payroll/00-banner-1600x900.png';
import payPremiums from '../assets/payroll/sq-03-premiums.png';
import payPayslip from '../assets/payroll/sq-04-payslip.png';
import payNoNeg from '../assets/payroll/sq-05-no-negative-pay.png';
import payShifts from '../assets/payroll/sq-02-shifts.png';
import payDash from '../assets/payroll/sq-07-dashboard-reports.png';
import payWays from '../assets/payroll/sq-08-runs-your-way.png';
import posBanner from '../assets/pos/00-banner-1600x900.png';
import posOffline from '../assets/pos/02-works-offline.png';
import posProfit from '../assets/pos/03-real-profit.png';
import posStock from '../assets/pos/04-inventory.png';
import posKitchen from '../assets/pos/05-kitchen-screens.png';
import posRules from '../assets/pos/06-ph-rules.png';
import posDash from '../assets/pos/07-dashboard.png';
import huntScored from '../assets/jobhunter/01-scored.png';
import huntTests from '../assets/jobhunter/02-hidden-tests.png';
import huntRun from '../assets/jobhunter/03-run-progress.png';
import huntPhone from '../assets/jobhunter/04-telegram.png';
import huntProfile from '../assets/jobhunter/06-profile-update.png';
import huntBuilt from '../assets/jobhunter/07-how-its-built.png';

export const site = {
  name: 'Mark Angelo Pasion',
  title: 'Mark Angelo Pasion | Builds software for Philippine small businesses',
  description:
    'Mark Angelo Pasion builds apps for Philippine businesses: Easy Payroll, the ArkBrew cafe POS, the Kaha GCash ledger, the DevPAUTANG loan book and more.',
  email: 'markangelopasion@ymail.com',
  phone: '0956 592 9546',
  github: 'https://github.com/arkienz',
};

// The four scroll steps of the 3D intro, in order. The first is the page's h1.
export const intro = {
  steps: [
    'Four apps that get Philippine payroll, sales, cash and credit right.',
    'Every screen comes from a real app.',
    'Payroll, a cafe POS, a GCash ledger and a loan book.',
    'Pick one and see it run on your own data.',
  ],
};

export const showcases = [
  {
    id: 'payroll',
    name: 'Easy Payroll',
    blurb:
      'Payroll for Philippine companies that gets night shifts, holidays and overtime right: SSS, PhilHealth, Pag-IBIG and withholding tax, and shifts that cross midnight.',
    points: [
      'Premiums multiply, as the rules say. Night overtime at 150 an hour is 206.25, not the 202.50 you get by adding.',
      'Net pay never goes below zero. Loans are cut to what fits and flagged for HR.',
      'Government rates arrive as signed rate packs you review before they apply.',
      'Staff clock in on their own sign-in, with the time stamped by the server.',
    ],
    cta: 'Ask for a payroll walkthrough',
    banner: payBanner,
    shots: [
      { src: payPremiums, title: 'Premiums multiply', sub: 'Night overtime at 150 an hour is 206.25, not 202.50.', alt: 'Night overtime math: 150 times 1.25 times 1.10 is 206.25; adding would give 202.50' },
      { src: payPayslip, title: 'Time logs to payslip', sub: 'SSS, PhilHealth, Pag-IBIG and tax from versioned rate tables.', alt: 'Sample payslip from basic pay to net pay, with contributions and tax' },
      { src: payShifts, title: 'Shifts past midnight', sub: 'A night shift belongs to the day it started.', alt: 'Weekly roster with day, mid, night and rest days on a two-week rotation' },
      { src: payNoNeg, title: 'Net pay never below zero', sub: 'Contributions first, then loans cut to what fits.', alt: 'Short cutoff where a cash advance is cut so net pay stays at zero' },
      { src: payDash, title: 'What needs you', sub: "Today's figures and a numbered list before payday.", alt: 'Dashboard with employee counts, attendance chart and a numbered Needs you list' },
      { src: payWays, title: 'Runs your way', sub: 'One PC, an office server or online; the door clock works offline.', alt: 'Stand-alone, office server and online setups, and a door time clock that keeps taking taps offline' },
    ],
    note: 'Screens show sample data; figures are examples, not official rates.',
  },
  {
    id: 'pos',
    name: 'ArkBrew',
    blurb:
      'The cafe point of sale that knows the real profit on every cup. Sell, track ingredients, run kitchen screens and close the day on an Android tablet or a Windows PC.',
    points: [
      'Cash and GCash checkout keep selling when the internet is down.',
      'Profit after VAT and ingredient costs, with stock that deducts itself.',
      'Kitchen and bar screens, Senior and PWD discounts, and the Z-Reading.',
      "QR Ph through the shop's own account, when there is a connection.",
    ],
    cta: 'Ask for a POS demo',
    banner: posBanner,
    shots: [
      { src: posOffline, title: 'Tuloy ang benta', sub: 'Cash and GCash checkout keep working with no internet.', alt: 'Checkout keeps working with no internet' },
      { src: posProfit, title: 'Real profit per cup', sub: 'After VAT and ingredient costs, not just sales.', alt: 'Real profit per cup after VAT and costs' },
      { src: posStock, title: 'Ingredient stock', sub: 'Sales deduct what they use; low items are flagged.', alt: 'Ingredient inventory and low stock' },
      { src: posKitchen, title: 'Kitchen and bar screens', sub: 'Orders go straight to the people making them.', alt: 'Kitchen and bar order screens' },
      { src: posRules, title: 'Senior, PWD and Z-Reading', sub: 'Philippine discount and closing rules built in.', alt: 'Senior, PWD discounts and Z-Reading' },
      { src: posDash, title: 'Today at a glance', sub: 'Sales, profit, orders and low stock on one screen.', alt: 'Sales dashboard with profit, orders and low stock' },
    ],
    note: 'ArkBrew was called DevPOS until November 2026, the name on these screens. Screens show sample data (Demo Cafe).',
  },
];

export const store = [
  {
    id: 'kaha',
    name: 'Kaha',
    text: "A ledger for sari-sari stores that do GCash cash-in and cash-out. Each transaction goes in with the customer's number and the fee, and the day's fees, GCash balance and cash on hand add up by themselves. No internet, encrypted on the phone or PC.",
    status: 'Free with a 30-day Pro trial. Version 1.1 in testing, installed directly; not yet on Google Play.',
  },
  {
    id: 'utang',
    name: 'DevPAUTANG',
    text: "The listahan, without the lost notebook. For anyone who lends (5-6, hulugan, flat interest): who owes what and when, late penalties added for you, and the day's collection route with reminders. Works offline on Android and Windows.",
    status: 'Pre-release 0.8.0. Screenshots coming soon.',
  },
];

// Newer apps, shown as short cards: what each does and where it stands today (from each app's README).
export const more = [
  {
    id: 'arktap',
    name: 'ArkTap',
    text: 'Write and protect NFC cards that open something when a phone taps them: business cards, review stands, Wi-Fi cards and table tags. Profile pages are published from the app. No account; data stays encrypted on the phone.',
    status: 'Android and Windows; cards are read and written on Android for now. In testing with the first sales partners.',
  },
  {
    id: 'tapswiftserve',
    name: 'TapSwiftServe',
    text: 'Phone ordering for places where people stay put: courts, restaurant tables, resort rooms. A guest taps the card at their spot, the menu opens in the browser with no app or sign-in, and the order goes to a staff tablet at the counter.',
    status: 'Online, phone-first. Getting ready for its first venue pilot.',
  },
  {
    id: 'tapirma',
    name: 'Tapirma',
    text: 'Tap. Pirma. Done. A business uploads its own consent, waiver or agreement PDF and places the fields; customers sign on a counter tablet or their own phone. Each signed PDF gets an audit page and a fingerprint.',
    status: 'Hosted, by monthly subscription. In development, with the first client being set up.',
  },
  {
    id: 'devclient',
    name: 'DevCLIENT',
    text: "A Windows CRM for freelancers: paste a client's message and screenshots, Claude turns them into a fix checklist, then log the work, bill it and record payments. Offline, in one encrypted file.",
    status: 'Windows. In development.',
  },
];

// A tool I built for my own job hunt, not one of the products for sale: no walkthrough pass.
export const tool = {
  id: 'jobhunter',
  name: 'Job Hunter',
  blurb:
    "My own job hunt, run by Claude. A Windows app and a local n8n workflow search onlinejobs.ph, score every new post 0 to 10 against my profile, and draft a cover letter that follows the post's instructions.",
  points: [
    'Every new post read within the hour, scored with a one-line reason.',
    'Hidden tests in a post ("start with...", "mention the word...") listed and followed in the letter.',
    'Good matches go to my phone on Telegram, with the letter ready to copy.',
    'Claude runs with every tool turned off: job posts are untrusted text.',
  ],
  link: 'https://github.com/arkienz/DevJOBHUNTER-Showcase',
  shots: [
    { src: huntScored, title: 'Scored 0 to 10', sub: 'Every new post against my profile, pay converted to USD an hour.', alt: 'Jobs list with scores, pay and results' },
    { src: huntTests, title: 'Hidden tests caught', sub: 'The letter follows every instruction in the post.', alt: 'Post instructions and a draft letter that follows them' },
    { src: huntRun, title: 'Watch the run', sub: 'The search, then each post as Claude reads it.', alt: 'Run progress bar showing post 4 of 6 being read' },
    { src: huntPhone, title: 'Matches on my phone', sub: 'Score, pay, instructions and a letter to copy.', alt: 'Telegram message with score, pay and the draft letter' },
    { src: huntProfile, title: 'Profile keeps up', sub: 'Claude reads my project READMEs and suggests what is missing.', alt: 'Profile update listing projects not yet in the profile' },
    { src: huntBuilt, title: 'How it is built', sub: '.NET app, local n8n, Claude Code with no tools, Telegram.', alt: 'Architecture: app, n8n, Claude Code, Telegram' },
  ],
  note: 'Screens show sample data. Not affiliated with or endorsed by onlinejobs.ph, Telegram or Anthropic.',
};

export const about =
  "I'm Mark Angelo Pasion, a software developer in the Philippines. I build each app end to end: C# and .NET for the apps on Android and Windows, JavaScript and TypeScript for the web ones, and I test the money math on its edges.";

export const principles = [
  { t: 'Offline first', d: 'ArkBrew, Kaha, DevPAUTANG, ArkTap and DevCLIENT need no internet, so work goes on when the connection drops.' },
  { t: 'Money is exact', d: 'Premiums, rounding and compounding are tested on the boundaries.' },
  { t: 'Private by design', d: 'Company data is kept apart on the server; device data is encrypted.' },
];

// The contact wallet: one walkthrough pass per app, each an email with the subject filled in.
export const passes = [
  { name: 'Easy Payroll', for: 'For companies', bring: 'Bring one real cutoff.', mark: '₱' },
  { name: 'ArkBrew', for: 'For cafes', bring: 'Bring your menu.', mark: 'B' },
  { name: 'Kaha', for: 'For sari-sari stores', bring: 'Bring a day of GCash entries.', mark: 'K' },
  { name: 'DevPAUTANG', for: 'For lenders', bring: 'Bring your listahan.', mark: 'U' },
];

export const walkthroughMail = (app: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Free walkthrough: ${app}`)}`;
