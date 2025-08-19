import { Section } from "./section";
import { Database, Atom, Braces, Server } from "lucide-react"; 
import Link from "next/link";
import type { SVGProps } from "react";

// Updated PythonIcon to accept props, especially className, for consistent styling.
const PythonIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    {...props} // Spread props to allow className and other SVG attributes to be passed
  >
    <title>Python</title>
    <path d="M12.079 2.444c-2.755 0-4.989 2.233-4.989 4.988v2.422H4.668V4.866C4.668 2.18.001 0 .001 0L0 7.377v2.488H4.988V7.31c0-1.308 1.058-2.367 2.367-2.367h4.731c1.308 0 2.367 1.058 2.367 2.367v2.488H19V7.377l-.001-7.377s-4.667 2.18-4.667 4.866v2.489h-2.423v-2.42c0-2.756-2.233-4.99-4.989-4.99zm0 19.112c2.755 0 4.989-2.233 4.989-4.988v-2.422h2.422v4.988c0 2.686 4.667 4.866 4.667 4.866l.001-7.377v-2.488H14.09v2.488c0 1.308-1.058 2.367-2.367 2.367h-4.73c-1.309 0-2.368-1.058-2.368-2.367v-2.488H0v2.488l.001 7.377s4.667-2.18 4.667-4.866v-4.988h2.422v2.422c0 2.755 2.233 4.988 4.989 4.988zM7.096 9.799h9.808v4.404H7.096V9.799z" />
  </svg>
);

// C Language Icon
const CIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    {...props}
  >
    <title>C</title>
    <path d="M15.852 5.688A2.784 2.784 0 0 0 12.8 3.9a2.784 2.784 0 0 0-3.052 1.788 2.784 2.784 0 0 0-1.088 3.36 2.784 2.784 0 0 0 2.44 1.952 2.784 2.784 0 0 0 3.052-1.788 2.784 2.784 0 0 0 1.7-3.524zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm2.987 19.01H9.013v-2.004h5.974zm0-4.008H9.013v-2.004h5.974zm0-4.008H9.013V9.99h5.974z" />
  </svg>
);

// Java Icon
const JavaIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    {...props}
  >
    <title>Java</title>
    <path d="M8.851 16.025c-.194.291-.455.544-.748.768-.35.278-.729.509-1.134.694-.405.185-.836.322-1.28.405-.443.083-.901.125-1.369.125-.468 0-.926-.042-1.369-.125-.444-.083-.875-.22-1.28-.405-.405-.185-.784-.416-1.134-.694-.293-.224-.554-.477-.748-.768-.194-.291-.455-.544-.748-.768-.35-.278-.729-.509-1.134-.694-.405-.185-.836-.322-1.28-.405C-.026 14.58-.468 14.538-1 14.538v-1.125c.468 0 .926.042 1.369.125.444.083.875.22 1.28.405.405.185.784.416 1.134.694.293.224.554.477.748.768.194.291.455.544.748.768.35.278.729.509 1.134.694.405.185.836.322 1.28.405.443.083.901.125 1.369.125.468 0 .926-.042 1.369-.125.444-.083.875-.22 1.28-.405.405-.185.784-.416 1.134-.694.293-.224.554-.477.748-.768.194-.291.455-.544.748-.768.35-.278.729-.509 1.134-.694.405-.185.836-.322 1.28-.405.443-.083.901-.125 1.369-.125v1.125c-.468 0-.926.042-1.369.125-.444.083-.875.22-1.28.405-.405.185-.784.416-1.134.694-.293.224-.554.477-.748.768-.194.291-.455.544-.748.768-.35.278-.729.509-1.134.694-.405.185-.836.322-1.28.405-.443.083-.901.125-1.369.125zM12 3.75c-1.28 0-2.5.25-3.625.719a8.206 8.206 0 0 0-2.953 2.078 8.206 8.206 0 0 0-2.078 2.953C3 10.625 2.75 11.845 2.75 13.125c0 1.28.25 2.5.719 3.625a8.206 8.206 0 0 0 2.078 2.953 8.206 8.206 0 0 0 2.953 2.078c1.125.469 2.345.719 3.625.719 1.28 0 2.5-.25 3.625-.719a8.206 8.206 0 0 0 2.953-2.078 8.206 8.206 0 0 0 2.078-2.953c.469-1.125.719-2.345.719-3.625 0-1.28-.25-2.5-.719-3.625a8.206 8.206 0 0 0-2.078-2.953 8.206 8.206 0 0 0-2.953-2.078C14.5 4 13.28 3.75 12 3.75z" />
  </svg>
);

const skillsToDisplay = [
  { name: "Python", Icon: PythonIcon, websiteUrl: "https://www.python.org/" },
  { name: "C", Icon: CIcon, websiteUrl: "https://en.wikipedia.org/wiki/C_(programming_language)" },
  { name: "Java", Icon: JavaIcon, websiteUrl: "https://www.java.com/" },
  { name: "R", Icon: Database, websiteUrl: "https://www.r-project.org/" },
  { name: "AI & ML", Icon: Atom, websiteUrl: "https://en.wikipedia.org/wiki/Artificial_intelligence" },
  { name: "Data Structures", Icon: Braces, websiteUrl: "https://en.wikipedia.org/wiki/Data_structure" },
  { name: "DBMS", Icon: Database, websiteUrl: "https://en.wikipedia.org/wiki/Database" },
  { name: "Django", Icon: Server, websiteUrl: "https://www.djangoproject.com/" },
];

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-stretch">
        {skillsToDisplay.map((skill) => (
          <Link
            key={skill.name}
            href={skill.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-6 rounded-lg border bg-card shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/50 aspect-square group"
            aria-label={`Learn more about ${skill.name}`}
          >
            {/* Apply common styling classes to all icons here */}
            <skill.Icon className="h-12 w-12 text-primary mb-3 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            <span className="text-md font-semibold text-center text-foreground">{skill.name}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
