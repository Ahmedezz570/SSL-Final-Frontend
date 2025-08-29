import { useAuth } from "@/contexts/AuthContext";
import Layout from "@/components/Layout";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { seriesList } from "./seriesData";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Materials() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [progressData, setProgressData] = useState({});
  const itemsPerPage = 9;
  

 
useEffect(() => {
  const data = {};
  seriesList.forEach((series) => {
    const savedProgress = JSON.parse(localStorage.getItem(`progress_${series.id}`) || "[]");
    data[series.id] = savedProgress.length;
  });
  setProgressData(data);
}, []);


  const filteredSeries = seriesList.filter(
    (series) =>
      series.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      series.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredSeries.length / itemsPerPage);

  const paginatedSeries = filteredSeries.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <Layout isAuthenticated={true} userName={user?.name} userRole={user?.role}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Materials</h1>

       
        <div className="mb-6">
          <Input
            placeholder="Search for material..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-60">
          {paginatedSeries.map((series) => {
            const watched = progressData[series.id] || 0;
            const total = series.videos.length;
            const percentage = total > 0 ? Math.round((watched / total) * 100) : 0;

            return (
              <Card
                key={series.id}
                className="group overflow-hidden hover:shadow-lg cursor-pointer"
                onClick={() => navigate(`/series/${series.id}`)}
              >
    <div className="relative w-full h-72 rounded-lg overflow-hidden bg-black-200">
  <img
    src={series.videos[0]?.thumbnail || series.thumbnail}
    alt={series.title}
    className="w-full h-full object-contain"
  />
  <Badge className="absolute top-3 right-3 bg-red-500 text-white border-0">
    {total} Videos
  </Badge>
</div>




                <CardHeader>
                  <CardTitle className="line-clamp-2">{series.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{series.description}</CardDescription>

                 
                 
                </CardHeader>
              </Card>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            <Button
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              previous
            </Button>

            {Array.from({ length: totalPages }, (_, index) => (
              <Button
                key={index}
                variant={currentPage === index + 1 ? "default" : "outline"}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </Button>
            ))}

            <Button
              variant="outline"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              next
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
