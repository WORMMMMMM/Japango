import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title }) => {
  return (
    <div className={`bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 ${className}`}>
      {title && <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">{title}</h2>}
      {children}
    </div>
  );
};