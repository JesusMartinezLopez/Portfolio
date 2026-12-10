import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { projects } from "@/data/projects";
import { canonical } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const project = await getProject(params);
  const previous = await parent;
  const url = canonical(`/proyectos/${project.slug}/`);
  return {
    title: project.name, description: project.description,
    alternates: { canonical: url },
    openGraph: { ...previous.openGraph, title: project.name, description: project.description, url, type: "article" },
    twitter: { ...previous.twitter, card: "summary_large_image", title: project.name, description: project.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  return <ProjectCaseStudy project={await getProject(params)} />;
}
