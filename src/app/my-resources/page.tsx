import Link from "next/link";
import { ResourceCard } from "@/components/features/resources/resource-card";
import { Button } from "@/components/ui/button";
import { getResources, mockUsers } from "@/lib/mock-data";
import { PlusCircle } from "lucide-react";

export default async function MyResourcesPage() {
    const allResources = await getResources();
    const currentUser = mockUsers[0];
    const myResources = allResources.filter(r => r.user.id === currentUser.id);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="font-headline text-4xl font-bold tracking-tight">
                        My Listed Resources
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Manage your items and see their status.
                    </p>
                </div>
                <Link href="/list-resource">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        List New Resource
                    </Button>
                </Link>
            </div>

            {myResources.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {myResources.map((resource) => (
                        <ResourceCard key={resource.id} resource={resource} />
                    ))}
                </div>
            ) : (
                <div className="text-center p-12 border-2 border-dashed rounded-lg">
                    <h2 className="text-xl font-semibold">You haven't listed any resources yet.</h2>
                    <p className="mt-2 text-muted-foreground">
                        Click the button below to share your first item with the campus community.
                    </p>
                    <Button asChild className="mt-4">
                        <Link href="/list-resource">
                             <PlusCircle className="mr-2 h-4 w-4" />
                            List a Resource
                        </Link>
                    </Button>
                </div>
            )}
        </div>
    );
}
