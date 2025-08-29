import { useParams, useNavigate } from "react-router-dom";
import { seriesList } from "./seriesData";
import Layout from "@/components/Layout";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function SeriesDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const series = seriesList.find((s) => s.id === id);

  const [currentVideo, setCurrentVideo] = useState(series?.videos[0]);
  // const [timeLeft, setTimeLeft] = useState(10); 

  const getYouTubeVideoId = (url: string) => {
    const match = url.match(/(?:v=|youtu\.be\/)([^#&?]*)/);
    return match && match[1] ? match[1] : null;
  };

  const handleVideoClick = (video) => {
    setCurrentVideo(video);
    // setTimeLeft(10); 

    const progressKey = `progress_${series.id}`;
    const savedProgress = JSON.parse(localStorage.getItem(progressKey) || "[]");
    if (!savedProgress.includes(video.id)) {
      const updatedProgress = [...savedProgress, video.id];
      localStorage.setItem(progressKey, JSON.stringify(updatedProgress));
    }
  };



  if (!series) {
    return <div className="p-8">Not Found</div>;
  }

  return (
    <Layout isAuthenticated={true} userRole={user?.role} userName={user?.name}>
      <>
        <Button
          variant="outline"
          onClick={() => navigate("/materials")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Materials
        </Button>

        <div className="container mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-4">{series.title}</h1>
          <p className="mb-6">{series.description}</p>

          

         
          {/* <div className="aspect-video mb-6">
            {currentVideo && (
              <iframe
                className="w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${getYouTubeVideoId(
                  currentVideo.youtubeUrl
                )}`}
                title={currentVideo.title}
                allowFullScreen
              />
            )}

          </div> */}

 <div className="aspect-video mb-6 relative">
  {currentVideo && (
    <>
      <iframe
        className="w-full h-full rounded-lg"
        src={`https://www.youtube.com/embed/${getYouTubeVideoId(
          currentVideo.youtubeUrl
        )}?rel=0`}
        title={currentVideo.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
     
      <a
        href={currentVideo.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0"
      />
    </>
  )}
</div>


          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-10">
            {series.videos.map((video) => (
              <div
                key={video.id}
                className="cursor-pointer border rounded-lg p-2 hover:shadow-md"
                onClick={() => handleVideoClick(video)}
              >
                <p className="font-medium">{video.title}</p>
              </div>
            ))}
          </div>
        </div>
      </>
    </Layout>
  );
}
