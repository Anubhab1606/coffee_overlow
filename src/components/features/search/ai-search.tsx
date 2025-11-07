"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { performSearch } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Search, Wand2 } from 'lucide-react';
import { resourceCategories } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const searchSchema = z.object({
  keywords: z.string().min(1, 'Please enter keywords to search.'),
  category: z.string().optional(),
  location: z.string().optional(),
});

type SearchFormValues = z.infer<typeof searchSchema>;

function SearchResultItem({ title, description }: { title: string, description: string }) {
    return (
        <div className="p-4 border rounded-lg hover:bg-card-foreground/5 transition-colors">
            <h4 className="font-semibold text-primary">{title}</h4>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}

export function AiSearch() {
  const [searchResults, setSearchResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      keywords: '',
      category: 'all',
      location: '',
    },
  });

  async function onSubmit(data: SearchFormValues) {
    setIsLoading(true);
    setError(null);
    setSearchResults(null);

    try {
      const mockCourseRegistrations = 'CS101, MATH203';
      
      const response = await performSearch({
        keywords: data.keywords,
        categories: data.category === 'all' ? '' : data.category || '',
        location: data.location || '',
        courseRegistrations: mockCourseRegistrations,
      });

      setSearchResults(response);

    } catch (e) {
      console.error(e);
      setError('An error occurred during the search. The AI model may be unavailable. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  const parseAiList = (listString: string | undefined): {title: string, description: string}[] => {
      if (!listString) return [];
      return listString.split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0 && line.includes(':') && !line.startsWith("###"))
        .map(line => {
          const parts = line.split(':');
          const title = parts[0].replace(/^-/,'').replace(/\*\*/g, '').trim();
          const description = parts.slice(1).join(':').trim();
          return { title, description };
        });
  }

  const parsedSearchResults = parseAiList(searchResults?.searchResults);
  const parsedRecommendedResults = parseAiList(searchResults?.recommendedResources);

  return (
    <Card className="w-full bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Wand2 className="text-primary" />
            Intelligent Resource Search
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>What are you looking for?</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 'Calculus textbook', 'Biology lab notes'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                {resourceCategories.map(cat => <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            
            <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Search with AI
                </>
              )}
            </Button>
          </form>
        </Form>

        {isLoading && (
            <div className="text-center p-8">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">AI is thinking...</p>
            </div>
        )}

        {error && !isLoading && (
            <Alert variant="destructive" className="mt-6">
                <AlertTitle>Search Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        
        {searchResults && !isLoading && !error &&(
          <div className="mt-8 space-y-8">
            {parsedSearchResults.length > 0 && (
                <div>
                    <h3 className="font-headline text-2xl font-bold mb-4">Search Results</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {parsedSearchResults.map((item, index) => <SearchResultItem key={`search-${index}`} {...item} />)}
                    </div>
                </div>
            )}
            {parsedRecommendedResults.length > 0 && (
                <div>
                    <h3 className="font-headline text-2xl font-bold mb-4">Recommended For You</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {parsedRecommendedResults.map((item, index) => <SearchResultItem key={`rec-${index}`} {...item} />)}
                    </div>
                </div>
            )}
            {parsedSearchResults.length === 0 && parsedRecommendedResults.length === 0 && (
                 <div className="text-center p-8 border-dashed border-2 rounded-lg mt-6">
                    <p className="text-muted-foreground">No results found for your query. Try different keywords.</p>
                </div>
            )}
          </div>
        )}

      </CardContent>
    </Card>
  );
}
