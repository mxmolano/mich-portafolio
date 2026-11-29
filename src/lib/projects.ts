import { prisma } from "@/lib/prisma";

export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  content: string | null;
  link: string | null;
  published: boolean;
  createdAt: Date;
};

export async function getProjects(): Promise<ProjectItem[]> {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });
    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}