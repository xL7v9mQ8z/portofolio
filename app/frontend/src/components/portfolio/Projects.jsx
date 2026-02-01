import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Card } from '../ui/card';
import { projectsData } from '../../data/mock';
import projectElearning from '../../assets/project-elearning.png';
import projectLog from '../../assets/project-log.png';

const projectImages = {
  1: projectElearning,
  2: projectLog,
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50 pop-up-scroll">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-medium tracking-wide">PROYEK</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
            Pameran Hasil Karya
          </h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              className="bg-white overflow-hidden group border-0 shadow-lg hover:shadow-2xl transition-all duration-300 card-hover fade-in-scroll"
            >
              <div className="h-48 bg-gray-100 relative overflow-hidden">
                <img
                  src={projectImages[project.id]}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-teal-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <a href={project.link} className="p-2 text-gray-400 hover:text-teal-600 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
