import { Section } from "./section";
import { Badge } from "../../components/ui/badge";
import Link from "next/link";
import { ExternalLink, Award } from "lucide-react";

const experienceData = [
    {
        title: "Trainee",
        company: "Rooman Technologies Pvt.Ltd",
        date: "Sept 2024 - Feb 2025",
        description: [
            "Underwent a 6-month industry-aligned training program in AI and DevOps, focusing on CI/CD pipelines, cloud deployment, automation tools, and AI model integration.",
            "Gained practical exposure to industry tools and workflows through lab exercises and simulated environments.",
            "Completed an On-the-Job Training (OJT) phase from 06 Feb 2025 to 22 Feb 2025, working alongside professionals to understand company processes and DevOps practices.",
            "Recognized for dedication and consistent performance throughout the training.",
        ],
        skills: ["CI/CD Pipelines", "Cloud Deployment", "Automation Tools", "AI Model Integration", "DevOps Practices", "Problem-Solving"],
        link: "https://github.com/AnushreeM2701/DevOps",
        certificate: "/Rooman Technologies.pdf",
    },
    {
        title: "Intern",
        company: "RunShaw Technologies Pvt.Ltd",
        date: "Oct 2023 - Nov 2023",
        description: [
            "Developed a cross-platform mobile app using Flutter with real-time data fetching and user authentication.",
            "Gained hands-on experience with Flutter's widgets, state management, and other core functionalities.",
            "Completed the internship program with certification and deployed multiple projects.",
        ],
        skills: ["Flutter", "Dart", "Git", "VS Code", "Mobile App Development", "Real-time Data", "User Authentication"],
        link: "https://github.com/AnushreeM2701/Runshaw",
        certificate: "/Runshaw.jpeg",
    },
    {
        title: "Intern",
        company: "InternPe",
        date: "Aug 2024 - Sep 2024",
        description: [
            "Developed various Python-based applications including a Pac-Man game, Snake game, and Connect 4 game.",
            "Gained valuable hands-on experience with Python, Pygame, and tkinter, focusing on game mechanics, GUI design, and problem-solving.",
            "Successfully completed the internship program with hands-on project development and certification.",
        ],
        skills: ["Python", "Pygame", "Tkinter", "Game Development", "GUI Design", "OOP Concepts"],
        link: "https://github.com/AnushreeM2701/InternPe-",
        certificate: "/InternPe.jpeg",
    },
];

export function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="group/list space-y-10 md:space-y-12">
                {experienceData.map((exp, index) => (
                    <div
                        key={index}
                        className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
                    >
                        <div className="absolute -inset-x-4 -inset-y-4 z-10 hidden rounded-xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-muted/25 dark:lg:group-hover:bg-accent/5 lg:group-hover:shadow-lg"></div>

                        <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:col-span-2 pt-1">
                            {exp.date}
                        </header>

                        <div className="z-10 sm:col-span-6">
                            <h3 className="font-medium leading-snug text-foreground">
                                <span>
                                    {exp.title} ·{' '}
                                    <span className="inline-block font-semibold">
                                        {exp.company}
                                    </span>
                                </span>
                            </h3>
                            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-normal text-muted-foreground">
                                {exp.description.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                            {exp.skills && exp.skills.length > 0 && (
                                <ul className="mt-3 flex flex-wrap" aria-label="Technologies used">
                                    {exp.skills.map((skill) => (
                                        <li key={skill} className="mr-1.5 mt-2">
                                            <Badge
                                                variant="secondary"
                                                className="flex items-center rounded-full bg-primary/10 hover:bg-primary/20 px-3 py-1 text-xs font-medium leading-5 text-primary "
                                            >
                                                {skill}
                                            </Badge>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <div className="mt-4 flex flex-wrap gap-3">
                                {exp.link && (
                                    <Link
                                        href={exp.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                                    >
                                        <ExternalLink className="mr-1 h-4 w-4" />
                                        View Project
                                    </Link>
                                )}
                                {exp.certificate && (
                                    <Link
                                        href={exp.certificate}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                                    >
                                        <Award className="mr-1 h-4 w-4" />
                                        View Certificate
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
