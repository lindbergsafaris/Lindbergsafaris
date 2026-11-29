import { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import DestinationCard from '@/components/destinations/DestinationCard';
import JsonLd from '@/components/JsonLd';
import { getDestinationCategories, getDestinationPostsByCategory } from '@/lib/data';
import { createBreadcrumbsSchema } from '@/lib/breadcrumbs';
import { SITE_URL } from '@/lib/siteConfig';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Destinations | Kenya & Global Safari Guides',
  description:
    'Explore safari destinations across Kenya, East Africa, and worldwide with Lindberg Safaris. Browse regional travel guides, national parks, and holiday ideas.',
  alternates: { canonical: `${SITE_URL}/destinations` },
  openGraph: {
    title: 'Destinations | Kenya & Global Safari Guides | Lindberg Safaris',
    description:
      'Explore safari destinations across Kenya, East Africa, and worldwide with Lindberg Safaris.',
    url: `${SITE_URL}/destinations`,
  },
  twitter: { card: 'summary_large_image' },
};

export default async function DestinationsHubPage() {
  const categories = await getDestinationCategories();
  const categoriesWithPosts = await Promise.all(
    categories.map(async (category) => {
      const posts = await getDestinationPostsByCategory(category.slug);
      return { category, posts };
    })
  );

  const breadcrumbsSchema = createBreadcrumbsSchema([
    { name: 'Destinations', url: '/destinations' },
  ]);

  return (
    <>
      <JsonLd schema={breadcrumbsSchema} />

      <div className="bg-primary text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Destinations</h1>
          <p className="text-lg text-gray-100 max-w-2xl">
            Discover iconic wildlife reserves, coastal escapes, and unforgettable travel destinations
            across Kenya, East Africa, and beyond.
          </p>
        </Container>
      </div>

      <Section className="bg-primary">
        <Container>
          <div className="space-y-16">
            {categoriesWithPosts.map(({ category, posts }) => (
              <section key={category._id} aria-labelledby={`region-${category.slug}`}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-white/15 pb-4">
                  <div>
                    <h2
                      id={`region-${category.slug}`}
                      className="text-2xl md:text-3xl font-serif font-bold text-white mb-2"
                    >
                      <Link
                        href={`/regions/${category.slug}`}
                        className="hover:text-secondary transition-colors"
                      >
                        {category.name}
                      </Link>
                    </h2>
                    {category.description && (
                      <p className="text-gray-100 max-w-2xl text-sm md:text-base">
                        {category.description}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/regions/${category.slug}`}
                    className="text-sm font-semibold text-secondary hover:text-white underline underline-offset-4 shrink-0"
                  >
                    Explore {category.name}
                  </Link>
                </div>

                {posts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {posts.map((post) => (
                      <DestinationCard
                        key={post._id}
                        id={post.slug}
                        name={post.title}
                        image={post.image?.url || ''}
                        tourCount={post.tourCount || 0}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-200 text-sm">
                    Destination guides for {category.name} are coming soon.
                  </p>
                )}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
