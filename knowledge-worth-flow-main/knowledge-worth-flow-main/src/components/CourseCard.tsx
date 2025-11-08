import React from 'react';

interface CourseCardProps {
  title: string;
  description: string;
  link: string;
}

const CourseCard: React.FC<CourseCardProps> = ({ title, description, link }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-700 mb-4">{description}</p>
      <a href={link} className="text-blue-500 hover:underline">
        Enroll Now
      </a>
    </div>
  );
};

export default CourseCard;