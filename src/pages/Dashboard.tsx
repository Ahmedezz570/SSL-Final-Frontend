import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Layout from "@/components/Layout";
import {  Equipment, RentalRequest } from "@/data/dummyData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {  ListFilter } from "lucide-react";
import ToolCard from "@/pages/ToolCard";

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();

 

  const [recentTools, setRecentTools] = useState([]);
  const [userRequests, setUserRequests] = useState<RentalRequest[]>([]);
  const [availableCount, setAvailableCount] = useState(0);
  const [rentedCount, setRentedCount] = useState(0);
  const [maintenanceCount, setMaintenanceCount] = useState(0);
  const [pendingRequests, setPendingRequests] = useState(0);
  const [loadingRecent, setLoadingRecent] = useState(true);


  useEffect(() => {
    if (recentTools.length > 0) {
      const available = recentTools.filter(item => item.status === "available").length;
      const rented = recentTools.filter(item => item.status === "rented").length;
      const maintenance = recentTools.filter(item => item.status === "maintenance").length;

      setAvailableCount(available);
      setRentedCount(rented);
      setMaintenanceCount(maintenance);
    }
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const toolsRes = await fetch("https://final-test-murex.vercel.app/api/alltools");
        const toolsData = await toolsRes.json();
        setRecentTools(toolsData);

        const requestsRes = await fetch("https://final-test-murex.vercel.app/api/rent/requests");
        const requestsData = await requestsRes.json();

        if (user) {
          if (user.role === "student") {
            const userReqs = requestsData.filter((req: RentalRequest) => req.userId === user.id);
            setUserRequests(userReqs);

          } else if (user.role === "admin") {
            const pending = requestsData.filter((req: RentalRequest) => req.status === "pending").length;
            setPendingRequests(pending);
          }
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoadingRecent(false);
      }
    };

    fetchData();
  }, [user]);


  const popularCategories = [
    { name: "Control", count: recentTools.filter(t => t.category === "Control").length },
    { name: "PCB", count: recentTools.filter(t => t.category === "PCB").length },
    { name: "Structure", count: recentTools.filter(t => t.category === "Structure").length },
  ].sort((a, b) => b.count - a.count);

  return (
    <Layout isAuthenticated={true} userRole={user?.role} userName={user?.name}>
      <div className="mb-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {user?.role === "admin" && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>{t("equipment.title")}</CardTitle>
              <CardDescription>{t("equipment.status")}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <div className="h-3 w-3 rounded-full bg-green-500 mr-2" />
                      <span>{t("equipment.available")}</span>
                    </div>
                    <span>{availableCount} / {recentTools.length}</span>
                  </div>
                  <Progress value={(availableCount / recentTools.length) * 100} className="h-2 bg-muted" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <div className="h-3 w-3 rounded-full bg-orange-500 mr-2" />
                      <span>{t("equipment.rented")}</span>
                    </div>
                    <span>{rentedCount} / {recentTools.length}</span>
                  </div>
                  <Progress value={(rentedCount / recentTools.length) * 100} className="h-2 bg-muted" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <div className="h-3 w-3 rounded-full bg-red-500 mr-2" />
                      <span>{t("equipment.maintenance")}</span>
                    </div>
                    <span>{maintenanceCount} / {recentTools.length}</span>
                  </div>
                  <Progress value={(maintenanceCount / recentTools.length) * 100} className="h-2 bg-muted" />
                </div>

              </div>
            </CardContent>
          </Card>
        )}

        {user?.role === "student" && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>{t("requests.title")}</CardTitle>
              <CardDescription>{t("requests.status")}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-md">
                  <span>{t("requests.approved")}</span>
                  <Badge className="bg-green-500">
                    {userRequests.filter(req => req.status === "approved").length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-md">
                  <span>{t("requests.pending")}</span>
                  <Badge className="bg-orange-500">
                    {userRequests.filter(req => req.status === "pending").length}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {user?.role === "admin" && (
          <>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>{t("admin.requests")}</CardTitle>
                <CardDescription>{t("requests.pending")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{pendingRequests}</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {pendingRequests > 0
                    ? `${pendingRequests} ${t("requests.pending")}`
                    : "No pending requests"}
                </p>
              </CardContent>
            </Card>

            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Popular Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {popularCategories.map(category => (
                      <div key={category.name} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <ListFilter className="h-4 w-4 text-muted-foreground mr-2" />
                          <span>{category.name}</span>
                        </div>
                        <Badge variant="outline">{category.count} tools</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-60">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent Tools</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingRecent ? (
                <p>Loading recent tools...</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recentTools.slice(-6).reverse().map(tool => (
                    <ToolCard key={tool._id} tool={tool} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
