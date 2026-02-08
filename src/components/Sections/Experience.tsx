import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import resumeData from '../../data/resume.json';

const Experience: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Work Experience</h2>
                    <p className="text-gray-600 dark:text-gray-400">My professional journey and career highlights.</p>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 h-full w-0.5 bg-gray-200 dark:bg-gray-800 -translate-x-1/2 md:translate-x-0 ml-6 md:ml-0" />

                    <div className="space-y-12">
                        {resumeData.work.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`flex flex-col md:flex-row gap-8 relative items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 z-10 border-4 border-white dark:border-gray-900 shadow-lg" />

                                {/* Content Card */}
                                <div className="w-full md:w-[calc(50%-2rem)] pl-16 md:pl-0">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="font-bold text-xl text-gray-900 dark:text-white flex items-center gap-2">
                                                    <Briefcase size={18} className="text-blue-600" />
                                                    {job.position}
                                                </h3>
                                                <p className="text-blue-600 font-medium">{job.company}</p>
                                            </div>
                                            <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                                                <Calendar size={14} />
                                                {new Date(job.startDate).getFullYear()} - {job.endDate === 'Present' ? 'Present' : new Date(job.endDate).getFullYear()}
                                            </span>
                                        </div>

                                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                                            {job.summary}
                                        </p>

                                        <ul className="space-y-2">
                                            {job.highlights.map((highlight, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                                                    {highlight}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Spacer for the other side */}
                                <div className="hidden md:block w-[calc(50%-2rem)]" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
