import { useRouter } from 'next/router';
import StartLearningButton from '@/components/StartLearningButton';

const HomePage = () => {
  const router = useRouter();

  const handleStartLearning = () => {
    router.push('/courses');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Welcome to Knowledge Worth Flow</h1>
      <p className="text-lg mb-8">Explore various courses across different domains and topics.</p>
      <StartLearningButton onClick={handleStartLearning} />
    </div>
  );
};

export default HomePage;