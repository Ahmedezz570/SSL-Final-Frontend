import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Layout from "@/components/Layout";
import AdminUserHistory from "@/components/AdminUserHistory";

export default function AdminUserHistoryPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  
  return (
    <Layout 
      isAuthenticated={true}
      userRole={user?.role}
      userName={user?.name}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          User History Management
        </h1>
        <p className="text-muted-foreground">
          View and manage user activity history across the system.
        </p>
      </div>
      
      <AdminUserHistory />
    </Layout>
  );
}