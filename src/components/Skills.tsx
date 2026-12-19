import blenderIcon from "@/assets/skills/blender.svg";
import godotIcon from "@/assets/skills/godot.svg";
import premiereIcon from "@/assets/skills/premiere.svg";
import photoshopIcon from "@/assets/skills/photoshop.svg";
import asepriteIcon from "@/assets/skills/aseprite.svg";
import animationIcon from "@/assets/skills/animation.svg";
import javaIcon from "@/assets/skills/java.svg";
import cppIcon from "@/assets/skills/cplusplus.svg";
import pythonIcon from "@/assets/skills/python.svg";

interface Skill {
  name: string;
  level: number;
  icons: { src: string; alt: string }[];
  description: string;
}

const skills: Skill[] = [
  {
    name: "Blender",
    level: 90,
    icons: [{ src: blenderIcon, alt: "Blender logo" }],
    description: "3D Modeling & Rendering",
  },
  {
    name: "Godot",
    level: 80,
    icons: [{ src: godotIcon, alt: "Godot Engine logo" }],
    description: "Game Development (GDScript)",
  },
  {
    name: "Java, C++ & Python",
    level: 85,
    icons: [
      { src: javaIcon, alt: "Java logo" },
      { src: cppIcon, alt: "C++ logo" },
      { src: pythonIcon, alt: "Python logo" },
    ],
    description: "Programming",
  },
  {
    name: "Video Editing",
    level: 75,
    icons: [{ src: premiereIcon, alt: "Adobe Premiere Pro logo" }],
    description: "Adobe Premiere Pro",
  },
  {
    name: "Photoshop",
    level: 70,
    icons: [{ src: photoshopIcon, alt: "Adobe Photoshop logo" }],
    description: "Photo Editing & Design",
  },
  {
    name: "Pixel Art",
    level: 50,
    icons: [{ src: asepriteIcon, alt: "Aseprite logo" }],
    description: "Aseprite",
  },
  {
    name: "Animation",
    level: 45,
    icons: [{ src: animationIcon, alt: "Animation keyframe icon" }],
    description: "Motion Graphics",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          My <span className="text-gradient">Skills</span>
        </h2>

        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="glass-card rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:scale-105 w-full sm:w-[calc(50%-1rem)]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                {skill.icons.length === 1 ? (
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center p-2 flex-shrink-0">
                    <img
                      src={skill.icons[0].src}
                      alt={skill.icons[0].alt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center gap-1.5 px-2 flex-shrink-0">
                    {skill.icons.map((icon) => (
                      <img
                        key={icon.alt}
                        src={icon.src}
                        alt={icon.alt}
                        className="w-7 h-7 object-contain"
                      />
                    ))}
                  </div>
                )}
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </div>
              </div>

              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
