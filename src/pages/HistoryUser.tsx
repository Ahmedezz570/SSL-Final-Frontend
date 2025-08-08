import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Layout from "@/components/Layout";
import UserHistory from "@/components/UserHistory";

export default function HistoryUser() {
  const { user } = useAuth();
  const { t } = useLanguage();

  if (!user) {
    return (
      <Layout isAuthenticated={false}>
        <div className="flex items-center justify-center h-64">
          <p>{t("auth.pleaseLogin")}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout 
      isAuthenticated={true}
      userRole={user.role}
      userName={user.name}
    >
      <div className="space-y-6">
        {/* <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">
            {t("profile.title")}
          </h1>
          <p className="text-muted-foreground">
            Manage your profile information and view your activity history.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              {t("profile.personalInfo")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{t("user.name")}</p>
                  <p className="text-sm text-muted-foreground">{user.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{t("user.email")}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <IdCard className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{t("user.role")}</p>
                  <Badge variant={user.role === 'admin' ? 'default' : 'outline'}>
                    {user.role === 'admin' ? t("user.admin") : t("user.student")}
                  </Badge>
                </div>
              </div>
              
              {user.studentId && (
                <div className="flex items-center gap-3">
                  <IdCard className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{t("user.studentId")}</p>
                    <p className="text-sm text-muted-foreground">{user.studentId}</p>
                  </div>
                </div>
              )}
              
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{t("user.createdAt")}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card> */}

        <UserHistory />
      </div>
    </Layout>
  );
}
