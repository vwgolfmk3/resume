import React from 'react';
import { motion } from 'framer-motion';
import resumeData from '../../data/resume.json';

const Skills: React.FC = () => {
    return (
        <section className="py-20 bg-white dark:bg-gray-950 transition-colors">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Technical Skills</h2>
                    <p className="text-gray-600 dark:text-gray-400">Technologies and tools I work with.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resumeData.skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800"
                        >
                            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                {skillGroup.name}
                            </h3>

                            <div className="flex flex-wrap gap-2">
                                {skillGroup.keywords.map((skill, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 shadow-sm hover:border-blue-500 hover:text-blue-500 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
