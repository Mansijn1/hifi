export const phone = '0451 182 000';
export const phoneLink = 'tel:+61451182000';
export const email = 'info@hifloplumbing.com.au';

export const branches = {
  mountains: {
    name: 'Blue Mountains Branch',
    address: 'PO Box 3146, East Blaxland, NSW 2774',
    telephone: phone,
    phoneLink,
  },
  penrith: {
    name: 'Penrith Branch',
    address: 'Unit 11 / 55 Leland St, Penrith, NSW 2750',
    telephone: '02 4722 8908',
    phoneLink: 'tel:+61247228908',
  },
};

export const areas = [
  {
    id: 'blue-mountains', name: 'Blue Mountains', branch: 'mountains',
    description: 'Local plumbing for homes and businesses from the lower mountains to Katoomba and the surrounding towns.',
    suburbs: ['East Blaxland', 'Blaxland', 'Faulconbridge', 'Springwood', 'Glenbrook', 'Lawson', 'Leura', 'Katoomba', 'Wentworth Falls'],
  },
  {
    id: 'penrith', name: 'Penrith & Surrounds', branch: 'penrith',
    description: 'Drain clearing, hot water and maintenance throughout Penrith and the surrounding suburbs.',
    suburbs: ['Penrith', 'Kingswood', 'Cranebrook', 'Jordan Springs', 'Cambridge Gardens', 'Werrington', 'Werrington County', 'South Penrith', 'Emu Plains', 'Emu Heights'],
  },
  {
    id: 'hawkesbury', name: 'Hawkesbury', branch: 'penrith',
    description: 'Residential and commercial plumbing throughout the Hawkesbury, from Richmond to Windsor.',
    suburbs: ['Richmond', 'Windsor', 'North Richmond'],
  },
  {
    id: 'lithgow', name: 'Lithgow', branch: 'mountains',
    description: 'Plumbing repairs and planned work in Lithgow. Call the team to discuss your address and availability.',
    suburbs: ['Lithgow'],
  },
  {
    id: 'western-sydney', name: 'Greater Western Sydney', branch: 'penrith',
    description: 'Repairs, maintenance and installations for homes, businesses and worksites across the west.',
    suburbs: ['Erskine Park', 'St Clair', 'Minchinbury'],
  },
];

export const blueMountainsGoogleRating = {
  score: 4.9,
  source: 'https://reviews.birdeye.com/hi-flo-plumbing-blue-mountains-166989487252767',
  maps: 'https://www.google.com/maps?cid=7916492082196526357',
};

export const feedback = [
  {
    name: 'Judy Petrie',
    topic: 'Blocked Sewer Line',
    category: 'blocked-drains',
    rating: 5,
    summary: 'Judy appreciated the prompt response, clear explanation and upfront quote for her blocked sewer line. The crew left the area tidy.',
    source: 'Website testimonial',
  },
  {
    name: 'Gerrie Hunter',
    topic: 'Hot Water Systems',
    category: 'hot-water-and-gas',
    rating: 5,
    excerpt: 'he arrives when he says he will',
    summary: 'Gerrie praised reliable arrival and straightforward pricing on several jobs, including new hot water systems.',
    source: 'Blue Mountains Google review',
    sourceUrl: blueMountainsGoogleRating.source,
  },
  {
    name: 'Emma S',
    topic: 'Household Repairs',
    category: 'general-plumbing',
    rating: 5,
    excerpt: 'Super responsive, quick to attend, and very professional.',
    summary: 'Emma called the team for several repairs and appreciated the reasonable charges and clear options for each job.',
    source: 'Website testimonial',
  },
  {
    name: 'Jay McKenzie',
    topic: 'General Plumbing',
    category: 'general-plumbing',
    rating: 5,
    excerpt: 'Clear and open communication throughout the whole process.',
    summary: 'Jay said the team made the job straightforward and praised the quality of the work and the crew’s professionalism.',
    source: 'Blue Mountains Google review',
    sourceUrl: blueMountainsGoogleRating.source,
  },
  {
    name: 'Michael Jeffrey',
    topic: 'Drain and Pipework',
    category: 'blocked-drains',
    rating: 5,
    summary: 'Michael praised the crew for locating and clearing tree roots that had blocked his sewer line.',
    source: 'Blaxland listing on Word of Mouth',
    sourceUrl: 'https://www.wordofmouth.com.au/reviews/hi-flo-plumbing',
  },
  {
    name: 'Mark Stary',
    topic: 'Hot Water Replacement',
    category: 'hot-water-and-gas',
    rating: 5,
    excerpt: 'The crew were courteous, professional and completed the job in short order.',
    summary: 'Mark said the team replaced his broken hot water system within 48 hours.',
    source: 'Former Penrith Google listing',
    sourceUrl: 'https://www.google.com/maps?cid=9605255074136226286',
  },
];

function normalisePlace(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const places = areas.flatMap(area =>
  [...new Set([area.name, ...area.suburbs])].map(name => ({
    name, region: area.name, words: normalisePlace(name),
  })),
).sort((first, second) => second.words.length - first.words.length);

export function findCoverage(input) {
  const words = ` ${normalisePlace(input)} `;
  return places.find(place => words.includes(` ${place.words} `)) ?? null;
}

export function isValidPhone(input) {
  const digits = input.replace(/\D/g, '');
  return /^\+?[\d().\s-]+$/.test(input) && digits.length >= 8 && digits.length <= 15;
}

export function formatEnquiry(entries) {
  return entries.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`).join('\r\n');
}
