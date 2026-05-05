"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingCart, Flag } from "lucide-react";

const PROJECTS = [
  {
    title: "Customer Shopping Behaviour Analysis",
    category: "Python · SQL · Power BI",
    description: "End-to-end data cleaning of retail transactions using Python. Built interactive Power BI dashboards to visualise shopping trends and uncovered key behavioural patterns for customer retention.",
    icon: <ShoppingCart className="w-8 h-8 mb-4 text-white/80" />,
  },
  {
    title: "Formula One Race Winning Prediction",
    category: "Python · Scikit-learn · Machine Learning",
    description: "Engineered meaningful features from historical F1 race data and applied Logistic Regression and Random Forest classifiers. Identified top predictive factors in race outcomes.",
    icon: <Flag className="w-8 h-8 mb-4 text-white/80" />,
  },
];

export default function Projects() {
  return (
    <section className="relative bg-black py-32 px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Academic Projects</h2>
          <p className="text-gray-400 text-xl mb-16 max-w-2xl">
            A collection of data science and analytics projects showcasing data cleaning, machine learning, and visualisation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-3xl p-8 cursor-pointer overflow-hidden glass transition-all hover:bg-white/[0.08]"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
              
              <div className="relative z-10 flex flex-col h-full">
                {project.icon}
                
                <p className="text-sm font-medium text-gray-400 tracking-wider uppercase mb-2">
                  {project.category}
                </p>
                <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-glow transition-all">
                  {project.title}
                </h3>
                <p className="text-gray-300 flex-grow">
                  {project.description}
                </p>
                
                <div className="mt-8 flex items-center text-white/60 group-hover:text-white transition-colors">
                  <span className="text-sm font-medium">View Analysis</span>
                  <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
