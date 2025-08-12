import React, { useEffect, useRef, useState } from 'react';
import { Trophy, Medal, Award, Star, Target, BookOpen } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const Achievements = () => {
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

  const achievements = [
    {
      category: "Academic",
      icon: BookOpen,
      color: "blue",
      items: [
        {
          title: "Course on GST (Level 1)",
          type: "Certification",
          description: "Completed comprehensive course on Goods and Services Tax"
        },
        {
          title: "LeetCode Problem Solver",
          type: "Programming",
          description: "Successfully solved 230+ coding problems demonstrating strong algorithmic skills"
        }
      ]
    },
    {
      category: "Sports & Athletics",
      icon: Medal,
      color: "green",
      items: [
        {
          title: "Sharda Taj Marathon - 2nd Position",
          type: "Athletics",
          description: "8kms Category-C - Demonstrated endurance and competitive spirit"
        },
        {
          title: "Badminton Champion",
          type: "Sports",
          description: "1st Position in Inter-House Competition at School Level"
        },
        {
          title: "Shot Put Achievement",
          type: "Sports",
          description: "2nd Position in Inter-House Competition at School Level"
        }
      ]
    },
    {
      category: "Cultural & Leadership",
      icon: Star,
      color: "purple",
      items: [
        {
          title: "College Group Dance Competition",
          type: "Performance",
          description: "Participated in cultural performances representing diversity initiatives"
        },
        {
          title: "Cultural Diversity Event",
          type: "Leadership",
          description: "Represented diversity initiatives at CULTURA, Anand Engineering College"
        }
      ]
    },
    {
      category: "Personal Interests",
      icon: Target,
      color: "orange",
      items: [
        {
          title: "Story Telling",
          type: "Creative",
          description: "Passionate about narrative arts and creative expression"
        },
        {
          title: "Tech Blog Reading",
          type: "Learning",
          description: "Staying updated with latest technology trends and innovations"
        }
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100",
      green: "bg-green-50 text-green-600 border-green-200 hover:bg-green-100",
      purple: "bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100",
      orange: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100",
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="achievements" ref={sectionRef} className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Achievements & <span className="text-blue-600">Recognition</span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A diverse portfolio of accomplishments spanning academics, sports, cultural activities, and personal growth
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((category, categoryIndex) => (
              <Card 
                key={categoryIndex}
                className={`group hover:shadow-xl transition-all duration-500 hover:scale-105 border-2 ${
                  isVisible ? 'animate-fadeInUp' : ''
                }`}
                style={{ animationDelay: `${categoryIndex * 200}ms` }}
              >
                <CardContent className="p-8">
                  {/* Category Header */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-3 rounded-full ${getColorClasses(category.color)} border-2 group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {category.category}
                    </h3>
                  </div>

                  {/* Achievement Items */}
                  <div className="space-y-6">
                    {category.items.map((item, itemIndex) => (
                      <div 
                        key={itemIndex}
                        className="p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:translate-x-2 border-l-4 border-blue-500"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-slate-800 text-lg leading-tight">
                            {item.title}
                          </h4>
                          <Badge variant="outline" className="ml-2 flex-shrink-0">
                            {item.type}
                          </Badge>
                        </div>
                        <p className="text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Banner */}
          <div className="mt-16 grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Trophy className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-slate-800 mb-2">5+</div>
              <div className="text-slate-600 font-medium">Sports Awards</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Award className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-slate-800 mb-2">230+</div>
              <div className="text-slate-600 font-medium">Problems Solved</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Star className="w-10 h-10 text-purple-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-slate-800 mb-2">3+</div>
              <div className="text-slate-600 font-medium">Cultural Events</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Target className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-slate-800 mb-2">2+</div>
              <div className="text-slate-600 font-medium">Marathon Medals</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;