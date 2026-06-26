import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Card } from '../ui/card';
import { projectsData } from '../../data/mock';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-transparent pop-up-scroll">
      <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16">
        <div className="text-left mb-16">
          <span className="text-teal-600 font-medium tracking-wide">PROYEK</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
            Pameran Hasil Karya
          </h2>
          <div className="w-20 h-1 bg-teal-500 mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              className="bg-white hover:bg-teal-50 overflow-hidden group border-0 shadow-lg hover:shadow-2xl transition-all duration-300 card-hover fade-in-scroll flex flex-col aspect-[4/3]"
            >
              <div className="p-8 flex flex-col flex-grow">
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

                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-100 text-xs font-semibold rounded-full uppercase"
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
