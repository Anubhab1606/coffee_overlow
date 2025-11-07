import { ResourceCard } from '@/components/features/resources/resource-card';
import { AiSearch } from '@/components/features/search/ai-search';
import { getResources } from '@/lib/mock-data';

export default async function HomePage() {
  const allResources = await getResources();
  const featuredResources = allResources.slice(0, 4);
  const recentResources = allResources.slice(4, 8);

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Campus Resource Hub
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Your one-stop marketplace for books, notes, and study materials.
          Powered by AI to find exactly what you need.
        </p>
      </section>

      <AiSearch />

      <section>
        <h2 className="font-headline text-3xl font-bold mb-6">
          Featured Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold mb-6">
          Recently Added
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recentResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>
    </div>
  );
}
