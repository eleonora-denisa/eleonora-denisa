// Builds every static Cyber Glam asset into assets/.
import { write } from './lib/svg.mjs';
import * as brand from './assets/brand.mjs';

const out = (p, s) => console.log('  ✓', write(p, s));

out('assets/banners/hero.svg', brand.hero());
out('assets/banners/typing.svg', brand.typing([
  'Turning curiosity into code.',
  'Exploring AI and data analytics.',
  'Designing meaningful digital experiences.',
  'Creating. Coding. Evolving.',
]));
out('assets/dividers/divider.svg', brand.divider());
out('assets/banners/footer.svg', brand.footer());
const sections = [
  ['about', 'Behind the Code', 'About me'],
  ['education', 'The Learning Journey', 'Two degrees, in parallel'],
  ['stack', 'My Tech Universe', 'Technologies I have studied and used'],
  ['projects', 'Selected Work', 'Featured repositories'],
  ['elle', 'elle.exe', 'Creative Coding & Digital Experiences'],
  ['experience', 'Experience', 'Teaching, training and teamwork'],
  ['achievements', 'Beyond the Classroom', 'Certifications, hackathons and academic work'],
  ['horizon', 'On the Horizon', 'Current interests and planned work'],
  ['activity', 'The Commit Constellation', 'Real GitHub activity, updated automatically'],
  ['contact', "Let's Connect", 'Say hello'],
];
sections.forEach(([slug, title, sub], i) => out(`assets/banners/section-${String(i + 1).padStart(2, '0')}-${slug}.svg`, brand.section(i + 1, title, sub)));

import * as cards from './assets/cards.mjs';
out('assets/cards/about.svg', cards.about());
out('assets/cards/education.svg', cards.education());
out('assets/cards/tech-universe.svg', cards.stack());
out('assets/cards/project-codebot.svg', cards.projectCodebot());
out('assets/cards/project-eventhub.svg', cards.projectEventhub());
out('assets/cards/project-vat.svg', cards.projectVat());
out('assets/cards/elle-meet-pixie.svg', cards.projectMeetPixie());
out('assets/cards/elle-butterfly-effect.svg', cards.projectButterflies());
out('assets/cards/elle-christmas-wonderland.svg', cards.projectChristmas());
out('assets/cards/elle-perfume-atelier.svg', cards.projectPerfume());
out('assets/cards/experience.svg', cards.experience());
out('assets/cards/beyond-the-classroom.svg', cards.achievements());
out('assets/cards/horizon.svg', cards.horizon());
out('assets/icons/contact-github.svg', cards.button('github', 'GITHUB', '@eleonora-denisa'));
out('assets/icons/contact-linkedin.svg', cards.button('linkedin', 'LINKEDIN', 'Denisa Eleonora Lupu'));
// The public contact address is supplied by the owner at build time, e.g.
//   PROFILE_EMAIL=<address> npm run build
// Without it, the existing email button is kept as is.
if (process.env.PROFILE_EMAIL) out('assets/icons/contact-email.svg', cards.button('mail', 'EMAIL', process.env.PROFILE_EMAIL));

// Placeholders for workflow-generated assets (never overwrite real output).
import fs from 'node:fs';
const placeholder = (p, s) => { if (!fs.existsSync(p)) out(p, s); };
placeholder('assets/generated/contrib-3d.svg', cards.pending('3D Contribution Skyline', 420));
placeholder('assets/generated/snake.svg', cards.pending('Contribution Snake', 240));
