import Image from "next/image";
import Link from "next/link";
import { getMessageThreads } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

export default async function MessagesPage() {
    const threads = await getMessageThreads();
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-4xl font-bold tracking-tight">
                    Messages
                </h1>
                <p className="mt-2 text-muted-foreground">
                    Your conversations about resource sharing.
                </p>
            </div>
            
            <Card>
                <CardContent className="p-0">
                    <div className="flex flex-col">
                        {threads.map((thread, index) => (
                            <Link key={thread.id} href={`/messages/${thread.id}`} className="block hover:bg-muted/50 transition-colors">
                                <div className="flex items-center gap-4 p-4">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={thread.user.avatarUrl} />
                                        <AvatarFallback>{thread.user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <p className="font-semibold">{thread.user.name}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {formatDistanceToNow(new Date(thread.lastMessageTimestamp), { addSuffix: true })}
                                            </p>
                                        </div>
                                        <p className="text-sm text-muted-foreground font-medium">Re: {thread.resource.title}</p>
                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{thread.lastMessage}</p>
                                    </div>
                                    {thread.unreadCount > 0 && (
                                        <Badge className="h-6 w-6 justify-center p-0 bg-primary text-primary-foreground">{thread.unreadCount}</Badge>
                                    )}
                                </div>
                                {index < threads.length - 1 && <div className="border-b w-[calc(100%-4rem)] ml-auto"></div>}
                            </Link>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
