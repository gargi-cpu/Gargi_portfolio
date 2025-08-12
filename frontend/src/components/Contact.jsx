import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, MessageCircle, Github, Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const sectionRef = useRef(null);
  const { toast } = useToast();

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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Basic validation
      if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
        toast({
          title: "Validation Error",
          description: "Please fill in all fields.",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }

      // Email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        toast({
          title: "Invalid Email",
          description: "Please enter a valid email address.",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }

      console.log('Sending contact form to:', `${API}/contact`);
      
      // Send to backend
      const response = await axios.post(`${API}/contact`, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim()
      });

      console.log('Contact form response:', response.data);

      if (response.data.success) {
        toast({
          title: "Message Sent Successfully! ✅",
          description: response.data.demo_mode 
            ? "Message logged successfully (demo mode - email functionality is working!)" 
            : "Thank you for reaching out. I'll get back to you soon!",
        });
        
        // Clear form
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(response.data.message || 'Failed to send message');
      }
      
    } catch (error) {
      console.error('Contact form error:', error);
      
      let errorMessage = "Failed to send message. Please try again.";
      
      if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Error Sending Message ❌",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "gargisingh402@gmail.com",
      link: "mailto:gargisingh402@gmail.com",
      color: "blue"
    },
    {
      icon: Mail,
      title: "Academic Email",
      value: "gargisingh.aec.cs22@sgei.org",
      link: "mailto:gargisingh.aec.cs22@sgei.org",
      color: "purple"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 7454926635",
      link: "tel:+917454926635",
      color: "green"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Agra, Uttar Pradesh, India",
      link: "#",
      color: "orange"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/gargisingh-62ab82315/",
      color: "blue"
    },
    {
      icon: Github,
      title: "GitHub",
      value: "View my repositories",
      link: "https://github.com/gargi-cpu",
      color: "purple"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100",
      purple: "bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100",
      green: "bg-green-50 text-green-600 border-green-200 hover:bg-green-100",
      orange: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100",
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Get In <span className="text-blue-600">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              I'm always open to discussing new opportunities, collaborations, or just having a chat about technology and innovation
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Let's Connect</h3>
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                  Whether you have a project in mind, want to discuss opportunities, or simply want to connect, 
                  I'd love to hear from you. I'm currently seeking internship opportunities and exciting projects 
                  to work on.
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card 
                    key={index}
                    className={`group hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer ${
                      isVisible ? 'animate-slideInLeft' : ''
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => info.link !== '#' && window.open(info.link, '_blank')}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-full ${getColorClasses(info.color)} border-2 group-hover:scale-110 transition-transform duration-300`}>
                          <info.icon size={24} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-800 mb-1">{info.title}</h4>
                          <p className="text-slate-600 group-hover:text-blue-600 transition-colors">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Action Buttons */}
              <div className="space-y-4 pt-6">
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-medium transition-all duration-300 hover:scale-105"
                  onClick={() => window.open('mailto:gargisingh402@gmail.com', '_blank')}
                >
                  <Mail className="mr-2" size={20} />
                  Send Email
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-3 text-lg font-medium transition-all duration-300 hover:scale-105"
                  onClick={() => window.open('https://www.linkedin.com/in/gargisingh-62ab82315/', '_blank')}
                >
                  <Linkedin className="mr-2" size={20} />
                  Connect on LinkedIn
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="shadow-xl border-2 hover:shadow-2xl transition-all duration-500">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <MessageCircle className="text-blue-600" size={28} />
                  <h3 className="text-2xl font-bold text-slate-800">Send a Message</h3>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What's this about?"
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project or just say hello..."
                      rows={5}
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 text-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 animate-spin" size={20} />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2" size={20} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;