import { Section } from "./section";
import { ListChecks, Code, Users, Activity } from "lucide-react"; // Using appropriate icons

const activitiesData = [
  {
    icon: Code,
    title: "Classical Dancer",
    description: "Successfully completed the Pre-Vidwath Examination, showcasing my understanding and skills in Bharatanatyam.",
  },
  {
    icon: Users,
    title: "IEEE Member",
    description: "Actively participating in IEEE events and workshops, enhancing the various skills and knowledge",
  },
  {
    icon: Activity,
    title: "Leetcode",
    description: "Solving the problems in Leetcode to enhance problem-solving skills and prepare for technical interviews.",
  },
   {
    icon: ListChecks, // Added icon for Hobbies
    title: "Hobbies",
    description: "Yoga and Meditation, Dancing, Video Editing",
  },
];

export function Extracurricular() {
  return (
    <Section id="extracurricular" title="Extra-Curricular & Hobbies">
      <div className="grid gap-8 md:grid-cols-2">
        {activitiesData.map((activity, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 rounded-lg border bg-card transition-shadow duration-300 hover:shadow-md hover:border-primary/30">
            <activity.icon className="h-8 w-8 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{activity.title}</h3>
              <p className="text-muted-foreground">{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
