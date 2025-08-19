
import { Section } from "../components/section";
import { Card } from "../../components/ui/card";
import { Award } from "lucide-react";
import Link from "next/link";

const certificationsData = [
  {
    name: "Innovata 5.0 - Project Expo 2025 (3rd Place)",
    issuer: "MITM",
    certificateLink: "Kannada.jpeg",
  },
  {
    name: "Cloud Computing",
    issuer: "NPTEL",
    certificateLink: "/NPTEL.jpeg",
  },
  {
    name: "AI Devops Engineer Certification",
    issuer: "NCVET, IT-ITeS Sector Skill Council",
    certificateLink: "/Devops.jpeg",
  },
  {
    name: "Introduction to Data Science",
    issuer: "Simplilearn | Skill Up",
    certificateLink: "/Simplilearn.jpeg",
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Coursera",
    certificateLink: "/AWS.jpeg",
  },
  {
    name: "Introduction to Microsoft Excel",
    issuer: "Coursera",
    certificateLink: "Excel.jpeg",
  },
  {
    name: "Placement Preparation",
    issuer: "Internshala Trainings",
    certificateLink: "/Internshala.jpeg",
  },
  {
    name: "Python Project for Beginners",
    issuer: "Great Learning",
    certificateLink: "Great.jpeg",
  },
];

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications and Awards">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificationsData.map((cert, index) => (
          <Link key={index} href={cert.certificateLink} target="_blank" rel="noopener noreferrer" className="block group">
            <Card className="flex flex-col h-full transition-shadow duration-300 hover:shadow-lg hover:border-primary/50 overflow-hidden">
              {/* Image section removed from here */}
              <div className="flex items-start p-4 flex-grow"> {/* Content below image */}
                <Award className="h-8 w-8 text-primary mr-4 flex-shrink-0 mt-1" aria-hidden="true"/>
                <div>
                  <h3 className="text-md font-semibold text-foreground">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
