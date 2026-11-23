import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions, solutionBySlug } from "@/data/solutions";
import { SolutionPage } from "@/components/solution-page";
export const dynamicParams=false;
export function generateStaticParams(){return solutions.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const s=solutionBySlug[slug];if(!s)return {};return {title:s.title,description:s.meta,alternates:{canonical:`/solutions/${s.slug}`},openGraph:{title:`${s.title} | AMS`,description:s.meta,images:[s.image],type:"website"}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const solution=solutionBySlug[slug];if(!solution)notFound();return <SolutionPage solution={solution}/>;}
