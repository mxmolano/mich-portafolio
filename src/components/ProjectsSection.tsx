import { getProjects } from "@/lib/projects";
import { Card, Panel } from "@/components/ui";
import { ArrowUpRight, FolderGit2 } from "lucide-react";

export async function ProjectsSection() {
  const projects = await getProjects();

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl scroll-mt-10 px-5 pt-12 pb-24"
    >
      <div className="mb-10 text-center lg:text-left">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Portafolio
        </p>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Proyectos Destacados
        </h2>
        <p className="mt-3 text-sm text-muted-foreground md:text-base">
          Sistemas y aplicaciones construidas con Next.js, Prisma y Supabase.
        </p>
      </div>

      {projects.length === 0 ? (
        <Panel className="p-8 text-center text-muted-foreground">
          No hay proyectos disponibles en este momento.
        </Panel>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col justify-between p-6 transition-all hover:border-border-strong"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <FolderGit2 className="size-6 text-primary" />
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
                <h3 className="text-xl font-bold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>
              </div>

              {project.link && (
                <div className="mt-6 pt-4 border-t border-border">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary hover:underline"
                  >
                    Ver Proyecto
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}