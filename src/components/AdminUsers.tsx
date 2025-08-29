
  import { useState , useEffect , useMemo} from "react";
  import { useLanguage } from "@/contexts/LanguageContext";
  import { Users } from "@/data/dummyData";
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
  import { 
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
  } from "@/components/ui/hover-card";
  import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle,
    DialogDescription,
    DialogFooter
  } from "@/components/ui/dialog";
  import { 
    Form, 
    FormControl, 
    FormDescription, 
    FormField, 
    FormItem, 
    FormLabel, 
    FormMessage 
  } from "@/components/ui/form";
  import { Input } from "@/components/ui/input";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
  import { useForm } from "react-hook-form";
  import { Plus, Edit, FileSpreadsheet,Trash2, User as UserIcon ,Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AllUsers, addUser, updateUser, deleteUser,deleteAll ,uploadUsersExcel } from "@/API/Users";
import { usePagination } from "@/hooks/usePagination";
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
  interface AdminUsersProps {
    users: Users[];
    onAdd?: (newUser: Users) => void;
    onUpdate?: (updatedUser: Users) => void;
    onDelete?: (id: string) => void;
  }

  interface UserFormData {
    name: string;
    email: string;
    password: string;
    role: 'student' | 'admin';
    studentId?: string;
  }

  export default function AdminUsers({ 
    users,
    onAdd,
    onUpdate,
    onDelete
  }: AdminUsersProps) {
    const { t } = useLanguage();
    const { toast } = useToast();
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<Users | null>(null);
      const [currentPage, setCurrentPage] = useState(1);
    const addForm = useForm<UserFormData>({
      defaultValues: {
        name: "",
        email: "",
        password: "",
        role: "student",
        studentId: "",
      }
    });
    
    const editForm = useForm<UserFormData>({
      defaultValues: {
        name: "",
        email: "",
        password: "",
        role: "student",
        studentId: "",
      }
    });
    
    const handleOpenAddDialog = () => {
      addForm.reset({
        name: "",
        email: "",
        password: "",
        role: "student",
        studentId: "",
      });
      setIsAddDialogOpen(true);
    };
    
    const handleOpenEditDialog = (user: Users) => {
      setSelectedUser(user);
      editForm.reset({
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role,
        studentId: user.studentId || "",
      });
      setIsEditDialogOpen(true);  
    };
   const handleAddUser = async (data: UserFormData) => {
  if (!onAdd) return;

  try {
    const newUser = await addUser(data);
    // onAdd?.(newUser);
    setIsAddDialogOpen(false);

    toast({
      title: "User Added Successfully",
      description: `${newUser.name} has been added.`,
    });
  } catch (error) {
    console.error(" Failed to add user:", error);

    toast({
      title: "Failed to Add User",
      description: error.message || "An unexpected error occurred.",
      variant: "destructive",
    });
  }
};
    
    
    
    const handleUpdateUser = async (data: UserFormData) => {
      if (!onUpdate || !selectedUser) return;
    
      console.log("Updating user:", selectedUser._id, data);
 const updated = await updateUser(selectedUser._id, data);
onUpdate?.(updated);
        setIsEditDialogOpen(false);
      
    };
    
    
   const handleDeleteUser = async (id: string) => {
  if (!onDelete) return;

  try {
    await deleteUser(id); 
    // onDelete?.(id); 

    toast({
      title: "User Deleted",
      description: "The user has been deleted successfully.",
      variant: "default", 
    });
  } catch (error) {
    console.error("Delete user error:", error);

    toast({
      title: "Deletion Failed",
      description: error.message || "An error occurred while deleting the user.",
      variant: "destructive",
    });
  }
};

     const handleExcelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  if (!file) return;

const result = await uploadUsersExcel(file);
    toast({
      title: "Upload Result",
      description: result.message,
    });

  
};

 const handleDeleteAll = async () => {
  try {
    const res = await deleteAll();

    toast({
      title: "✅ Deletion Successful",
      description: res.message,
     
    });
  } catch (error) {
    toast({
      title: "❌ Error",
      description: (error as Error).message || "Something went wrong while deleting.",
      variant: "default",
    });
  }
};

    const [userss, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 const [isUploading, setIsUploading] = useState(false);
   const [searchTerm, setSearchTerm] = useState("");
useEffect(() => {
  const loadUsers = async () => {
    try {
      const usersData = await AllUsers();
      setUsers(usersData);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  loadUsers();
}, []);
    const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return userss;
    
    const searchLower = searchTerm.toLowerCase();
    return userss.filter(user => {
      const name = user.name.toLowerCase();
      const email = user.email.toLowerCase();
      const studentId = user.studentId?.toLowerCase() || '';
      
      return name.includes(searchLower) || 
             email.includes(searchLower) ||
             studentId.includes(searchLower);
    });
  }, [userss, searchTerm]);


  const {
    items: paginatedUsers,
    totalPages,
    totalItems,
    hasNextPage,
    hasPreviousPage,
  } = usePagination({
    items: filteredUsers,
    itemsPerPage: 10,
    currentPage,
    sortByDate: (user) => user.createdAt,
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);
    return (
       <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
       
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          {onAdd && (
            
            <>
            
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
                  <span className="hidden sm:inline">{isUploading ? "Uploading..." : "Import Excel"}</span>
                  <span className="sm:hidden">{isUploading ? "Uploading..." : "Import"}</span>
                </Button>
              </div>


              {userss.length > 0 && ( 
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full sm:w-auto">
                      <Trash2 className="mr-2 h-4 w-4" />
                      <span className="hidden sm:inline">Delete All Users ({userss.length})</span>
                      <span className="sm:hidden">Delete All ({userss.length})</span>
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete all <strong>{userss.length}</strong> users from the system.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                      <AlertDialogCancel className="w-full sm:w-auto">Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDeleteAll} className="w-full sm:w-auto">
                        Delete All {userss.length} Users
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}


              {/* Add User Button */}
              <Button onClick={handleOpenAddDialog} className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">{t("Add User")}</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search by name, email, or student ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Results Count */}
      {(searchTerm || totalPages > 1) && (
        <div className="mb-4 text-sm text-muted-foreground">
          {searchTerm && totalItems !== users.length
            ? `${totalItems} of ${users.length} users for "${searchTerm}"`
            : `${totalItems} total users`
          }
          {totalPages > 1 && (
            <span className="ml-2">
              (Page {currentPage} of {totalPages})
            </span>
          )}
        </div>
      )}
      
      {/* Table with responsive scroll */}
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">{t("Name")}</TableHead>
              <TableHead className="min-w-[200px]">{t("Email")}</TableHead>
              <TableHead className="min-w-[100px]">{t("Role")}</TableHead>
              <TableHead className="min-w-[120px]">{t("StudentId")}</TableHead>
              <TableHead className="min-w-[120px]">{t("CreatedAt")}</TableHead>
              {(onUpdate || onDelete) && (
                <TableHead className="text-right min-w-[120px]">{t("Actions")}</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <TableRow key={user._id}>
                  <TableCell className="font-medium">
                    <HoverCard>
                      <HoverCardTrigger asChild>
                        <div className="flex items-center cursor-pointer">
                          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center mr-2 flex-shrink-0">
                            <UserIcon className="h-4 w-4" />
                          </div>
                          <span className="truncate">{user.name}</span>
                        </div>
                      </HoverCardTrigger>
                      <HoverCardContent className="w-80">
                        <div className="flex justify-between space-x-4">
                          <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                            <UserIcon className="h-6 w-6" />
                          </div>
                          <div className="space-y-1 flex-1 min-w-0">
                            <h4 className="text-sm font-semibold truncate">{user.name}</h4>
                            <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                            <div className="flex items-center pt-1">
                              <Badge variant={user.role === 'admin' ? 'default' : 'outline'}>
                                {user.role === 'admin' ? t("user.admin") : t("user.student")}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </HoverCardContent>
                    </HoverCard>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={user.role === 'admin' ? 'default' : 'outline'}>
                      {user.role === 'admin' ? t("user.admin") : t("user.student")}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.studentId || "-"}</TableCell>
                  <TableCell>{user.createdAt}</TableCell>
                  {(onUpdate || onDelete) && (
                    <TableCell className="text-right space-x-1 sm:space-x-2">
                      {onUpdate && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleOpenEditDialog(user)}
                          className="p-2 sm:px-3"
                        >
                          <Edit className="h-4 w-4" />
                          <span className="sr-only">{t("common.edit")}</span>
                        </Button>
                      )}
                      {onDelete && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleDeleteUser(user._id)}
                          className="p-2 sm:px-3"
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                          <span className="sr-only">{t("common.delete")}</span>
                        </Button>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-4">
                  {searchTerm 
                    ? `No users found matching "${searchTerm}"`
                    : "No users available"
                  }
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center mb-60">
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
      
      {/* Add User Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("Add User")}</DialogTitle>
            {/* <DialogDescription>{t("addUserDesc")}</DialogDescription> */}
          </DialogHeader>
          
          <Form {...addForm}>
            <form onSubmit={addForm.handleSubmit(handleAddUser)} className="space-y-4">
              <FormField
                control={addForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Name")}</FormLabel>
                    <FormControl>
                      <Input {...field} required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={addForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Email")}</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        {...field} 
                        required 
                        placeholder="user@example.com"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={addForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Password")}</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        {...field} 
                        required 
                        placeholder="********"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={addForm.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Role")}</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("admin.selectRole")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="student">{t("Student")}</SelectItem>
                        <SelectItem value="admin">{t("Admin")}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={addForm.control}
                name="studentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("StudentId")}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    {/* <FormDescription>
                      {t("admin.studentIdDesc")}
                    </FormDescription> */}
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <DialogFooter className="flex-col sm:flex-row gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsAddDialogOpen(false)}
                  className="w-full sm:w-auto"
                >
                  {t("Cancel")}
                </Button>
                <Button type="submit" className="w-full sm:w-auto">
                  {t("Save")}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      
      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("Edit User")}</DialogTitle>
            {/* <DialogDescription>{t("admin.editUserDesc")}</DialogDescription> */}
          </DialogHeader>
          
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(handleUpdateUser)} className="space-y-4">
              <FormField
                control={editForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Name")}</FormLabel>
                    <FormControl>
                      <Input {...field} required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={editForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Email")}</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        {...field} 
                        required 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={editForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Password")}</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        {...field} 
                        required 
                        placeholder="********"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={editForm.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Role")}</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("admin.selectRole")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="student">{t("Student")}</SelectItem>
                        <SelectItem value="admin">{t("Admin")}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={editForm.control}
                name="studentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("StudentId")}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    {/* <FormDescription>
                      {t("admin.studentIdDesc")}
                    </FormDescription> */}
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <DialogFooter className="flex-col sm:flex-row gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsEditDialogOpen(false)}
                  className="w-full sm:w-auto"
                >
                  {t("Cancel")}
                </Button>
                <Button type="submit" className="w-full sm:w-auto">
                  {t("Save")}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>    );
  }
