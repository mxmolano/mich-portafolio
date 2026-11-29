import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Iniciando la siembra de datos (Seeding)...");

  await prisma.project.deleteMany();

  const project1 = await prisma.project.create({
    data: {
      title: "Sistema de Monitoreo de Recursos",
      description:
        "Dashboard brutalista en tiempo real para visualizar métricas de infraestructura cloud y consumo de API.",
      link: "https://github.com/michelle-molano/resource-dashboard",
      published: true,
      content:
        "# Sistema de Monitoreo\nEste proyecto utiliza WebSockets y Tailwind CSS para renderizar métricas críticas.",
    },
  });

  const project2 = await prisma.project.create({
    data: {
      title: "API Rest de Gestión Financiera",
      description:
        "Microservicio backend de alto rendimiento desarrollado con TypeScript, PostgreSQL y arquitectura limpia.",
      link: "https://github.com/michelle-molano/financial-api",
      published: true,
      content:
        "# API Financiera\nDocumentación OpenAPI 3.0 e integración directa con Supabase.",
    },
  });

  const project3 = await prisma.project.create({
    data: {
      title: "Motor de Portafolios Brutalista",
      description:
        "Template open-source para ingenieros de software enfocado en alto rendimiento, accesibilidad y diseño audaz.",
      link: "https://github.com/michelle-molano/brutalist-portfolio",
      published: true,
      content:
        "# Portafolio Brutalista\nConstruido con Next.js 15, Tailwind v4 y Prisma ORM.",
    },
  });

  console.log("Datos sembrados con éxito:", { project1, project2, project3 });
}

main()
  .catch((e) => {
    console.error("Error durante el seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });