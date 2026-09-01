const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`.replace(/\/{2,}/g, '/');

export const SITE = {
  name: 'Ever Ready Pin',
  legalName: 'Ever Ready Grinding & Pin Mfg.',
  phone: '815-874-4949',
  fax: '815-874-6080',
  email: 'sales@everreadypin.com',
  addressLines: ['5560 International Drive', 'Rockford, IL 61109'],
  mapEmbedUrl: 'https://www.google.com/maps?q=5560%20International%20Drive%2C%20Rockford%2C%20IL%2061109&output=embed',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=5560%20International%20Drive%2C%20Rockford%2C%20IL%2061109',
  logoUrl: assetUrl('logo.png'),
  lineCardUrl: assetUrl('line-card.pdf'),
};

export const PAGE_TITLES = {
  Home: 'Precision Grinding & Custom Pins',
  Services: 'Services',
  About: 'About',
  Capabilities: 'Capabilities',
  Contact: 'Request a Quote',
  KnockoutPins: 'Knockout Pins',
  StandardKOPins: 'Standard KO Pins',
  CustomPunches: 'Custom Punches',
  DrillBlanks: 'Drill Blanks',
  MedicalTooling: 'Medical Tooling',
  ProductionGrinding: 'Production Grinding',
  CenterlessGrinding: 'Centerless Grinding',
};

export const PAGE_DESCRIPTIONS = {
  Home: 'Ever Ready Pin provides ISO 9001:2015 precision grinding, knockout pins, custom punches, drill blanks, and high-tolerance manufacturing support.',
  Services: 'Explore Ever Ready Pin services including knockout pins, medical tooling, custom punches, centerless grinding, and production grinding.',
  About: 'Learn about Ever Ready Grinding & Pin Manufacturing, a Rockford, IL precision manufacturer serving industrial, fastener, and tooling customers.',
  Capabilities: 'Review Ever Ready Pin manufacturing capabilities, tolerances, materials, grinding capacity, inspection support, and production scale.',
  Contact: 'Request a quote from Ever Ready Pin for precision grinding, custom pins, punches, drill blanks, and manufacturing support.',
  KnockoutPins: 'Standard and custom knockout pins for fastener and tooling programs with quick-turn availability from Ever Ready Pin.',
  StandardKOPins: 'Customize standard KO pins by style, length, diameter, live 3D preview, and estimated pricing.',
  CustomPunches: 'Custom extrusion, piercing, marking, and forming punches made to print with premium tool steels and tight tolerance control.',
  DrillBlanks: 'Precision drill blanks and burr blanks manufactured with tight diameter, finish, and material control.',
  MedicalTooling: 'Medical tooling and surgical blanks supported by precision grinding, traceability, and inspection documentation.',
  ProductionGrinding: 'Production grinding, bar grinding, and high-volume precision grinding support from Ever Ready Pin.',
  CenterlessGrinding: 'Centerless grinding services for tight diameter control, finish requirements, and production manufacturing programs.',
};
