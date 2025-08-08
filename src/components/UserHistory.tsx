
import { useState, useEffect, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Equipment, RentalRequest } from "@/data/dummyData";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User as UserIcon, Package, Calendar, CheckCircle, Search } from "lucide-react";
import { usePagination } from "@/hooks/usePagination";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface UserHistoryProps {
  userId?: string;
}

export default function UserHistory({ userId }: UserHistoryProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [requests, setRequests] = useState<RentalRequest[]>([]);
  useEffect(() => {
    const fetchReq = async () => {
      try {
        const response = await fetch('https://final-test-murex.vercel.app/api/rent/requests');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        // console.log(data);
        setRequests(data);

      } catch (error) {

        console.error('Error fetching rental requests:', error);
      }
    };
    const fetchEquipments = async () => {
      try {
        const response = await fetch('https://final-test-murex.vercel.app/api/allTools');
        if (!response.ok) throw new Error('Failed to fetch equipments');
        const data = await response.json();
        setEquipments(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchReq();
    fetchEquipments();
  }, []);


  const currentUserId = userId || user?.id;


  const getEquipmentById = (id: string) => {
    return equipments.find(eq => eq._id === id);
  };
  const filteredRequests = useMemo(() => {
    const userSpecific = currentUserId
      ? requests.filter(r => r.userId === currentUserId && (r.status === 'approved' || r.status === 'returned'))
      : requests.filter(r => r.status === 'approved' || r.status === 'returned');


    if (!searchTerm.trim())
      return userSpecific;

    const searchLower = searchTerm.toLowerCase();

    return userSpecific.filter((request) => {
      const equipmentItem = getEquipmentById(request.toolId);
      console.log('Equipment Item:', equipmentItem);
      const equipmentName = equipmentItem?.name?.toLowerCase() || "";
      const equipmentCategory = equipmentItem?.category?.toLowerCase() || "";
      const status = request.status.toLowerCase();

      return (
        equipmentName.includes(searchLower) ||
        equipmentCategory.includes(searchLower) ||
        status.includes(searchLower)
      );
    });
  }, [requests, searchTerm, currentUserId]);



  const {
    items: paginatedRequests,
    totalPages,
    totalItems,
    hasNextPage,
    hasPreviousPage,
  } = usePagination({
    items: filteredRequests,
    itemsPerPage: 6,
    currentPage,
    sortByDate: (request) => request.createdAt,
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);



  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500';
      case 'rejected':
        return 'bg-red-500';
      case 'pending':
      default:
        return 'bg-orange-500';
    }
  };

  const getStatusTranslation = (status: string) => {
    if (status === "pending") return t("requests.pending");
    if (status === "approved") return t("requests.approved");
    if (status === "rejected") return t("requests.rejected");
    return status;
  };

  const isOverdue = (endDate: string) => {
    const today = new Date();
    const end = new Date(endDate);
    return today > end;
  };

  const handleReturnEquipment = async (request: RentalRequest) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`https://final-test-murex.vercel.app/api/rent/return/${request._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        return console.log(error.error || "حدث خطأ أثناء الإرجاع");
      }

      await response.json();




    } catch (error) {
      console.error(error);

    }
  };



  return (
    <Card>
      <CardHeader>

        {/* Search Bar */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search by equipment name, category, or status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </CardHeader>
      <CardContent>
        {/* Results Count */}
        {(searchTerm || totalPages > 1) && (
          <div className="mb-4 text-sm text-muted-foreground">
            {searchTerm && totalItems !== requests.length
              ? `${totalItems} of ${requests.length} requests for "${searchTerm}"`
              : `${totalItems} total requests`
            }
            {totalPages > 1 && (
              <span className="ml-2">
                (Page {currentPage} of {totalPages})
              </span>
            )}
          </div>
        )}

        {paginatedRequests.length > 0 ? (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("Name")}</TableHead>
                  <TableHead>{t("StartDate")}</TableHead>
                  <TableHead>{t("EndDate")}</TableHead>
                  <TableHead>{t("Status")}</TableHead>
                  <TableHead>{t("Actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedRequests.map((request) => {
                  const equipmentItem = getEquipmentById(request.toolId);
                  const isEquipmentOverdue = request.status === 'approved' && isOverdue(request.expectedReturnDate);
                  const isEquipmentOverdue2 = request.status === 'approved';


                  return (
                    <TableRow key={request._id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4" />
                          <div>
                            <div>{equipmentItem?.name || t("equipment.unknown")}</div>
                            <div className="text-xs text-muted-foreground">
                              {equipmentItem?.category}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(request.startDate).toLocaleDateString(
                          language === 'ar' ? 'ar-EG' : 'en-US'
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span className={isEquipmentOverdue ? 'text-red-500 font-medium' : ''}>
                            {new Date(request.expectedReturnDate).toLocaleDateString(
                              language === 'ar' ? 'ar-EG' : 'en-US'
                            )}
                          </span>
                          {isEquipmentOverdue && (
                            <Badge variant="destructive" className="ml-2">
                              Overdue
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeColor(request.status)}>
                          {getStatusTranslation(request.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {isEquipmentOverdue2 && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-green-500 text-green-500 hover:bg-green-50 hover:text-green-600"
                            onClick={() => handleReturnEquipment(request)}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Return Equipment
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        className={!hasPreviousPage ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          onClick={() => setCurrentPage(page)}
                          isActive={currentPage === page}
                          className="cursor-pointer"
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}

                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        className={!hasNextPage ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-muted-foreground py-4">
            {searchTerm
              ? `No requests found matching "${searchTerm}"`
              : t("requests.noRequests")
            }
          </div>
        )}
      </CardContent>
    </Card>
  );
}