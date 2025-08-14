import { getPage } from "@/sanity/sanity-utils"
import { PortableText } from "next-sanity"

export default async function Page({ params }: { params: { slug: string } }) {

  const page = await getPage(params.slug)

  return <div>
    <h1 className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent text-4xl font-bold">{page?.title}</h1>
    <div className="mt-10 text-lg text-slate-700">
      <PortableText value={page?.content} />
    </div>
  </div>
}