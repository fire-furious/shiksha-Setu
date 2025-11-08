import { useState, useEffect } from "react";

export interface VideoProgress {
  videoUrl: string;
  watched: boolean;
  watchTime: number; // in seconds
  lastWatched: number; // timestamp
  completed: boolean;
}

export interface CourseProgress {
  courseId: string;
  videos: VideoProgress[];
  totalWatchTime: number;
  completionPercentage: number;
}

const STORAGE_KEY = "shiksha_setu_watch_tracking";

export const useWatchTracking = () => {
  const [progress, setProgress] = useState<Record<string, CourseProgress>>({});

  // Load progress from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setProgress(JSON.parse(stored));
      } catch (error) {
        console.error("Error loading watch tracking data:", error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (Object.keys(progress).length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress]);

  const getCourseProgress = (courseId: string, videoUrls: string[]): CourseProgress => {
    const existing = progress[courseId];
    
    if (existing) {
      // Update existing progress with any new videos
      const updatedVideos = videoUrls.map((url) => {
        const existingVideo = existing.videos.find((v) => v.videoUrl === url);
        return existingVideo || {
          videoUrl: url,
          watched: false,
          watchTime: 0,
          lastWatched: 0,
          completed: false,
        };
      });
      
      const totalWatchTime = updatedVideos.reduce((sum, v) => sum + v.watchTime, 0);
      const watchedVideos = updatedVideos.filter((v) => v.watched).length;
      const completionPercentage = videoUrls.length > 0 
        ? Math.round((watchedVideos / videoUrls.length) * 100) 
        : 0;

      return {
        courseId,
        videos: updatedVideos,
        totalWatchTime,
        completionPercentage,
      };
    }

    // Create new progress entry
    const videos: VideoProgress[] = videoUrls.map((url) => ({
      videoUrl: url,
      watched: false,
      watchTime: 0,
      lastWatched: 0,
      completed: false,
    }));

    return {
      courseId,
      videos,
      totalWatchTime: 0,
      completionPercentage: 0,
    };
  };

  const markVideoWatched = (courseId: string, videoUrl: string, allVideoUrls: string[] = [], watchTime: number = 0) => {
    setProgress((prev) => {
      const courseProgress = prev[courseId] || {
        courseId,
        videos: [],
        totalWatchTime: 0,
        completionPercentage: 0,
      };

      // Ensure all videos are initialized if we have the full list
      let updatedVideos = courseProgress.videos;
      if (allVideoUrls.length > 0) {
        updatedVideos = allVideoUrls.map((url) => {
          const existingVideo = courseProgress.videos.find((v) => v.videoUrl === url);
          return existingVideo || {
            videoUrl: url,
            watched: false,
            watchTime: 0,
            lastWatched: 0,
            completed: false,
          };
        });
      }

      const videoIndex = updatedVideos.findIndex((v) => v.videoUrl === videoUrl);
      const video = videoIndex >= 0 
        ? updatedVideos[videoIndex]
        : {
            videoUrl,
            watched: false,
            watchTime: 0,
            lastWatched: 0,
            completed: false,
          };

      const updatedVideo: VideoProgress = {
        ...video,
        watched: true,
        watchTime: Math.max(video.watchTime, watchTime),
        lastWatched: Date.now(),
        completed: true, // Mark as completed when watched (since we can't track exact watch time from YouTube)
      };

      const finalVideos = videoIndex >= 0
        ? updatedVideos.map((v, i) => i === videoIndex ? updatedVideo : v)
        : [...updatedVideos, updatedVideo];

      const totalWatchTime = finalVideos.reduce((sum, v) => sum + v.watchTime, 0);
      const watchedVideos = finalVideos.filter((v) => v.watched).length;
      
      // Use the provided video list or the videos in the array
      const totalVideos = allVideoUrls.length > 0 ? allVideoUrls.length : finalVideos.length;
      const completionPercentage = totalVideos > 0
        ? Math.round((watchedVideos / totalVideos) * 100)
        : 0;

      return {
        ...prev,
        [courseId]: {
          ...courseProgress,
          videos: updatedVideos,
          totalWatchTime,
          completionPercentage,
        },
      };
    });
  };

  const updateVideoWatchTime = (courseId: string, videoUrl: string, watchTime: number) => {
    setProgress((prev) => {
      const courseProgress = prev[courseId];
      if (!courseProgress) return prev;

      const updatedVideos = courseProgress.videos.map((v) =>
        v.videoUrl === videoUrl
          ? {
              ...v,
              watchTime: Math.max(v.watchTime, watchTime),
              watched: true,
              lastWatched: Date.now(),
            }
          : v
      );

      const totalWatchTime = updatedVideos.reduce((sum, v) => sum + v.watchTime, 0);
      const watchedVideos = updatedVideos.filter((v) => v.watched).length;
      const completionPercentage = courseProgress.videos.length > 0
        ? Math.round((watchedVideos / courseProgress.videos.length) * 100)
        : 0;

      return {
        ...prev,
        [courseId]: {
          ...courseProgress,
          videos: updatedVideos,
          totalWatchTime,
          completionPercentage,
        },
      };
    });
  };

  const getVideoProgress = (courseId: string, videoUrl: string): VideoProgress | null => {
    const courseProgress = progress[courseId];
    if (!courseProgress) return null;
    return courseProgress.videos.find((v) => v.videoUrl === videoUrl) || null;
  };

  const clearProgress = (courseId?: string) => {
    if (courseId) {
      setProgress((prev) => {
        const updated = { ...prev };
        delete updated[courseId];
        return updated;
      });
    } else {
      setProgress({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return {
    progress,
    getCourseProgress,
    markVideoWatched,
    updateVideoWatchTime,
    getVideoProgress,
    clearProgress,
  };
};

