import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Layout from "@/components/Layout";
import {  RentalRequest, Equipment, RequestStatus, Users } from "@/data/dummyData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Clock, User, Calendar, Trash2, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchAllTools } from "@/API/Tools";
import { AllUsers } from "@/API/Users";
import { fetchRentalRequests, approveRentalRequest, rejectRentalRequest } from "@/API/Requests";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { usePagination } from "@/hooks/usePagination";

export default function RequestsPage() {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [requests, setRequests] = useState<RentalRequest[]>([]);
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [userFetch, setuserFetch] = useState<Users[]>([]);


  const [filterTool, setFilterTool] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filterText, setFilterText] = useState("");
  const [rejectingRequest, setRejectingRequest] = useState<RentalRequest | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  useEffect(() => {
    const loadAllData = async () => {
      const [tools, users, requests] = await Promise.all([
        fetchAllTools(),
        AllUsers(),
        fetchRentalRequests(),
      ]);

      setEquipments(tools);
      setuserFetch(users);
      setRequests(requests);
    };

    loadAllData();
  }, []);

 
  const filterForUser = requests.filter((r) => {
    return String(r.userId) === String(user?.id);
  });
  const getEquipmentById = (id: string): Equipment | undefined => {
    const result = equipments.find(eq => eq._id === id);
    return result;
  };
  const baseRequests = (user?.role === "admin" ? requests : filterForUser).filter(
    (r) => r.status !== "returned"
  );



  const confirmRejectRequest = async () => {
    if (!rejectingRequest) return;

    try {
      const token = localStorage.getItem("token");
      await rejectRentalRequest(rejectingRequest._id, rejectionReason);

      setRequests((prev) =>
        prev.map((r) =>
          r._id === rejectingRequest._id
            ? { ...r, status: "rejected", rejectionReason }
            : r
        )
      );

      setRejectingRequest(null);
      setRejectionReason("");

      toast({
        title: t("requests.requestRejected"),
        description: t("requests.requestRejectedDesc"),
      });
    } catch (err) {
      console.error(err);
    }
  };


  const filteredRequests = baseRequests.filter((r) => {
    const toolMatch = filterTool === "all" || filterTool === "" ? true : r.toolId === filterTool;
    const statusMatch = filterStatus === "all" || filterStatus === "" ? true : r.status === filterStatus;

    const tool = getEquipmentById(r.toolId);
    const nameMatch = tool?.name.toLowerCase().includes(filterText.toLowerCase()) ?? false;


    const searchActive = filterText.trim() !== "";
    return toolMatch && statusMatch && (!searchActive || nameMatch);
  });


  const sortedRequests = filteredRequests.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const {
    items: paginatedRequests,
    totalPages,
    totalItems,
    hasNextPage,
    hasPreviousPage,
  } = usePagination({
    items: sortedRequests,
    itemsPerPage: 9,
    currentPage,
    sortByDate: (request) => request.createdAt,
  });



  const getUserById = (id: string) => {
    return userFetch.find(u => u._id === id);
  };

  const getStatusBadgeColor = (status: RequestStatus) => {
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
const handleApproveRequest = async (request: RentalRequest) => {
  try {
    const token = localStorage.getItem("token");

  
    const data = await approveRentalRequest(request._id, token || "");

    setRequests((prev) =>
      prev.map((r) => (r._id === request._id ? { ...r, status: "approved" } : r))
    );

    toast({
      title: t("requests.requestApproved"),
      description: data.message || t("requests.requestApprovedDesc"), 
    });
  } catch (err) {
    console.error(err);

    toast({
      title: t("requests.error"),
      description: err.message || t("requests.errorDesc"),
      variant: "destructive",
    });
  }
};

 

  const handleDeleteRequest = async (request: RentalRequest) => {
    try {
      const res = await fetch(`https://final-test-murex.vercel.app/api/rent/delete/${request._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        alert("تم حذف الطلب بنجاح");

        setRequests((prev) => prev.filter((r) => r._id !== request._id));
      } else {
        alert(data.error || "Error");
      }
    } catch (error) {
      console.error("Delete request failed:", error);
      alert("Can not delete request at this time");
    }
  };






  return (
    <Layout
      isAuthenticated={true}
      userRole={user?.role}
      userName={user?.name}
    >
      <div className="flex flex-wrap gap-4 mb-6">

        <div className="w-full sm:w-64">
          <Label>{t("Search Tool")}</Label>
          <Input
            type="text"
            placeholder={t("Enter tool name")}
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="mb-2"
          />
        </div>



        <div className="w-full sm:w-64">
          <Label>{t("SelectStatus")}</Label>
          <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value)}>
            <SelectTrigger>
              <SelectValue placeholder={t("SelectStatus")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("All")}</SelectItem>
              <SelectItem value="pending">{t("Pending")}</SelectItem>
              <SelectItem value="approved">{t("Approved")}</SelectItem>
              <SelectItem value="rejected">{t("Rejected")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>


      {/* Results Count */}
      {totalPages > 1 && (
        <div className="mb-4 text-sm text-muted-foreground">
          {totalItems} total requests (Page {currentPage} of {totalPages})
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {paginatedRequests.map(request => {
          const equip = getEquipmentById(request.toolId);
          const requestUser = getUserById(request.userId);

          return (
            <Card key={request._id} className="mb-60">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-base">
                    {equip?.name || t("equipment.unknown")}
                  </CardTitle>
                  <Badge className={getStatusBadgeColor(request.status)}>
                    {getStatusTranslation(request.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  {user?.role === 'admin' && (
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-muted-foreground mr-2">{t("Name")}:</span>
                      <span className="font-medium">{requestUser?.name}</span>
                    </div>
                  )}

                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-muted-foreground mr-2">{t("requestDate")}:</span>
                    <span className="font-medium">
                      {new Date(request.createdAt).toLocaleDateString(
                        language === 'ar' ? 'ar-EG' : 'en-US'
                      )}
                    </span>
                  </div>

                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-muted-foreground mr-2">{t("startDate")}:</span>
                    <span className="font-medium">
                      {new Date(request.startDate).toLocaleDateString(
                        language === 'ar' ? 'ar-EG' : 'en-US'
                      )}
                    </span>
                  </div>

                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-muted-foreground mr-2">{t("endDate")}:</span>
                    <span className="font-medium">
                      {new Date(request.expectedReturnDate).toLocaleDateString(
                        language === 'ar' ? 'ar-EG' : 'en-US'
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{t("Level")}:</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${request.level === "Level 2"
                          ? "bg-green-100 text-green-700"
                          : request.level === "Level 3"
                            ? "bg-yellow-100 text-yellow-800"
                            : request.level === "Level 4"
                              ? "bg-indigo-100 text-indigo-700"
                              : request.level === "Graduation"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-200 text-gray-700"
                        }`}
                    >
                      {request.level}
                    </span>

                  </div>

                  <div className="flex items-center">
                    <Package className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-muted-foreground mr-2">{t("Quantity")}:</span>
                    <span className="font-medium">{request.quantity}</span>
                  </div>




                  
                 

                  {request.reason && (
                    <div className="mt-3 pt-2 border-t">
                      <span className="text-muted-foreground block mb-1">{t("Reason")}:</span>
                      <p className="italic">{request.reason}</p>
                    </div>
                  )}

                  <AlertDialog open={!!rejectingRequest} onOpenChange={() => setRejectingRequest(null)}>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>{t("rejectTitle")}</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to reject this request? This action cannot be undone.
                        </AlertDialogDescription>

                      </AlertDialogHeader>

                      <div className="space-y-2">
                        <Label htmlFor="rejectionReason">{t("rejectionReasonLabel")}</Label>
                        <Input
                          id="rejectionReason"
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                          placeholder={t("Reason")}
                        />
                      </div>

                      <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setRejectingRequest(null)}>
                          {t("Cancel")}
                        </AlertDialogCancel>
                        <AlertDialogAction onClick={confirmRejectRequest}>
                          {t("Confirm")}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  {request.status === "rejected" && request.rejectionReason && (
                    <div className="mt-3 pt-2 border-t">
                      <span className="text-muted-foreground block mb-1">{t("rejectionReason")}:</span>
                      <p className="italic text-red-600">{request.rejectionReason}</p>
                    </div>
                  )}


                  {user?.role === 'admin' && (
                    <div className="pt-3 flex justify-end space-x-2 flex-wrap gap-2">
                      {request.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-green-500 text-green-500 hover:bg-green-50 hover:text-green-600"
                            onClick={() => handleApproveRequest(request)}
                          >
                            <Check className="h-4 w-4 mr-1" />
                            {t("Approve")}
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600"
                            onClick={() => setRejectingRequest(request)}
                          >
                            <X className="h-4 w-4 mr-1" />
                            {t("Reject")}
                          </Button>
                        </>
                      )}

                      {request.status === 'rejected' && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Request</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this rejected request? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteRequest(request)}
                                className="bg-red-500 hover:bg-red-600"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-center">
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

      {requests.length === 0 ? (
        <Card className="col-span-full">
          <CardContent className="py-10 flex items-center justify-center">
            <p className="text-xl text-center text-muted-foreground">
              {user?.role === 'admin'
                ? t("admin.noRequests")
                : t("requests.noRequests")}
            </p>
          </CardContent>
        </Card>

      ) : filteredRequests.length === 0 ? (
        <Card className="col-span-full">
          <CardContent className="py-6 text-center">
            <p className="text-muted-foreground">{t("requests.noFilteredResults")}</p>
          </CardContent>
        </Card>
      ) : null}

    </Layout>
  );
}


