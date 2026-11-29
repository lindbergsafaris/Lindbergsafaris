import { NextResponse } from 'next/server';
import {
  getTours,
  getDestinationCategories,
  getDestinationPostsByCategory,
  getAccommodations,
  getBlogPosts,
} from '@/lib/data';
import { slugify } from '@/lib/slugUtils';
import { SITE_URL, SITE_NAME } from '@/lib/siteConfig';

export const revalidate = 3600;

function cleanDesc(text?: string, fallback = ''): string {
  const raw = (text || fallback || '').replace(/\s+/g, ' ').trim();
  return raw.length > 180 ? `${raw.slice(0, 177)}...` : raw;
}

export async function GET() {
  const [tours, categories, accommodations, blogPosts] = await Promise.all([
    getTours().catch(() => []),
    getDestinationCategories().catch(() => []),
    getAccommodations().catch(() => []),
    getBlogPosts().catch(() => []),
  ]);

  const categoryPosts = await Promise.all(
    categories.map(async (cat) => ({
      category: cat,
      posts: await getDestinationPostsByCategory(cat.slug).catch(() => []),
    }))
  );

  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> Lindberg Safaris (Lindberg Holidays & Safaris) is a Nairobi-based Kenya safari and East Africa tour operator offering tailor-made wildlife safaris, beach holidays, flight ticketing, hotel reservations, visa support, and private transport.`,
    '',
    '## Tours',
    `- [All Safari Tours & Packages](${SITE_URL}/tours): Browse curated Kenya and East Africa wildlife safaris and holiday packages.`,
  ];

  for (const tour of tours) {
    const slug = slugify(tour.slug?.current || tour._id);
    if (!slug) continue;
    lines.push(
      `- [${tour.title}](${SITE_URL}/tours/${slug}): ${cleanDesc(
        tour.description,
        `${tour.duration || 'Multi-day'} safari package in ${tour.location || 'East Africa'}.`
      )}`
    );
  }

  lines.push(
    '',
    '## Destinations',
    `- [All Destinations](${SITE_URL}/destinations): Hub of regional safari guides across Kenya, Africa, and international holidays.`
  );

  for (const { category, posts } of categoryPosts) {
    lines.push(
      `- [${category.name}](${SITE_URL}/regions/${category.slug}): ${cleanDesc(
        category.description,
        `Safari and holiday destinations in ${category.name}.`
      )}`
    );
    for (const post of posts) {
      lines.push(
        `- [${post.title}](${SITE_URL}/destinations/${post.slug}): ${cleanDesc(
          post.excerpt,
          `Travel guide for ${post.title}.`
        )}`
      );
    }
  }

  lines.push(
    '',
    '## Accommodation',
    `- [Safari Lodges](${SITE_URL}/accommodation/lodges): Handpicked safari lodges in Kenya and East Africa.`,
    `- [Luxury Tented Camps](${SITE_URL}/accommodation/luxury-camps): Exclusive tented camps inside premier wildlife reserves.`,
    `- [Holiday Homes](${SITE_URL}/accommodation/holiday-homes): Private villas and holiday homes for families and groups.`,
    `- [Town Hotels](${SITE_URL}/accommodation/town-hotels): Comfortable city stays in Nairobi and major hubs.`,
    `- [Resort Hotels](${SITE_URL}/accommodation/resort-hotels): Coastal and island beach resorts.`,
    `- [Bush Camps](${SITE_URL}/accommodation/bush-camps): Intimate wilderness bush camps.`
  );

  for (const acc of accommodations.slice(0, 15)) {
    const slug = slugify(acc.name);
    if (!slug) continue;
    lines.push(
      `- [${acc.name}](${SITE_URL}/accommodation/${slug}): ${cleanDesc(
        acc.description,
        `Accommodation in ${acc.location || 'East Africa'}.`
      )}`
    );
  }

  lines.push(
    '',
    '## Services',
    `- [Travel Services Overview](${SITE_URL}/services): Full range of East Africa travel, ticketing, and safari planning services.`,
    `- [Air & Cruise Ticketing](${SITE_URL}/services/flights): Domestic and international flight and cruise reservations.`,
    `- [Hotel & Lodge Booking](${SITE_URL}/services/hotel-booking): Curated safari lodges, resorts, and hotels worldwide.`,
    `- [Safari Transport & Car Hire](${SITE_URL}/services/transport): 4x4 Land Cruisers, transfers, and car hire in Kenya.`,
    `- [Visa Application Assistance](${SITE_URL}/services/visa): Guidance for Schengen, US, UK, UAE, and e-visa applications.`,
    `- [Custom Safari Itineraries](${SITE_URL}/services/custom-itineraries): Tailor-made Kenya and East Africa safari itineraries.`,
    '',
    '## Blog',
    `- [Safari Journal & Travel Guides](${SITE_URL}/blog): Travel tips, wildlife guides, and safari stories.`
  );

  for (const post of blogPosts) {
    const slug = slugify(post.slug?.current || post._id);
    if (!slug) continue;
    lines.push(
      `- [${post.title}](${SITE_URL}/blog/${slug}): ${cleanDesc(
        post.excerpt,
        `Safari journal article on ${post.title}.`
      )}`
    );
  }

  lines.push(
    '',
    '## Company & Contact',
    `- [About Lindberg Safaris](${SITE_URL}/company): Company story, conservation impact, leadership team, and FAQs.`,
    `- [Contact Us](${SITE_URL}/contact): United Bible Society Building, Off Ngong Road, Nairobi, Kenya. Phone: +254743377948. Email: lindberg@lindbergsafaris.com.`,
    '',
    '## Optional',
    `- [Sitemap](${SITE_URL}/sitemap.xml): XML sitemap of all indexable pages.`
  );

  return new NextResponse(lines.join('\n') + '\n', {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
