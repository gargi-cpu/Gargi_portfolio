import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Calendar, TrendingUp, Zap, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Crowdfunding Platform",
      period: "Feb-Mar 2025",
      organization: "EYGDS & AICTE",
      type: "Full Stack Web Development (MERN)",
      description: "Built a comprehensive crowdfunding platform using the MERN stack, focusing on scalability and user experience optimization.",
      achievements: [
        "Improved user experience by 30% via responsive user interfaces",
        "Reduced web app load time by 20% through code optimization",
        "Implemented secure authentication and payment integration"
      ],
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Stripe API"],
      icon: TrendingUp,
      color: "blue",
      highlights: ["30% UX Improvement", "20% Faster Load Time"]
    },
    {
      title: "AI Speech Synthesis System",
      period: "Jan-Feb 2025",
      organization: "Microsoft & SAP - AI: Transformative Learning",
      type: "AI/ML Project",
      description: "Developed an offline Java-based human-like text-to-speech application using MaryTTS with advanced voice customization features.",
      achievements: [
        "Achieved 30% better pronunciation accuracy through voice customization",
        "Enhanced real-time speech performance by 25% with multi-threading",
        "Reduced deployment time by 40% through optimized architecture",
        "Delivered 95% intelligibility and improved user interaction"
      ],
      technologies: ["Java", "MaryTTS", "Multi-threading", "Audio Processing", "NLP"],
      icon: Zap,
      color: "purple",
      highlights: ["30% Better Accuracy", "25% Performance Boost", "95% Intelligibility"]
    },
    {
      title: "Prompt Engineering Research",
      period: "2025",
      organization: "AI Conclave 2K25",
      type: "Research & Presentation",
      description: "Presented research on 'Prompt Engineering in NLP: Unlocking the Power of Large Language Models (LLMs)' at AI Conclave 2K25.",
      achievements: [
        "Showcased methods to craft precise prompts for accurate, context-aware LLM outputs",
        "Highlighted efficiency gains by reducing retraining needs",
        "Demonstrated applications in chatbots, content creation, and domain-specific NLP"
      ],
      technologies: ["NLP", "LLMs", "Prompt Engineering", "GPT", "Context Analysis"],
      icon: Users,
      color: "green",
      highlights: ["Research Presentation", "LLM Optimization"]
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: "from-blue-500 to-blue-600 text-blue-600 bg-blue-50 border-blue-200",
      purple: "from-purple-500 to-purple-600 text-purple-600 bg-purple-50 border-purple-200",
      green: "from-green-500 to-green-600 text-green-600 bg-green-50 border-green-200",
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Featured <span className="text-blue-600">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Showcasing my latest work in full-stack development, AI technologies, and research initiatives
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className={`group hover:shadow-2xl transition-all duration-500 border-2 hover:border-blue-200 ${
                  isVisible ? 'animate-fadeInUp' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-8">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Project Icon & Basic Info */}
                    <div className="lg:col-span-1">
                      <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${getColorClasses(project.color).split(' ')[0]} ${getColorClasses(project.color).split(' ')[1]} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <project.icon size={32} />
                      </div>
                      
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </CardTitle>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-slate-600">
                            <Calendar size={16} />
                            <span className="text-sm font-medium">{project.period}</span>
                          </div>
                          <Badge variant="outline" className="w-fit">
                            {project.type}
                          </Badge>
                        </div>
                      </CardHeader>

                      <p className="text-sm text-blue-600 font-medium mb-4">{project.organization}</p>
                      
                      {/* Highlights */}
                      <div className="space-y-2">
                        {project.highlights.map((highlight, idx) => (
                          <Badge key={idx} variant="secondary" className="mr-2 mb-2">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Project Description & Achievements */}
                    <div className="lg:col-span-2 space-y-6">
                      <p className="text-slate-600 text-lg leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Achievements */}
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-4 text-lg">Key Achievements:</h4>
                        <ul className="space-y-3">
                          {project.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-slate-600">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-4 text-lg">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, idx) => (
                            <Badge key={idx} variant="outline" className="hover:bg-blue-50 transition-colors">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-4 pt-4">
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 hover:scale-105">
                          <ExternalLink size={16} className="mr-2" />
                          View Project
                        </Button>
                        <Button variant="outline" className="border-slate-300 hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
                          <Github size={16} className="mr-2" />
                          <a href="https://github.com/gargi-cpu" target="_blank" rel="noopener noreferrer">
                            Source Code
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <p className="text-lg text-slate-600 mb-6">
              Interested in collaborating or learning more about my work?
            </p>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 text-lg font-medium rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Let's Connect
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;