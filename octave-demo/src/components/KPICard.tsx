import React from 'react';

interface KPICardProps {
  icon: string;
  value: string;
  label: string;
  delay: number;
  animate: boolean;
}

const KPICard: React.FC<KPICardProps> = ({ icon, value, label, delay, animate }) => {
  return (
    <div
      className={`glass rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 ${
        animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center space-x-6">
        <div className="flex-shrink-0">
          <i className={`${icon} text-4xl text-primary-500`}></i>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">{value}</h3>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
        </div>
      </div>
    </div>
  );
};

export default KPICard;
