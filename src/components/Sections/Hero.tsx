import React from 'react';
import { motion } from 'framer-motion';
import ChatInterface from '../Chat/ChatInterface';
import { Github, Linkedin, Mail } from 'lucide-react';
import resumeData from '../../data/resume.json';

const Hero: React.FC = () => {
    return (
        <section className="min-h-screen pt-20 flex flex-col items-center justify-center p-6 lg:p-12 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-white dark:bg-gray-950">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 text-center lg:text-left"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                        Available for hire
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Hi, I'm <br />
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                            {resumeData.basics.name}
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        {resumeData.basics.label} based in {resumeData.basics.location.city}.
                        {resumeData.basics.summary}
                    </p>

                    <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
                        {resumeData.basics.profiles.map((profile, idx) => (
                            <a
                                key={idx}
                                href={profile.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700"
                            >
                                {profile.network === 'GitHub' && <Github size={20} />}
                                {profile.network === 'LinkedIn' && <Linkedin size={20} />}
                            </a>
                        ))}
                        <a
                            href={`mailto:${resumeData.basics.email}`}
                            className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-gray-900/20 dark:shadow-white/20"
                        >
                            <Mail size={18} />
                            Contact Me
                        </a>
                    </div>
                </motion.div>

                {/* Right: Chat Interface */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center lg:justify-end"
                >
                    <ChatInterface />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
