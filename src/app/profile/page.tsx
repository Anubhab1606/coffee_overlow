import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getResources, mockUsers } from "@/lib/mock-data";
import { Star, Calendar, BookOpen, Edit } from "lucide-react";
import { ResourceCard } from "@/components/features/resources/resource-card";

function StarRating({ rating, count }: { rating: number, count: number }) {
    return (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-5 w-5 ${i < Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'}`}
                    />
                ))}
            </div>
            <span className="font-semibold">{rating.toFixed(1)}</span>
            <span>({count} reviews)</span>
        </div>
    );
}

export default async function ProfilePage() {
    const currentUser = mockUsers[0];
    const allResources = await getResources();
    const userResources = allResources.filter(r => r.user.id === currentUser.id);

    return (
        <div className="space-y-8">
            <Card className="overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary to-blue-400 relative">
                    <Button variant="outline" size="sm" className="absolute top-4 right-4 bg-background/80">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Profile
                    </Button>
                </div>
                <CardContent className="p-6 pt-0">
                    <div className="flex items-end gap-4 -mt-16">
                        <Avatar className="h-32 w-32 border-4 border-background">
                            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                            <AvatarFallback className="text-4xl">{currentUser.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="pb-2">
                            <h1 className="font-headline text-3xl font-bold">{currentUser.name}</h1>
                            <StarRating rating={currentUser.rating} count={currentUser.reviewsCount} />
                        </div>
                    </div>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Joined on {new Date(currentUser.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4" />
                            <span>Registered Courses:</span>
                            <div className="flex flex-wrap gap-1">
                                {currentUser.courses.map(course => <Badge key={course} variant="secondary">{course}</Badge>)}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="listings">
                <TabsList>
                    <TabsTrigger value="listings">My Listings ({userResources.length})</TabsTrigger>
                    <TabsTrigger value="reviews">My Reviews ({currentUser.reviewsCount})</TabsTrigger>
                </TabsList>
                <TabsContent value="listings" className="mt-6">
                    {userResources.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {userResources.map(resource => <ResourceCard key={resource.id} resource={resource} />)}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">You have no active listings.</p>
                    )}
                </TabsContent>
                <TabsContent value="reviews" className="mt-6">
                    <p className="text-center text-muted-foreground py-8">Review content would be displayed here.</p>
                </TabsContent>
            </Tabs>
        </div>
    );
}
