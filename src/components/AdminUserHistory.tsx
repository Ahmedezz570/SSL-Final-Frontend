import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AllUsers } from "@/API/Users";
import UserHistory from "./UserHistory";
import { Input } from "@/components/ui/input";
import { Users } from "@/data/dummyData";
import { Button } from "@/components/ui/button";

export default function AdminUserHistory() {
  const { t } = useLanguage();

  const [users, setUsers] = useState<Users[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const usersPerPage = 3;

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const usersData = await AllUsers();
        const students = usersData.filter((user) => user.role === "student");
        setUsers(students);
        console.log(students);
      } catch (error) {
        console.log(error.message);
      }
    };

    loadUsers();
  }, []);

  //  Apply search
 // Apply search only if query exists
const filteredUsers =
  searchQuery.trim() === ""
    ? []
    : users.filter((user) =>
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
      );


  // 📦 Pagination logic
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);

  return (
    <div className="space-y-6">
      <Input
        type="text"
        placeholder={t("Search User")}
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setCurrentPage(1); 
        }}
        className="w-full"
      />

      {/*  Display current page users */}
      {currentUsers.map((user) => ( 
        <div key={user._id} className="mb-60">
          <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-xs">{user.name.charAt(0)}</span>
            </div>
            {user.name}
          </h3>
          <UserHistory userId={user._id} />
        </div>
      ))}

      {/*  Pagination buttons */}
      <div className="flex justify-between items-center  mb-60">
        <Button
          variant="outline"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          {t("Previous")}
        </Button>

        <span className="text-sm">
          {t("Page")} {currentPage} {t("of")} {totalPages}
        </span>

        <Button
          variant="outline"
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          {t("Next")}
        </Button>
      </div>
    </div>
  );
}
