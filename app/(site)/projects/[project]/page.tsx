import { getProject } from "@/sanity/sanity-utils";
import { urlFor } from "@/sanity/sanity-utils";
import Image from "next/image";

type Props = {
    params: { project: string }
}

export default async function Project({ params }: Props) {
    const slug = params.project;
    const project = await getProject(slug);
    
    if (!project) {
        return <div className="max-w-5xl mx-auto py-20">Project not found</div>;
    }

    const imageUrl = project.image ? urlFor(project.image).url() : null;

    return (
        <div>
            <header className="mb-8">
                <h1 className="text-6xl font-extrabold mb-4">
                    {project.name}
                </h1>
                {project.url && (
                    <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-block bg-gradient-to-r from-orange-400 to-purple-600 via-pink-500 text-white rounded-lg font-bold py-3 px-6 hover:opacity-90 transition-opacity"
                    >
                        View Project
                    </a>
                )}
            </header>
            
            {project.image && imageUrl && (
                <div className="mb-8">
                    <Image 
                        src={imageUrl} 
                        alt={project.name} 
                        width={800} 
                        height={400} 
                        className="object-cover rounded-lg border border-gray-500 w-full"
                    />
                </div>
            )}
            
            {project.content && (
                <div className="prose prose-lg max-w-none">
                    {/* You can add PortableText rendering here if needed */}
                    <p className="text-gray-600 text-lg">
                        Project content will be displayed here when available.
                    </p>
                </div>
            )}
        </div>
    );
}