import Image from "next/image";

interface Technology {
  name: string;
  icon: string;
  category: string;
}

const technologies: Technology[] = [
  { name: "Angular", icon: "/adhavan-codebase/angular.svg", category: "Frontend" },
  { name: "TypeScript", icon: "/adhavan-codebase/typescript.svg", category: "Language" },
  { name: "C#", icon: "/adhavan-codebase/csharp.svg", category: "Language" },
  { name: ".NET 8", icon: "/adhavan-codebase/dotnet.svg", category: "Backend" },
  { name: "SQL Server", icon: "/adhavan-codebase/sqlserver.svg", category: "Database" },
  { name: "MySQL", icon: "/adhavan-codebase/mysql.svg", category: "Database" },
  { name: "Azure", icon: "/adhavan-codebase/azure.svg", category: "Cloud" },
  { name: "Git", icon: "/adhavan-codebase/github_dark.svg", category: "Tools" },
];

export default function Technologies() {
  return (
    <section id="technologies">
      <h2 className="text-lg font-semibold mb-6 tracking-tight">
        Technologies I work with
      </h2>

      <p className="max-w-xl text-neutral-400 text-sm mb-12 leading-relaxed">
        Tools and technologies I use to build enterprise applications.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 ">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className="group border border-neutral-800/50 rounded-xl px-7 py-6 hover:border-neutral-700 transition-all cursor-pointer bg-neutral-950/30 hover:bg-neutral-950/50"
          >
            <div className="mb-3">
              <Image
                src={tech.icon}
                alt={tech.name}
                width={28}
                height={28}
                className="w-7 h-7"
              />
            </div>
            <h3 className="text-sm font-medium mb-0.5 leading-snug pl-0.5">
              {tech.name}
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {tech.category}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
