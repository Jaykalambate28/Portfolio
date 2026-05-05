"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Code, Database, BrainCircuit, LineChart, Trophy, FileText } from "lucide-react";

export default function About() {
  return (
    <section className="relative bg-black min-h-screen py-32 px-6 md:px-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">

        {/* Left Column: Summary & Skills */}
        <div className="lg:col-span-2 space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 flex items-center">
              <FileText className="w-8 h-8 mr-4 text-gray-400" />
              Professional Summary
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Motivated B.Sc. Information Technology graduate with practical experience in data analysis, machine learning, and business intelligence. Proficient in Python, SQL, and Power BI, with a strong ability to clean, explore, and visualise data to uncover actionable insights. Currently pursuing an M.Sc. in IT while actively seeking an entry-level Data Science or Data Analyst role to contribute to data-driven decision-making.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center">
              <BrainCircuit className="w-8 h-8 mr-4 text-gray-400" />
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-2xl">
                <div className="flex items-center mb-4 text-white">
                  <Code className="w-5 h-5 mr-3" />
                  <h3 className="text-xl font-semibold">Programming</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">Python — Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn</p>
              </div>
              <div className="glass p-6 rounded-2xl">
                <div className="flex items-center mb-4 text-white">
                  <Database className="w-5 h-5 mr-3" />
                  <h3 className="text-xl font-semibold">Databases & SQL</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">MySQL — business queries, aggregations, joins, subqueries</p>
              </div>
              <div className="glass p-6 rounded-2xl">
                <div className="flex items-center mb-4 text-white">
                  <LineChart className="w-5 h-5 mr-3" />
                  <h3 className="text-xl font-semibold">Visualisation</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">Power BI (dashboards, DAX), Microsoft Excel (pivots, charts, VLOOKUP)</p>
              </div>
              <div className="glass p-6 rounded-2xl">
                <div className="flex items-center mb-4 text-white">
                  <BrainCircuit className="w-5 h-5 mr-3" />
                  <h3 className="text-xl font-semibold">Machine Learning</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">Supervised Learning · Regression · Classification · Predictive Modelling</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Education & Certs */}
        <div className="space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 flex items-center">
              <GraduationCap className="w-8 h-8 mr-4 text-gray-400" />
              Education
            </h2>
            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="text-lg font-semibold text-white mb-1">M.Sc. in Information Technology</h3>
                <p className="text-gray-400 text-sm mb-2">Dhirajlal Talakchand Sankalchand Shah College</p>
                <p className="text-gray-500 text-xs uppercase tracking-wider font-medium">Expected May 2027</p>
              </div>
              <div className="glass p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="text-lg font-semibold text-white mb-1">B.Sc. in Information Technology</h3>
                <p className="text-gray-400 text-sm mb-2">Dhirajlal Talakchand Sankalchand Shah College</p>
                <p className="text-gray-500 text-xs uppercase tracking-wider font-medium">April 2025</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 flex items-center">
              <Award className="w-8 h-8 mr-4 text-gray-400" />
              Certifications
            </h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✔</span>
                <span>Data Analytics Job Simulation — Deloitte (Forage)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✔</span>
                <span>Python Programming Certificate — Great Learning</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 flex items-center">
              <Trophy className="w-8 h-8 mr-4 text-gray-400" />
              Achievements
            </h2>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li><strong className="text-white block mb-1">🏆 Best Volunteer Award</strong> Recognised for outstanding dedication at college events.</li>
              <li><strong className="text-white block mb-1">🎮 E-Sports Event Host</strong> Organised and managed a college-level e-sports tournament.</li>
              <li><strong className="text-white block mb-1">📚 DLLE Member</strong> Active participant in community outreach initiatives.</li>
              <li><strong className="text-white block mb-1">🎓 Student Council</strong> Played an active role in college governance and campus welfare.</li>
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
