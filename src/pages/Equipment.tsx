import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Layout from "@/components/Layout";
import { Equipment } from "@/data/dummyData";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { usePagination } from "../hooks/usePagination";
import { fetchAllTools } from "@/API/Tools";

export default function EquipmentPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [loadingRecent, setLoadingRecent] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);


    useEffect(() => {
    const fetchRecentTools = async () => {
      try {
        const data = await fetchAllTools();
        setEquipmentList(data);
      } catch (err) {
        console.error("Error fetching tools:", err);
      } finally {
        setLoadingRecent(false);
      }
    };

    fetchRecentTools();
  }, []);

  const filteredItems = equipmentList.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const {
    items: paginatedItems,
    totalPages,
  } = usePagination<Equipment>({
    items: filteredItems,
    itemsPerPage: 10,
    currentPage,
    sortByDate: (item) => item.createdAt || "",
  });

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500';
      case 'rented':
        return 'bg-orange-500';
      case 'maintenance':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusTranslation = (status: string) => {
    if (status === "Available") return t("equipment.available");
    if (status === "In Use") return t("equipment.rented");
    if (status === "Maintenance") return t("equipment.maintenance");
    return status;
  };




  const pageWindowSize = 10;
  const pageWindowStart = Math.floor((currentPage - 1) / pageWindowSize) * pageWindowSize + 1;
  const pageWindowEnd = Math.min(pageWindowStart + pageWindowSize - 1, totalPages);

  return (
    <Layout
      isAuthenticated={true}
      userRole={user?.role}
      userName={user?.name}
    >
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">
          {t("equipment.title")}
        </h1>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder={"Search equipment..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-md 
               bg-white text-black 
               focus:bg-white focus:text-black 
               focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
     
      

       {loadingRecent ? (
        <div className="flex justify-center items-center h-[50vh]">
          <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">

        {paginatedItems.map((item) => (
          <Card key={item._id} className="overflow-hidden w-full max-w-none">


            <div className="relative bg-gray-200 aspect-square rounded-md overflow-hidden flex items-center justify-center">
              <img
                src={item.imageUrl || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-full object-contain"
              />

              <Badge className={`absolute top-2 right-2 ${getStatusBadgeColor(item.status)}`}>
                {getStatusTranslation(item.status)}
              </Badge>

              <Badge className="absolute bottom-2 right-2 bg-blue-500" variant="secondary">
                {t("QuantityAvailable")}: {item.quantity}
              </Badge>
            </div>



            <CardHeader>
              <CardTitle>{item.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{item.description}</p>
              <p className="text-sm font-medium mt-2">{t("Category")}: {item.category}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Link
                to={`/tools/${item._id}`}
                className="text-primary text-sm font-medium hover:underline"
              >
                {t("equipment.details")}
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
      </> 
      )}



      <div className="flex flex-wrap justify-center items-center mt-4 gap-2">
        {Array.from({ length: pageWindowEnd - pageWindowStart + 1 }, (_, i) => pageWindowStart + i).map((page) => (
          <Button
            key={page}
            variant={page === currentPage ? "default" : "outline"}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </Button>
        ))}
      </div>

      <div className="flex justify-center items-center mt-2 space-x-4 mb-60">
        <Button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <span>Page {currentPage} of {totalPages}</span>
        <Button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>
    </Layout>
  );
}
