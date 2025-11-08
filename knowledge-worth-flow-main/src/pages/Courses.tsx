import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Brain, 
  TrendingUp, 
  Coins, 
  Clock, 
  Users,
  ArrowRight,
  BookOpen,
  Award,
  Play,
  ExternalLink,
  CheckCircle2,
  Circle
} from "lucide-react";
import coursesData from "@/data/courses.json";
import { useWatchTracking } from "@/hooks/useWatchTracking";

interface Course {
  id: string;
  title: string;
  description: string;
  domain: string;
  duration: string;
  students: number;
  coins: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  topics: string[];
  videos: string[];
}

// Group courses by domain
const coursesByDomain = (coursesData as Course[]).reduce((acc, course) => {
  if (!acc[course.domain]) {
    acc[course.domain] = [];
  }
  acc[course.domain].push(course);
  return acc;
}, {} as Record<string, Course[]>);

const domainIcons: Record<string, React.ReactNode> = {
  "Web Development": <Code className="w-6 h-6" />,
  "Mobile Development": <Smartphone className="w-6 h-6" />,
  "Data Science": <Brain className="w-6 h-6" />,
  "Blockchain & Web3": <Globe className="w-6 h-6" />,
  "Cloud & DevOps": <Database className="w-6 h-6" />,
  "Cybersecurity": <TrendingUp className="w-6 h-6" />
};

const levelColors: Record<string, string> = {
  "Beginner": "bg-green-500/10 text-green-600 border-green-500/20",
  "Intermediate": "bg-blue-500/10 text-blue-600 border-blue-500/20",
  "Advanced": "bg-purple-500/10 text-purple-600 border-purple-500/20"
};

// Helper function to extract video ID from YouTube URL
const getYouTubeVideoId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

