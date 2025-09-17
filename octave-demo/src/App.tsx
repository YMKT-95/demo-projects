import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ProjectDetail from './components/ProjectDetail';
import Playground from './components/Playground';

export type PageType = 'dashboard' | 'project-detail' | 'playground';

export interface Project {
  id: string;
  title: string;
  status: 'define' | 'design' | 'deliver';
  owner: string;
  nextMilestone: string;
  risk: 'low' | 'medium' | 'high';
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      title: 'FinTech Mobile App',
      status: 'design',
      owner: 'Sarah Chen',
      nextMilestone: 'Prototype Testing',
      risk: 'medium'
    },
    {
      id: '2', 
      title: 'E-commerce Platform',
      status: 'deliver',
      owner: 'Mike Johnson',
      nextMilestone: 'Sprint Review',
      risk: 'low'
    },
    {
      id: '3',
      title: 'Healthcare Dashboard',
      status: 'define',
      owner: 'Emma Wilson', 
      nextMilestone: 'User Interviews',
      risk: 'high'
    }
  ];

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setCurrentPage('project-detail');
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'dashboard' && (
          <Dashboard projects={projects} onProjectClick={handleProjectClick} />
        )}
        
        {currentPage === 'project-detail' && selectedProject && (
          <ProjectDetail project={selectedProject} onBack={handleBackToDashboard} />
        )}
        
        {currentPage === 'playground' && <Playground />}
      </main>
    </div>
  );
}

export default App;
