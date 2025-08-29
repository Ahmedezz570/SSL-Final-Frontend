import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Info, History } from "lucide-react";
import About from "./About";
import Footer from "./Footer";
import Events from "@/components/Events";
import { useAuth } from "@/contexts/AuthContext";
export default function Index() {
  const { t } = useLanguage();
  const user = useAuth();
  const navigate = useNavigate();

  console.log("User in Index:", user);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            {/* Text Content */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {t("app.title")}
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Access and manage SST Lab equipments rentals for project and research at Aerospace department
              </p>

             
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
              
                {!user?.user && (
  <Button onClick={() => navigate("/login")} variant="outline" size="lg">
                  {t("auth.login")}
                </Button>
)}

                
                <Button onClick={() => navigate("/how-to-use")} variant="outline" size="lg">
                  <Info className="mr-2 h-4 w-4" />
                  How to Use
                </Button>
                {/* <Button onClick={() => navigate("/materials")} variant="outline" size="lg">
                  <Info className="mr-2 h-4 w-4" />
                  Marerial
                </Button> */}
                <Button onClick={() => navigate("/history-lab")} variant="outline" size="lg">
                  <History className="mr-2 h-4 w-4" />
                  History
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-[4/3] rounded-lg overflow-hidden bg-muted animate-float">
                <img src="/LOGOO.png" alt="Hero" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Events />
      <About />
      <Footer />
    </Layout>
  );
}
