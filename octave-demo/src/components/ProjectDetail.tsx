import React, { useState } from 'react';
import { Project } from '../App';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

interface Section {
  id: string;
  title: string;
  icon: string;
  isOpen: boolean;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  const [sections, setSections] = useState<Section[]>([
    { id: 'research', title: 'Research Evidence', icon: 'fas fa-search', isOpen: true },
    { id: 'prototype', title: 'Prototype Tests', icon: 'fas fa-mobile-alt', isOpen: true },
    { id: 'delivery', title: 'Delivery Roadmap', icon: 'fas fa-tasks', isOpen: true }
  ]);

  const toggleSection = (sectionId: string) => {
    setSections(sections.map(section => 
      section.id === sectionId 
        ? { ...section, isOpen: !section.isOpen }
        : section
    ));
  };

  const evidenceData = [
    {
      title: 'User Interview #12',
      content: '"I need to check my balance quickly during commute, but the current app takes too long to load"',
      tag: 'Pain Point'
    },
    {
      title: 'Persona: Busy Professional',
      content: 'Age 28-35, uses mobile banking 3-5x daily, values speed and security',
      tag: 'Persona'
    },
    {
      title: 'Task Flow Analysis',
      content: 'Current: 7 steps to transfer money → Proposed: 3 steps',
      tag: 'Optimization'
    }
  ];

  const testMetrics = [
    { value: '85%', label: 'Task Completion Rate' },
    { value: '2.3s', label: 'Average Task Time' },
    { value: '3', label: 'Critical Issues Found' }
  ];

  const painPoints = [
    'Biometric authentication fails 15% of the time',
    'Transfer confirmation screen is confusing',
    'Search functionality needs improvement'
  ];

  const sprints = [
    {
      title: 'Sprint 1 - Foundation',
      tasks: [
        { type: 'frontend', task: 'Login & Authentication' },
        { type: 'backend', task: 'User API Setup' },
        { type: 'data', task: 'User Schema Design' }
      ]
    },
    {
      title: 'Sprint 2 - Core Features',
      tasks: [
        { type: 'frontend', task: 'Balance & Transactions' },
        { type: 'backend', task: 'Transaction Processing' },
        { type: 'data', task: 'Transaction Analytics' }
      ]
    }
  ];

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'frontend':
        return 'bg-blue-50 text-blue-700 border-l-blue-500';
      case 'backend':
        return 'bg-purple-50 text-purple-700 border-l-purple-500';
      case 'data':
        return 'bg-green-50 text-green-700 border-l-green-500';
      default:
        return 'bg-gray-50 text-gray-700 border-l-gray-500';
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors duration-300 mb-6"
        >
          <i className="fas fa-arrow-left"></i>
          <span>Back to Dashboard</span>
        </button>
        
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">{project.title}</h1>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.id} className="glass rounded-2xl shadow-xl overflow-hidden">
            <div
              onClick={() => toggleSection(section.id)}
              className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-4 cursor-pointer transition-colors duration-300"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold flex items-center space-x-3">
                  <i className={section.icon}></i>
                  <span>{section.title}</span>
                </h2>
                <i className={`fas fa-chevron-down transform transition-transform duration-300 ${
                  section.isOpen ? 'rotate-180' : ''
                }`}></i>
              </div>
            </div>

            <div className={`transition-all duration-300 overflow-hidden ${
              section.isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <div className="p-6">
                {/* Research Evidence Section */}
                {section.id === 'research' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {evidenceData.map((evidence, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-xl border-l-4 border-primary-500">
                        <h4 className="font-bold text-gray-900 mb-3">{evidence.title}</h4>
                        <p className="text-gray-700 mb-4 leading-relaxed">{evidence.content}</p>
                        <span className="inline-block bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {evidence.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Prototype Tests Section */}
                {section.id === 'prototype' && (
                  <div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      {testMetrics.map((metric, index) => (
                        <div key={index} className="text-center bg-gray-50 p-6 rounded-xl">
                          <h3 className="text-3xl font-bold text-primary-500 mb-2">{metric.value}</h3>
                          <p className="text-gray-600 font-medium">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
                      <h4 className="text-red-700 font-bold mb-4">Key Pain Points:</h4>
                      <ul className="space-y-2">
                        {painPoints.map((point, index) => (
                          <li key={index} className="flex items-start space-x-3 text-gray-700">
                            <span className="text-red-500 mt-1">⚠️</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Delivery Roadmap Section */}
                {section.id === 'delivery' && (
                  <div className="space-y-6">
                    {sprints.map((sprint, index) => (
                      <div key={index} className="bg-gray-50 p-6 rounded-xl">
                        <h4 className="text-xl font-bold text-gray-900 mb-4">{sprint.title}</h4>
                        <div className="space-y-3">
                          {sprint.tasks.map((task, taskIndex) => (
                            <div key={taskIndex} className={`p-3 rounded-lg border-l-4 font-medium ${getTaskColor(task.type)}`}>
                              <span className="capitalize">{task.type}:</span> {task.task}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetail;
