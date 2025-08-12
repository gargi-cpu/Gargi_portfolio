import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Calendar, MapPin, Trophy } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const About = () => {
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

  const educationData = [
    {
      degree: "B.Tech Computer Science Engineering",
      institution: "Anand Engineering College (AKTU)",
      period: "2022 - 2026",
      grade: "CGPA: 8.42 (Term 5)",
      icon: GraduationCap,
    },
    {
      degree: "Higher Secondary School",
      institution: "CBSE Board",
      period: "2022",
      grade: "Grade: 72.6%",
      icon: Calendar,
    },
    {
      degree: "Secondary School",
      institution: "I.C.S.E Board",
      period: "2020",
      grade: "Grade: 82.6%",
      icon: Trophy,
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              About <span className="text-blue-600">Me</span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Content */}
            <div className="space-y-6">
              <div className="prose prose-lg text-slate-600">
                <p className="text-xl leading-relaxed mb-6">
                  As a Computer Science and Engineering undergraduate, I am on a learning journey in 
                  <span className="font-semibold text-blue-600"> full-stack web development</span> and 
                  <span className="font-semibold text-purple-600"> AI technologies</span>.
                </p>
                
                <p className="text-lg leading-relaxed mb-6">
                  My goal is to grow by working on innovative projects, contributing to MERN stack development, 
                  cloud computing, and AI-based solutions. I'm eager to collaborate with teams where I can apply 
                  my skills, gain practical experience, and continue expanding my knowledge to deliver impactful 
                  digital solutions.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                  <div className="text-3xl font-bold text-blue-600 mb-2">8.42</div>
                  <div className="text-slate-600 font-medium">Current CGPA</div>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
                  <div className="text-3xl font-bold text-purple-600 mb-2">230+</div>
                  <div className="text-slate-600 font-medium">LeetCode Solved</div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-3 text-slate-600 pt-4">
                <MapPin size={20} className="text-blue-600" />
                <span className="text-lg">Agra, Uttar Pradesh, India</span>
              </div>
            </div>

            {/* Education Cards */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Education Journey</h3>
              {educationData.map((edu, index) => (
                <Card 
                  key={index} 
                  className={`hover:shadow-lg transition-all duration-300 hover:scale-105 ${
                    isVisible ? 'animate-slideInRight' : ''
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                        <edu.icon size={24} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-slate-800 mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-blue-600 font-medium mb-2">{edu.institution}</p>
                        <div className="flex flex-col sm:flex-row sm:justify-between text-slate-600 text-sm">
                          <span>{edu.period}</span>
                          <span className="font-medium">{edu.grade}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;