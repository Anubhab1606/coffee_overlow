import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Resource } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const isAvailable = resource.availability === 'Available';

  return (
    <Link href={`/resources/${resource.id}`} className="block group">
        <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="relative aspect-video">
                <Image
                    src={resource.imageUrl}
                    alt={resource.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={resource.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                 <Badge 
                    className={cn(
                        "absolute top-3 right-3",
                        isAvailable ? 'bg-accent text-accent-foreground' : 'bg-destructive/80 text-destructive-foreground'
                    )}
                >
                    {resource.availability}
                </Badge>
                <div className="absolute bottom-3 left-3 right-3">
                    <p className="font-bold text-lg text-white">
                        {resource.price.type === 'rent' ? `$${resource.price.amount.toFixed(2)}/day` : `$${resource.price.amount.toFixed(2)}`}
                    </p>
                </div>
            </div>
            <CardContent className="p-4 flex-grow flex flex-col">
                <Badge variant="secondary" className="mb-2 self-start">{resource.category}</Badge>
                <h3 className="font-headline text-lg font-semibold leading-tight text-foreground group-hover:text-primary transition-colors">
                    {resource.title}
                </h3>
            </CardContent>
            <CardFooter className="p-4 flex justify-between items-center bg-muted/50">
                <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={resource.user.avatarUrl} />
                        <AvatarFallback>{resource.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-muted-foreground">{resource.user.name}</span>
                </div>
            </CardFooter>
        </Card>
    </Link>
  );
}
