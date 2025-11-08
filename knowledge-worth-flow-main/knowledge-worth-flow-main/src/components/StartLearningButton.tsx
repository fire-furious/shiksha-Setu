import { useRouter } from 'next/router';

const StartLearningButton = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push('/courses');
  };

  return (
    <button 
      onClick={handleClick} 
      className="bg-blue-500 text-white font-bold py-2 px-4 rounded"
    >
      Start Learning
    </button>
  );
};

export default StartLearningButton;