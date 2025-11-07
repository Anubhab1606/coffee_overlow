import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessagesForThread, mockUsers } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const currentUserId = mockUsers[0].id;

export default async function MessageThreadPage({ params }: { params: { id: string } }) {
    const { thread, messages } = await getMessagesForThread(params.id);

    if (!thread) {
        notFound();
    }
    
    return (
        <div className="flex flex-col h-[calc(100vh-10rem)] bg-card rounded-lg border">
            <header className="flex items-center gap-4 p-4 border-b">
                <Link href="/messages" className="md:hidden">
                    <Button variant="ghost" size="icon"><ArrowLeft/></Button>
                </Link>
                 <Avatar>
                    <AvatarImage src={thread.user.avatarUrl} />
                    <AvatarFallback>{thread.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <p className="font-semibold">{thread.user.name}</p>
                    <p className="text-sm text-muted-foreground">
                        Regarding: <Link href={`/resources/${thread.resource.id}`} className="hover:underline text-primary">{thread.resource.title}</Link>
                    </p>
                </div>
                <Link href={`/resources/${thread.resource.id}`}>
                    <Image src={thread.resource.imageUrl} alt={thread.resource.title} width={50} height={40} className="rounded-md object-cover" />
                </Link>
            </header>

            <main className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((message) => {
                    const isCurrentUser = message.senderId === currentUserId;
                    return (
                        <div key={message.id} className={cn("flex items-end gap-2", isCurrentUser ? "justify-end" : "justify-start")}>
                             {!isCurrentUser && (
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={thread.user.avatarUrl} />
                                    <AvatarFallback>{thread.user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            )}
                            <div className={cn(
                                "max-w-xs md:max-w-md p-3 rounded-xl",
                                isCurrentUser ? "bg-primary text-primary-foreground rounded-br-none" : "bg-muted rounded-bl-none"
                            )}>
                                <p>{message.text}</p>
                                <p className={cn("text-xs mt-1", isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground")}>
                                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </main>

            <footer className="p-4 border-t">
                <div className="relative">
                    <Input placeholder="Type your message..." className="pr-12" />
                    <Button size="icon" className="absolute top-1/2 right-1.5 transform -translate-y-1/2 h-7 w-9">
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            </footer>
        </div>
    );
}
