import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CreatorPage } from "@/components/creator-page";
import { creators, getCreator } from "@/data/creators";
export function generateStaticParams() { return creators.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const creator = getCreator((await params).slug); return { title: creator ? creator.name : "Creator not found", description: creator?.description }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const creator = getCreator((await params).slug); if (!creator) notFound(); return <CreatorPage creator={creator}/>; }
