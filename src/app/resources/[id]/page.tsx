import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getResourceById, getReviewsForResource } from '@/lib/mock-data';
import type { Review, User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Star, MessageSquare, MapPin } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

function StarRating({ rating, className }: { rating: number, className?: string }) {
    return (
        <div className={`flex items-center gap-1 ${className}`}>
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'}`}
                />
            ))}
        </div>
    );
}

function ReviewCard({ review }: { review: Review }) {
    return (
        <div className="flex gap-4">
            <Avatar>
                <AvatarImage src={review.user.avatarUrl} alt={review.user.name} />
                <AvatarFallback>{review.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="flex justify-between items-center">
                    <p className="font-semibold">{review.user.name}</p>
                    <StarRating rating={review.rating} />
                </div>
                <p className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                <p className="mt-2">{review.comment}</p>
            </div>
        </div>
    )
}

function SellerCard({ user }: { user: User }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>About the Seller</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="text-lg font-bold">{user.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <StarRating rating={user.rating} />
                        <span>({user.reviewsCount} reviews)</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" asChild>
                    <Link href={`/messages/new?userId=${user.id}`}>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Contact Seller
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    )
}

export default async function ResourceDetailPage({ params }: { params: { id: string } }) {
    const resource = await getResourceById(params.id);

    if (!resource) {
        notFound();
    }

    const reviews = await getReviewsForResource(params.id);
    const isAvailable = resource.availability === 'Available';

    return (
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="md:col-span-2 space-y-8">
                <Card className="overflow-hidden">
                    <div className="relative aspect-video">
                        <Image
                            src={resource.imageUrl}
                            alt={resource.title}
                            fill
                            className="object-cover"
                            data-ai-hint={resource.imageHint}
                            priority
                        />
                    </div>
                    <CardHeader>
                        <div className="flex flex-wrap gap-2 items-center justify-between">
                            <Badge variant="secondary">{resource.category}</Badge>
                            <Badge className={isAvailable ? 'bg-accent text-accent-foreground' : 'bg-destructive'}>
                                {resource.availability}
                            </Badge>
                        </div>
                        <CardTitle className="font-headline text-4xl pt-2">{resource.title}</CardTitle>
                        <p className="text-3xl font-bold text-primary">
                            {resource.price.type === 'rent' ? `$${resource.price.amount.toFixed(2)} / day` : `$${resource.price.amount.toFixed(2)}`}
                        </p>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{resource.description}</p>
                        <div className="flex items-center gap-2 mt-4 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>Available near {resource.location}</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Ratings & Reviews ({reviews.length})</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {reviews.map((review, index) => (
                            <>
                                <ReviewCard key={review.id} review={review} />
                                {index < reviews.length - 1 && <Separator />}
                            </>
                        ))}
                    </CardContent>
                    <CardFooter className="flex-col items-start gap-4">
                        <h3 className="font-semibold">Leave a Review</h3>
                        <Textarea placeholder="Share your experience with this resource and seller..." />
                        <Button>Submit Review</Button>
                    </CardFooter>
                </Card>
            </div>

            <div className="md:col-span-1 space-y-6">
                <SellerCard user={resource.user} />
            </div>
        </div>
    );
}