// Helper function to check if URL is a playlist
const isPlaylist = (url: string): boolean => {
  return url.includes('playlist?list=');
};

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { getCourseProgress, markVideoWatched, getVideoProgress } = useWatchTracking();

  const handleStartLearning = (course: Course) => {
    setSelectedCourse(course);
    setIsDialogOpen(true);
  };

  const handleVideoClick = (course: Course, videoUrl: string) => {
    // Mark video as watched when clicked, passing all video URLs for accurate progress calculation
    markVideoWatched(course.id, videoUrl, course.videos);
    window.open(videoUrl, '_blank', 'noopener,noreferrer');
  };

  const formatWatchTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    if (minutes < 60) return `${minutes}m ${remainingSeconds}s`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden bg-gradient-hero">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Explore Our Courses</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="bg-gradient-primary bg-clip-text text-transparent">Learn to Earn</span>
                <br />
                <span className="text-foreground">Start Your Journey</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Choose from hundreds of courses across multiple domains. Earn EduCoins as you learn and master new skills.
              </p>
            </div>
          </div>
        </section>

        {/* Courses by Domain */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {Object.entries(coursesByDomain).map(([domain, courses], domainIndex) => (
              <div key={domain} className="mb-20 animate-fade-in" style={{ animationDelay: `${domainIndex * 0.1}s` }}>
                {/* Domain Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    {domainIcons[domain]}
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">{domain}</h2>
                    <p className="text-muted-foreground">{courses.length} courses available</p>
                  </div>
                </div>

                {/* Courses Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((course, courseIndex) => {
                    const courseProgress = getCourseProgress(course.id, course.videos);
                    const hasProgress = courseProgress.completionPercentage > 0;
                    
                    return (
                    <Card
                      key={course.id}
                      className="group relative overflow-hidden border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow bg-gradient-card backdrop-blur-sm animate-fade-in"
                      style={{ animationDelay: `${(domainIndex * 0.1) + (courseIndex * 0.05)}s` }}
                    >
                      <div className="p-6 space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                {course.title}
                              </h3>
                              {hasProgress && (
                                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                  {courseProgress.completionPercentage}%
                                </Badge>
                              )}
                            </div>
                            <Badge className={levelColors[course.level]}>
                              {course.level}
                            </Badge>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        {hasProgress && (
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>Progress</span>
                              <span>{courseProgress.completionPercentage}% Complete</span>
                            </div>
                            <Progress value={courseProgress.completionPercentage} className="h-2" />
                          </div>
                        )}

                        {/* Description */}
                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {course.description}
                        </p>

                        {/* Topics */}
                        <div className="flex flex-wrap gap-2">
                          {course.topics.slice(0, 3).map((topic, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                          {course.topics.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{course.topics.length - 3} more
                            </Badge>
                          )}
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4 pt-2 border-t border-border/50">
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{course.duration}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>{course.students.toLocaleString()}</span>
                          </div>
                          {hasProgress && courseProgress.totalWatchTime > 0 && (
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Play className="w-4 h-4" />
                              <span>{formatWatchTime(courseProgress.totalWatchTime)}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1.5 text-sm font-semibold text-primary ml-auto">
                            <Coins className="w-4 h-4" />
                            <span>{course.coins} EDU</span>
                          </div>
                        </div>

                        {/* CTA Button */}
                        <Button 
                          className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 group/btn"
                          size="lg"
                          onClick={() => handleStartLearning(course)}
                        >
                          Start Learning
                          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </div>

                      {/* Hover Effect */}
                      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
                    </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-muted/30 relative overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Ready to Start?</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Begin Your <span className="bg-gradient-primary bg-clip-text text-transparent">Learning Journey</span> Today
              </h2>
              <p className="text-xl text-muted-foreground">
                Join thousands of learners earning EduCoins while mastering new skills. Your future starts here.
              </p>
              <Button size="lg" className="text-lg bg-gradient-primary hover:shadow-glow transition-all duration-300">
                <BookOpen className="w-5 h-5 mr-2" />
                Browse All Courses
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Video Selection Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selectedCourse?.title}
            </DialogTitle>
            <DialogDescription className="text-base">
              Choose a video to start learning. Click on any video to open it in a new tab.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            {selectedCourse?.videos.map((videoUrl, index) => {
              const videoId = getYouTubeVideoId(videoUrl);
              const isPlaylistUrl = isPlaylist(videoUrl);
              const videoProgress = selectedCourse ? getVideoProgress(selectedCourse.id, videoUrl) : null;
              const isWatched = videoProgress?.watched || false;
              const isCompleted = videoProgress?.completed || false;
              
              return (
                <div
                  key={index}
                  className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all cursor-pointer group ${
                    isWatched 
                      ? "border-primary/50 bg-primary/5" 
                      : "border-border/50 hover:border-primary/50"
                  }`}
                  onClick={() => selectedCourse && handleVideoClick(selectedCourse, videoUrl)}
                >
                  {/* Watch Status Icon */}
                  <div className="flex-shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : isWatched ? (
                      <Circle className="w-6 h-6 text-primary fill-primary/20" />
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>

                  {!isPlaylistUrl && videoId ? (
                    <div className="relative w-32 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                        alt={`Video ${index + 1} thumbnail`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                      {isWatched && (
                        <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded">
                          {videoProgress?.watchTime ? formatWatchTime(videoProgress.watchTime) : "Watched"}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-32 h-20 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Play className="w-8 h-8 text-primary" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className={`font-semibold transition-colors ${
                        isWatched ? "text-primary" : "text-foreground group-hover:text-primary"
                      }`}>
                        {isPlaylistUrl ? `Playlist - Video ${index + 1}` : `Video ${index + 1}`}
                      </div>
                      {isCompleted && (
                        <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20 text-xs">
                          Completed
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground truncate">
                      {videoUrl}
                    </div>
                    {videoProgress && videoProgress.watchTime > 0 && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Watched: {formatWatchTime(videoProgress.watchTime)}
                      </div>
                    )}
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </div>
              );
            })}
          </div>
          {selectedCourse && (
            <div className="mt-6 pt-4 border-t border-border/50 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Course Progress</span>
                <span className="font-semibold text-foreground">
                  {getCourseProgress(selectedCourse.id, selectedCourse.videos).completionPercentage}% Complete
                </span>
              </div>
              <Progress 
                value={getCourseProgress(selectedCourse.id, selectedCourse.videos).completionPercentage} 
                className="h-2" 
              />
              <Button
                className="w-full bg-gradient-primary hover:shadow-glow"
                onClick={() => selectedCourse.videos[0] && handleVideoClick(selectedCourse, selectedCourse.videos[0])}
              >
                <Play className="w-4 h-4 mr-2" />
                Start with First Video
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Courses;

