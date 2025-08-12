import React, { useEffect, useRef, useState } from 'react';
import { Code, Database, Globe, Brain, Users, Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Skills = () => {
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

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      color: "blue",
      skills: ["Java", "Python", "JavaScript", "C++"],
    },
    {
      title: "Frontend Development",
      icon: Globe,
      color: "green",
      skills: ["React.js", "HTML5", "CSS3", "Responsive Design"],
    },
    {
      title: "Backend Development",
      icon: Database,
      color: "purple",
      skills: ["Express.js", "Node.js", "RESTful APIs", "Authentication & Authorization"],
    },
    {
      title: "AI & Machine Learning",
      icon: Brain,
      color: "pink",
      skills: ["NLP", "Text-to-Speech", "MaryTTS", "Prompt Engineering"],
    },
    {
      title: "Database & Tools",
      icon: Zap,
      color: "orange",
      skills: ["MongoDB", "Git", "Server Optimization", "Code Optimization"],
    },
    {
      title: "Soft Skills",
      icon: Users,
      color: "indigo",
      skills: ["Collaboration", "Leadership", "Problem Solving", "Team Work"],
    },
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100",
      green: "bg-green-50 text-green-600 border-green-200 hover:bg-green-100",
      purple: "bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100",
      pink: "bg-pink-50 text-pink-600 border-pink-200 hover:bg-pink-100",
      orange: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100",
      indigo: "bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100",
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Technical <span className="text-blue-600">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise and competencies in various domains
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 hover:scale-105 border-2 ${
                  isVisible ? 'animate-fadeInUp' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className={`inline-flex p-4 rounded-full ${getColorClasses(category.color)} border-2 group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mt-4 group-hover:text-blue-600 transition-colors">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <div 
                        key={skillIndex}
                        className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:translate-x-2"
                      >
                        <span className="font-medium text-slate-700">{skill}</span>
                        <div className="flex space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <div 
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i < 4 ? 'bg-blue-500' : 'bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills Banner */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Always Learning & Growing</h3>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Passionate about staying updated with the latest technologies and continuously expanding my skill set 
              through hands-on projects and industry collaborations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;