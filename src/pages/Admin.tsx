
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Layout from "@/components/Layout";
import { equipment, Equipment, Users, users } from "@/data/dummyData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdminEquipment from "@/components/AdminEquipment";
import AdminUsers from "@/components/AdminUsers";
import AdminEvents from "@/components/AdminEvents";
import { useToast } from "@/hooks/use-toast";
import { addUser, updateUser, deleteUser } from "@/API/Users";
export default function AdminPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
 const { toast } = useToast();

  const [equipmentList, setEquipmentList] = useState<Equipment[]>(equipment);
  const [usersList, setUsersList] = useState<Users[]>(users);
 
  
  const handleAddEquipment = (newEquipment: Equipment) => {
    
    const equipWithHistory: Equipment = {
      ...newEquipment,
      history: [
        {
          id: '1',
          userId: user?.id || '1',
          action: 'created',
          timestamp: new Date().toISOString(),
          notes: 'Equipment added to inventory'
        }
      ]
    };
    
    setEquipmentList(prev => [...prev, equipWithHistory]);
    
    // Update the global equipment array (in a real app, this would be an API call)
    equipment.push(equipWithHistory);
    
    toast({
      title: t("admin.equipmentAdded"),
      description: t("admin.equipmentAddedDesc"),
    });
  };
  
  const handleDeleteEquipment = (id: string) => {
    setEquipmentList(prev => prev.filter(item => item._id !== id));
    
    // Update the global equipment array (in a real app, this would be an API call)
    const index = equipment.findIndex(e => e._id === id);
    if (index !== -1) {
      equipment.splice(index, 1);
    }
    
    toast({
      title: t("admin.equipmentDeleted"),
      description: t("admin.equipmentDeletedDesc"),
    });
  };
  
  const handleUpdateEquipment = (updatedEquipment: Equipment) => {
    // Preserve the existing history
    const existingEquip = equipmentList.find(item => item._id === updatedEquipment._id);
    const history = existingEquip?.history || [];
    
    // Add history entry for update
    const newHistoryEntry = {
      id: `${history.length + 1}`,
      userId: user?.id || '1',
      action: 'maintenance' as const,
      timestamp: new Date().toISOString(),
      notes: 'Equipment updated'
    };
    
    const equipWithHistory = {
      ...updatedEquipment,
      history: [...history, newHistoryEntry]
    };
    
    setEquipmentList(prev => 
      prev.map(item => item._id === updatedEquipment._id ? equipWithHistory : item)
    );
    
    // Update the global equipment array (in a real app, this would be an API call)
    const index = equipment.findIndex(e => e._id === updatedEquipment._id);
    if (index !== -1) {
      equipment[index] = equipWithHistory;
    }
    
    toast({
      title: t("admin.equipmentUpdated"),
      description: t("admin.equipmentUpdatedDesc"),
    });
  };
  
  const handleAddUser = async (newUser) => {
  try {
    const createdUser = await addUser(newUser);
    createdUser.createdAt = new Date(createdUser.createdAt).toISOString().split("T")[0];

    setUsersList(prev => [...prev, createdUser]);

    toast({
      title: t("admin.userAdded"),
      description: t("admin.userAddedDesc"),
    });
  } catch (err) {
    toast({
      title: "Error",
      description: "Failed to add user",
      variant: "destructive",
    });
  }
};

const handleUpdateUser = async (updatedUser) => {
  try {
    const data = await updateUser(updatedUser._id, updatedUser);

    setUsersList(prev =>
      prev.map(item => item._id === data._id ? data : item)
    );

    toast({
      title: t("admin.userUpdated"),
      description: t("admin.userUpdatedDesc"),
    });
  } catch (err) {
    toast({
      title: "Error",
      description: "Failed to update user",
      variant: "destructive",
    });
  }
};

const handleDeleteUser = async (id) => {
  try {
    await deleteUser(id);

    setUsersList(prev => prev.filter(item => item._id !== id));

    toast({
      title: t("admin.userDeleted"),
      description: t("admin.userDeletedDesc"),
    });
  } catch (err) {
    toast({
      title: "Error",
      description: "Failed to delete user",
      variant: "destructive",
    });
  }
};

  
  return (
    <Layout 
      isAuthenticated={true}
      userRole={user?.role}
      userName={user?.name}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Admin Dashboard
        </h1>
      </div>
      
      <Tabs defaultValue="equipment" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="equipment">Equipments</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
        </TabsList>
        
        <TabsContent value="equipment">
          <AdminEquipment 
            equipment={equipmentList} 
            onAdd={handleAddEquipment}
            onDelete={handleDeleteEquipment}
            onUpdate={handleUpdateEquipment}
          />
        </TabsContent>
        
        <TabsContent value="users">
          <AdminUsers 
            users={usersList}
            onAdd={handleAddUser}
            onUpdate={handleUpdateUser}
            onDelete={handleDeleteUser}
          />
        </TabsContent>
        <TabsContent value="events">
          <AdminEvents />
        </TabsContent>
      </Tabs>
    </Layout>
  );
}
