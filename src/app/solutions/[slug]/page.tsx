import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions, solutionBySlug } from "@/data/solutions";
import { SolutionPage } from "@/components/solution-page";
export const dynamicParams=false;
export function generateStaticParams(){return solutions.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const s=solutionBySlug[slug];if(!s)return {};const title=s.seoTitle?{absolute:s.seoTitle}:s.title;const description=s.seoDescription||s.meta;return {title,description,keywords:s.keywords,alternates:{canonical:`/solutions/${s.slug}`},openGraph:{title:s.seoTitle||`${s.title} | AMS`,description,url:`/solutions/${s.slug}/`,siteName:"Senshost by AMS",images:[s.image],type:"website"},twitter:{card:"summary_large_image",title:s.seoTitle||`${s.title} | AMS`,description,images:[s.image]}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const solution=solutionBySlug[slug];if(!solution)notFound();return <SolutionPage solution={solution}/>;}
