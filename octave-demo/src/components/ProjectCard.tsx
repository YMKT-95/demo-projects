import React from 'react';
import { Project } from '../App';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  delay: number;
  animate: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, delay, animate }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'define':
        return 'bg-yellow-100 text-red-700';
      case 'design':
        return 'bg-blue-500 text-white';
      case 'deliver':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'fas fa-check-circle';
      case 'medium':
        return 'fas fa-exclamation-triangle';
      case 'high':
        return 'fas fa-exclamation-circle';
      default:
        return 'fas fa-question-circle';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`glass rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 cursor-pointer ${
        animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getStatusColor(project.status)}`}>
          {project.status}
        </span>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center text-gray-600">
          <i className="fas fa-user w-5"></i>
          <span className="ml-2">{project.owner}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <i className="fas fa-calendar w-5"></i>
          <span className="ml-2">Next: {project.nextMilestone}</span>
        </div>
      </div>

      <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${getRiskColor(project.risk)}`}>
        <i className={getRiskIcon(project.risk)}></i>
        <span className="font-medium text-sm capitalize">{project.risk} Risk</span>
      </div>
    </div>
  );
};

export default ProjectCard;
