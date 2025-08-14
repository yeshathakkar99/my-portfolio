import { getAllProjects, urlFor } from "@/sanity/sanity-utils";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const projects = await getAllProjects();
  return (
    <div className="space-y-12">
      <div className="text-center space-y-6">
        <p className="text-xl text-slate-600 font-medium">
          Hello everyone, check out my projects!
        </p>

        <h2 className="text-4xl font-bold text-slate-800">My Projects</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) =>{
          const link = `/projects/${project.slug}`;
          const imageUrl = project.image ? urlFor(project.image).url() : null;
          
          return ( 
            <Link href={link} key={project._id} className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:border-blue-300">
              {project.image && imageUrl && (
                <div className="aspect-video overflow-hidden">
                  <Image 
                    src={imageUrl} 
                    alt={project.name} 
                    width={400} 
                    height={225} 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
              )}
              <div className="p-6">
                <div className="font-bold text-lg bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-indigo-800 transition-all duration-300">
                  {project.name}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
