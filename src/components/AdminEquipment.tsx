
import { useState , useEffect} from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Equipment } from "@/data/dummyData";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2 , FileSpreadsheet } from "lucide-react";
import EquipmentFormDialog from "@/components/EquipmentFormDialog";
  import { useForm } from "react-hook-form";
  import { useToast } from "@/hooks/use-toast";
  import { Input } from "@/components/ui/input";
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
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { fetchAllTools, deleteAllTools, addTool } from "@/API/Tools";

interface AdminEquipmentProps {
  equipment: Equipment[];
  onAdd: (newEquipment: Equipment) => void;
  onDelete: (id: string) => void;
  onUpdate: (updatedEquipment: Equipment) => void;
  onDeleteAll?: () => void
}
interface EquipmentFormData {
  name: string;
  description: string;
  category: string;
  status:  'available' | 'rented' | 'maintenance'
  image: string;
  quantity: number;
}

export default function AdminEquipment({
  equipment,
  onAdd,
  onDelete,
  onUpdate,
  onDeleteAll
}: AdminEquipmentProps) {
  
  const { t } = useLanguage();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

    const [recentTools, setRecentTools] = useState([]);
    const [loadingRecent, setLoadingRecent] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

     const { toast } = useToast();
     const filteredTools = recentTools.filter((tool) =>
  tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  tool.category.toLowerCase().includes(searchQuery.toLowerCase())
);

  const {
    items: paginatedEquipment,
    totalPages,
    totalItems,
    hasNextPage,
    hasPreviousPage,
  } = usePagination({
    items: filteredTools,
    itemsPerPage: 10,
    currentPage,
    sortByDate: (item) => item.history?.[item.history.length - 1]?.timestamp || new Date().toISOString(),
  });
  useEffect(() => {
  const loadTools = async () => {
    const tools = await fetchAllTools();
    setRecentTools(tools);
    setLoadingRecent(false);
  };
  loadTools();
}, []);

     const editForm = useForm<EquipmentFormData>({
          defaultValues: {
            name: "",
            description: "",
            category: "",
            status: "available",
            image: "/placeholder.svg",
            quantity: 1,
          }
        });
             const addForm = useForm<EquipmentFormData>({
          defaultValues: {
            name: "",
            description: "",
            category: "",
            status: "available",
            image: "/placeholder.svg",
            quantity: 1,
          }
        });
  const handleOpenAddDialog = () => {
     addForm.reset({
        name: "",
        description: "",
        category: "",
        status: "available",
        image: "/placeholder.svg",
        quantity: 1,
      });
    setIsAddDialogOpen(true);
  };
  
  const handleOpenEditDialog = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
    setIsEditDialogOpen(true);
  };
  
const handleAddEquipment = async (data: EquipmentFormData) => {
  const token = localStorage.getItem("token") || "";
  const newEqu = await addTool(data, token);

  if (newEqu) {
    onAdd(newEqu);
    setIsAddDialogOpen(false);
  }
};

  
  const handleUpdateEquipment = (updatedEquipment: Equipment) => {
    onUpdate(updatedEquipment);
    setIsEditDialogOpen(false);
  };
  
  
const handleExcelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  if (!file || !category) return;

  setIsUploading(true);

  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", category);

    const res = await fetch("https://final-test-murex.vercel.app/api/upload-excel", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Upload failed");

    const result = await res.json();
    toast({ title: "Upload Success", description: result.message });

    // Reload tools list
    const tools = await fetchAllTools();
    setRecentTools(tools);
  } catch (err) {
    console.error(err);
    toast({ title: "Upload Failed", description: "Something went wrong", variant: "destructive" });
  } finally {
    event.target.value = '';
    setIsUploading(false);
  }
};


 const handleDeleteAll = async () => {
  try {
    const result = await deleteAllTools();
    setRecentTools([]);
    toast({
      title: "All Equipment Deleted",
      description: result.message,
      variant: "destructive",
    });
  } catch (err) {
    toast({
      title: "Delete Failed",
      description: err.message || "Error occurred",
      variant: "destructive",
    });
  }
};


  const getStatusBadgeColor = (status: string) => {
    switch(status) {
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
    if (status === "available") return t("equipment.available");
    if (status === "rented") return t("equipment.rented");
    if (status === "maintenance") return t("equipment.maintenance");
    return status;
  };
  
 const handleDeleteOne = async (id: string) => {
  try {
    const res = await fetch(`http://localhost:3000/api/delete/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      throw new Error("Failed to delete");
    }

    const data = await res.json();

   
    setRecentTools(prev => prev.filter(tool => tool.id !== id));

    toast({
      title: "Equipment Deleted",
      description: "The equipment has been successfully deleted.",
      variant: "destructive",
    });

    console.log("Deleted:", data);
  } catch (error) {
    console.error("Error deleting tool:", error);
    toast({
      title: "Error",
      description: "Could not delete the equipment.",
      variant: "default",
    });
  }
};
const [category, setCategory] = useState<string>("");
  return ( <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        {/* <h2 className="text-xl font-semibold">{t("admin.equipmentList")}</h2> */}
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="space-y-4">
      {/* Category Selection */}
      <Select onValueChange={(val) => setCategory(val)} value={category}>
        <SelectTrigger className="w-full sm:w-[200px]">
          <SelectValue placeholder="Select Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Structure">Structure</SelectItem>
          <SelectItem value="Control">Control</SelectItem>
          <SelectItem value="PCB">PCB</SelectItem>
        </SelectContent>
      </Select>

      {/* File Upload - only show if category selected */}
      {category && (
        <div className="relative">
          <Input
            type="file"
            accept=".xlsx,.xls"
            onChange={handleExcelUpload}
            disabled={isUploading}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Button variant="outline" disabled={isUploading} className="w-full sm:w-auto">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">{isUploading ? "Importing..." : "Import Excel"}</span>
            <span className="sm:hidden">{isUploading ? "Importing..." : "Import"}</span>
          </Button>
        </div>
      )}
    </div>
   

          { recentTools.length > 0 && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full sm:w-auto">
                  <Trash2 className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Delete All Equipment ({recentTools.length})</span>
                  <span className="sm:hidden">Delete All ({recentTools.length})</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete all <strong>{recentTools.length}</strong> equipment items from the system.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                  <AlertDialogCancel className="w-full sm:w-auto">Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDeleteAll} className="w-full sm:w-auto">
                    Delete All {recentTools.length} Equipment Items
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          <Button onClick={handleOpenAddDialog} className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">{t("admin.addEquipment")}</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </div>
<Input
  type="text"
  placeholder="Search by name or category"
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="mb-4 w-full sm:w-[400px]"
/>

      {/* Results Count */}
      {totalPages > 1 && (
        <div className="mb-4 text-sm text-muted-foreground">
          {totalItems} total equipment items (Page {currentPage} of {totalPages})
        </div>
      )}
      
      {/* Table with responsive scroll */}
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[150px]">{t("equipment.name")}</TableHead>
              <TableHead className="min-w-[120px]">{t("equipment.category")}</TableHead>
              <TableHead className="w-[150px]">{t("equipment.status")}</TableHead>
              <TableHead className="text-right min-w-[120px]">{t("common.actions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedEquipment.map((item) => (
              <TableRow key={item._id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>
                  <Badge className={getStatusBadgeColor(item.status)}>
                    {getStatusTranslation(item.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-1 sm:space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleOpenEditDialog(item)}
                    className="p-2 sm:px-3"
                  >
                    <Edit className="h-4 w-4" />
                    <span className="sr-only">{t("common.edit")}</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDeleteOne(item._id)}
                    className="p-2 sm:px-3"
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                    <span className="sr-only">{t("common.delete")}</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {paginatedEquipment.length === 0 && equipment.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-4">
                  {t("admin.noEquipment")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination - responsive */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <Pagination>
            <PaginationContent className="flex-wrap gap-1">
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className={!hasPreviousPage ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                let page;
                if (totalPages <= 7) {
                  page = i + 1;
                } else if (currentPage <= 4) {
                  page = i + 1;
                } else if (currentPage >= totalPages - 3) {
                  page = totalPages - 6 + i;
                } else {
                  page = currentPage - 3 + i;
                }
                
                return (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
              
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
      
      <EquipmentFormDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSubmit={handleAddEquipment}
        title={t("Add Equipment")}
        description={t("admin.addEquipmentDesc")}
      />
      
      {selectedEquipment && (
        <EquipmentFormDialog
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onSubmit={handleUpdateEquipment}
          title={t("admin.editEquipment")}
          description={t("admin.editEquipmentDesc")}
          equipment={selectedEquipment}
        />
      )}
    </div>
  );
}
