import { Section } from "./section";

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="space-y-6 text-muted-foreground">
          <p className="text-lg leading-relaxed">
            Hello! I'm Anushree, a motivated and aspiring software developer currently pursuing my Bachelor of Information Science at Maharaja Institute of Technology Mysore, expecting to graduate in 2025 with a CGPA of 9.42/10. I'm passionate about building innovative solutions and tackling complex problems through technology.
          </p>
          <p className="text-lg leading-relaxed">
            Beyond academics and coding, I enjoy video editing, classical dance (Bharatanatyam), and yoga. I believe these creative pursuits foster innovation and a well-rounded perspective, which I bring to my work. I'm excited about the opportunity to contribute to meaningful projects and continuously enhance my technical expertise in dynamic environments.
          </p>
        </div>
    </Section>
  );
}
