import { AiSearch } from "@/components/features/search/ai-search";

export default function SearchPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Search for Resources
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Use our intelligent search to find textbooks, notes, lab equipment, and more.
        </p>
      </div>

      <AiSearch />
    </div>
  );
}
