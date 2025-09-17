import React, { useEffect, useState } from 'react';
import { Project } from '../App';
import KPICard from './KPICard';
import ProjectCard from './ProjectCard';

interface DashboardProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ projects, onProjectClick }) => {
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const kpiData = [
    { icon: 'fas fa-users', value: '24', label: 'Interviews Completed' },
    { icon: 'fas fa-star', value: '4.2', label: 'Avg Usability Score' },
    { icon: 'fas fa-check-circle', value: '18', label: 'Validated Hypotheses' }
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Project Overview
        </h1>
        <p className="text-xl text-white/80">Define → Design → Deliver</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {kpiData.map((kpi, index) => (
          <KPICard
            key={index}
            icon={kpi.icon}
            value={kpi.value}
            label={kpi.label}
            delay={index * 200}
            animate={animateCards}
          />
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => onProjectClick(project)}
            delay={500 + (index * 200)}
            animate={animateCards}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
