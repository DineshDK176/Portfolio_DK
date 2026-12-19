import { Card } from "@/components/ui/card";
import premiereIcon from "@/assets/skills/premiere.svg";
import blenderIcon from "@/assets/skills/blender.svg";
import animationIcon from "@/assets/skills/animation.svg";
import asepriteIcon from "@/assets/skills/aseprite.svg";

const services = [
  {
    icon: premiereIcon,
    alt: "Adobe Premiere Pro logo",
    title: "Video Editing",
    description: "Professional video editing for YouTube and promotional content using Adobe Premiere Pro. Creating engaging visual stories with smooth transitions and effects.",
  },
  {
    icon: blenderIcon,
    alt: "Blender logo",
    title: "3D Design",
    description: "Custom 3D modeling, product visualization, and animations using Blender. Bringing concepts to life with stunning detail.",
  },
  {
    icon: animationIcon,
    alt: "Animation keyframe icon",
    title: "Animating",
    description: "Creating smooth and expressive animations for games, videos, and presentations.",
  },
  {
    icon: asepriteIcon,
    alt: "Aseprite logo",
    title: "Pixel Art",
    description: "Designing retro-style pixel art assets in Aseprite for games and digital media.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          My <span className="text-gradient">Services</span>
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="glass-card p-8 hover:border-primary/50 transition-all duration-300 hover:scale-105 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-3 mb-6 group-hover:border-primary/40 transition-all">
                <img
                  src={service.icon}
                  alt={service.alt}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
