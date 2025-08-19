import { Section } from "./section";
import { Badge } from "../../components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

const projectsData = [
  {
    title: "Blood Bank Donor and Management System",
    description: "A comprehensive browser-based system designed to store, process, retrieve, and analyze blood bank and donor information. Implemented CRUD operations and utilized triggers, assertions, and procedures for efficient data management.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "CRUD", "SQL Triggers"],
    githubLink: "https://github.com/AnushreeM2701/Blood-Bank-Donor-and-Management-System",
    liveLink: null,
    imageSrc: "/bloodbank.png",
    imageAlt: "Blood Bank Management System Screenshot",
    dataAiHint: "medical database",
  },
  {
    title: "Yoga Pose Classifier",
    description: "Developed a machine learning system for classifying yoga poses using CNN and computer vision techniques. The dataset includes 5 well-known yoga poses with 99.7% accuracy achieved using MobileNetV2 and 3D CNN models.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN", "Computer Vision", "MobileNetV2"],
    githubLink: "https://github.com/AnushreeM2701/Yoga_pose_classifier",
    liveLink: null,
    imageSrc: "/Yoga Pose.png",
    imageAlt: "Yoga Pose Classification System",
    dataAiHint: "machine learning",
  },
  {
    title: "Books E-commerce Platform",
    description: "Developed a fully functional e-commerce platform for a bookstore, enabling users to browse, search, and purchase books online. Implemented secure login, registration, and payment gateway integration using Django.",
    technologies: ["Django", "Python", "HTML", "CSS", "JavaScript", "PostgreSQL"],
    githubLink: "https://github.com/AnushreeM2701/books-ecommerce",
    liveLink: null,
    imageSrc: "/Book.png",
    imageAlt: "E-commerce Bookstore Website",
    dataAiHint: "e-commerce platform",
  },
  {
    title: "Kannada Sign Language Recognition",
    description: "Designed a machine learning-based system for real-time recognition of Kannada Sign Language. Built custom dataset using MediaPipe for feature extraction and achieved 99.7% letter and 85% word accuracy.",
    technologies: ["Python", "TensorFlow", "MediaPipe", "CNN", "3D CNN", "Computer Vision"],
    githubLink: "https://github.com/AnushreeM2701/kannada-sign-language-recognition",
    liveLink: null,
    imageSrc: "/kannada.png",
    imageAlt: "Kannada Sign Language Recognition",
    dataAiHint: "sign language recognition",
  },
  {
    title: "Software Testing - Allbirds Website",
    description: "Developed and executed automated test scripts using Selenium to validate functionality, usability, and performance of the Allbirds e-commerce website. Created robust test scripts for critical user flows.",
    technologies: ["Selenium", "Python", "XPath", "CSS Selectors", "Test Automation"],
    githubLink: "https://github.com/anushreem/Allbirds-Testing",
    liveLink: null,
    imageSrc: "/Allbirds.png",
    imageAlt: "Allbirds Website Testing",
    dataAiHint: "software testing",
  },
];

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="group/list space-y-10 md:space-y-12">
        {projectsData.map((project, index) => (
          <div
            key={index}
            className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
          >
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-muted/25 dark:lg:group-hover:bg-accent/5 lg:group-hover:shadow-lg"></div>
            
            <div className="z-10 sm:col-span-2 mb-4 sm:mb-0">
              <Link
                href={project.githubLink || "#!"}
                target={project.githubLink ? "_blank" : "_self"}
                rel={project.githubLink ? "noopener noreferrer" : ""}
                aria-label={`View project ${project.title} on GitHub`}
                className="block rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300"
              >
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  width={400}
                  height={100}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={project.dataAiHint}
                />
              </Link>
            </div>
            
            <div className="z-10 sm:col-span-6">
              <h3 className="font-medium leading-snug text-foreground">
                <div>
                  <Link
                    href={project.githubLink || "#!"}
                    target={project.githubLink ? "_blank" : "_self"}
                    rel={project.githubLink ? "noopener noreferrer" : ""}
                    className="inline-flex items-baseline font-medium leading-tight text-foreground hover:text-primary focus-visible:text-primary group/link text-base"
                    aria-label={`${project.title}${project.githubLink ? ' (opens in new tab)' : ''}`}
                  >
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                    <span>
                      {project.title}
                      {project.githubLink && (
                        <ExternalLink className="inline-block h-3.5 w-3.5 ml-1 mb-0.5 shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 motion-reduce:transition-none text-primary/70 group-hover/link:text-primary" />
                      )}
                    </span>
                  </Link>
                </div>
              </h3>
              <p className="mt-2.5 text-sm leading-normal text-muted-foreground">
                {project.description}
              </p>
              {project.liveLink && (
                <Link
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                  Live Demo <ExternalLink className="ml-1 h-3.5 w-3.5" />
                </Link>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <ul className="mt-3 flex flex-wrap" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="mr-1.5 mt-2">
                      <Badge 
                        variant="secondary" 
                        className="flex items-center rounded-full bg-primary/10 hover:bg-primary/20 px-3 py-1 text-xs font-medium leading-5 text-primary"
                      >
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
