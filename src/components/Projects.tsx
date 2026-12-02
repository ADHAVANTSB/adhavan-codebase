"use client";

import Image from "next/image";

interface Project {
  icon: string;
  title: string;
  description: string;
  tags: Array<{ name: string; icon: string }>;
  link?: string;
  projectLink?: string;
  badge?: string;
}

const projects: Project[] = [
  {
    icon: "/adhavan-codebase/todo.svg",
    title: "Dial Care",
    description:
      "Healthcare appointment booking platform built with Angular, .NET APIs, SQL Server and Azure.",
    badge: "work project",
    link: "#",
    tags: [
      { name: "Angular", icon: "/adhavan-codebase/angular.svg" },
      { name: ".NET 8", icon: "/adhavan-codebase/dotnet.svg" },
      { name: "SQL Server", icon: "/adhavan-codebase/sqlserver.svg" },
      { name: "Azure", icon: "/adhavan-codebase/azure.svg" },
    ],
  },
  {
    icon: "/adhavan-codebase/finance.svg",
    title: "Power BI Dashboard",
    description:
      "Business intelligence dashboard with semantic models over SQL Server and Microsoft Fabric data.",
    link: "#",
    tags: [
      { name: "Power BI", icon: "/adhavan-codebase/powerbi.svg" },
      { name: "Microsoft Fabric", icon: "/adhavan-codebase/fabric.svg" },
      { name: "SQL Server", icon: "/adhavan-codebase/sqlserver.svg" },
    ],
  },
  {
    icon: "/adhavan-codebase/favicon_carrito.ico",
    title: "AI Chocolate Shop",
    description:
      "E-commerce chatbot that helps customers browse products and get instant answers through AI.",
    link: "https://github.com/ADHAVANTSB/AI_chocolate_shop_chat_bot",
    tags: [
      { name: "Python", icon: "/adhavan-codebase/python.svg" },
      { name: "AI", icon: "/adhavan-codebase/ai.svg" },
    ],
  },
  {
    icon: "/adhavan-codebase/favicon_music.ico",
    title: "Nakshatra",
    description:
      "Interactive digital platform built with Angular and TypeScript for a smooth, responsive experience.",
    link: "https://github.com/ADHAVANTSB/nakshatra-app",
    tags: [
      { name: "Angular", icon: "/adhavan-codebase/angular.svg" },
      { name: "TypeScript", icon: "/adhavan-codebase/typescript.svg" },
    ],
  },
  {
    icon: "/adhavan-codebase/favicon_mf.ico",
    title: "Aval AI Assistant",
    description:
      "Bilingual AI voice assistant that listens and responds in English and Tamil.",
    link: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
    tags: [
      { name: "React", icon: "/adhavan-codebase/reactjs.svg" },
      { name: "TypeScript", icon: "/adhavan-codebase/typescript.svg" },
      { name: "AI", icon: "/adhavan-codebase/ai.svg" },
    ],
  },
  {
    icon: "/adhavan-codebase/favicon_fac.ico",
    title: "Document Extraction API",
    description:
      "API that turns documents into structured data using Python, FastAPI and Azure Form Recognizer.",
    link: "#",
    tags: [
      { name: "Python", icon: "/adhavan-codebase/python.svg" },
      { name: "FastAPI", icon: "/adhavan-codebase/fastapi.svg" },
      { name: "Azure", icon: "/adhavan-codebase/azure.svg" },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full">
      <div className="w-full flex flex-col gap-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[17px] font-medium tracking-tight">Projects</h2>

          <a
            href="https://github.com/ADHAVANTSB"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            More
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              suppressHydrationWarning
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty("--x", `${x}px`);
                e.currentTarget.style.setProperty("--y", `${y}px`);
              }}
              className="group relative rounded-xl border border-neutral-800/50 bg-neutral-950/30 overflow-hidden"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--x) var(--y), rgba(255,255,255,0.06), transparent 45%)",
                }}
              />

              <div
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--x) var(--y), rgba(255,255,255,0.35), transparent 60%)",
                  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMask:
                    "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  maskComposite: "exclude",
                  WebkitMaskComposite: "xor",
                  padding: "1px",
                }}
              />

              <div className="relative z-10 project-card-content">
                <div className="flex items-start justify-between project-card-header">
                  <div className="flex items-center gap-3">
                    <div className="project-card-emoji shrink-0">
                      <Image
                        src={project.icon}
                        alt={project.title}
                        width={24}
                        height={24}
                        className="w-6 h-6"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <h3 className="text-[14px] font-medium tracking-tight">
                        {project.title}
                      </h3>

                      {project.projectLink && (
                        <a
                          href={project.projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg
                            className="w-3 h-3 text-neutral-500 hover:text-neutral-300 transition-colors"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 ml-3 flex items-center gap-2">
                    {project.badge && (
                      <span className="px-2 py-0.5 text-[9px] rounded-md bg-neutral-900/80 border border-neutral-800/60 text-neutral-400">
                        {project.badge}
                      </span>
                    )}

                    <a
                      href={project.link || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-500 hover:text-white transition-colors block"
                    >
                      <svg
                        className="w-4.25"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </a>
                  </div>
                </div>

                <p className="text-[13px] text-neutral-400 font-geist-mono project-card-description">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 font-geist-mono project-card-tags">
                  <div className="flex gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2.5 py-1 text-[10.5px] rounded-md bg-neutral-900/60 border border-neutral-800/50 text-neutral-300 flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Image
                          src={tag.icon}
                          alt={tag.name}
                          width={14}
                          height={14}
                          className="w-3.5 h-3.5"
                        />
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
