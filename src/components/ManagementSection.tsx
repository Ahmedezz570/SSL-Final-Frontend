
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Linkedin, Mail, User, Users, Building } from "lucide-react";

export default function ManagementSection() {
  const departmentInfo = {
    name: "Space System Technology Laboratory",
    university: "Cairo University",
    department: "Aerospace Engineering Faculty",
    established: "2020",
    linkedinUrl: "https://linkedin.com/company/sst-lab-cairo-university"
  };

const admins = [
  {
    id: "1",
    name: "Ayman Kassem",
    title: "Doctor",
    roleCategory: "head",
    email: "ayman.kassem@cu.edu.eg",
    linkedinUrl: "https://www.linkedin.com/in/ayman-kassem-5361691a/",
    avatar: "/images/avatars/ayman.jpg"
  },
  {
    id: "2",
    name: "Deyaa El-Hag Nabil",
    title: "Doctor",
    roleCategory: "head",
    email: "deyaa@cu.edu.eg",
    linkedinUrl: "https://linkedin.com/in/deyaa-nabil",
    avatar: "/images/avatars/deyaa.jpg"
  },
  {
    id: "3",
    name: "Ahmed Mostafa",
    title: "Research Assistant",
    roleCategory: "ra",
    email: "ahmed.mostafa@cu.edu.eg",
    linkedinUrl: "https://linkedin.com/in/ahmedmostafa",
    avatar: "/images/avatars/ahmed.jpg"
  },
  {
    id: "4",
    name: "Nourhan Osama",
    title: "Research Assistant",
    roleCategory: "ra",
    department: "Electrical Engineering",
    email: "nourhan@cu.edu.eg",
    linkedinUrl: "https://linkedin.com/in/nourhanosama",
    avatar: "/images/avatars/nourhan.jpg"
  },
  {
    id: "5",
    name: "Mohamed Hossam",
    title: "Research Assistant",
    roleCategory: "ra",
    email: "mohamed.hossam@cu.edu.eg",
    linkedinUrl: "https://linkedin.com/in/mohamedhossam",
    avatar: "/images/avatars/mohamed.jpg"
  },
  {
  id: "6",
  name: "Mariam Kamal",
  title: "Lab Coordinator",
  roleCategory: "admin",
  email: "mariam.kamal@cu.edu.eg",
  linkedinUrl: "https://linkedin.com/in/mariamkamal",
  avatar: "/images/avatars/mariam.jpg"
},
  {
  id: "7",
  name: " Kamal",
  title: "Lab Coordinator",
  roleCategory: "admin",
  email: "mariam.kamal@cu.edu.eg",
  linkedinUrl: "https://linkedin.com/in/mariamkamal",
  avatar: "/images/avatars/mariam.jpg"
},
  {
  id: "8",
  name: " Kamal",
  title: "Lab Coordinator",
  roleCategory: "admin",
  email: "mariam.kamal@cu.edu.eg",
  linkedinUrl: "https://linkedin.com/in/mariamkamal",
  avatar: "/images/avatars/mariam.jpg"
},
  {
  id: "9",
  name: " Kamal",
  title: "Lab Coordinator",
  roleCategory: "admin", 
  email: "mariam.kamal@cu.edu.eg",
  linkedinUrl: "https://linkedin.com/in/mariamkamal",
  avatar: "/images/avatars/mariam.jpg"
},

{
id: "10",
name: " Kamal",
title: "Lab Coordinator",
roleCategory: "admin", 
email: "mariam.kamal@cu.edu.eg",
linkedinUrl: "https://linkedin.com/in/mariamkamal",
avatar: "/images/avatars/mariam.jpg"
},
{
id: "11",
name: " Kamal",
title: "Lab Coordinator",
roleCategory: "admin", 
email: "mariam.kamal@cu.edu.eg",
linkedinUrl: "https://linkedin.com/in/mariamkamal",
avatar: "/images/avatars/mariam.jpg"
},
];
function AdminCard({ admin }) {
  return (
    <Card className="w-[270px] h-[320px] hover:shadow-lg transition-shadow mx-auto">
      <CardHeader className="flex flex-col items-center text-center">
        <Avatar className="h-28 w-28 mb-4 rounded-full border-4 border-white shadow-md">
          <AvatarImage src={admin.avatar} alt={admin.name} className="object-cover" />
          <AvatarFallback>{admin.name[0]}</AvatarFallback>
        </Avatar>
        <CardTitle className="text-lg font-semibold">{admin.name}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col items-center text-center gap-2">
        {/* <span className="text-sm text-muted-foreground">{admin.title}</span> */}
        {/* <span className="text-sm text-muted-foreground">{admin.department}</span> */}

        <Button 
          variant="outline" 
          size="sm"
          className="border-blue-500 text-blue-500 hover:bg-blue-50 mt-2"
          onClick={() => window.open(admin.linkedinUrl, '_blank')}
        >
          <Linkedin className="h-4 w-4 mr-1" />
          LinkedIn
        </Button>
      </CardContent>
    </Card>
  );
}


  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="mb-8">
  <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
    <Users className="h-6 w-6" />
    Lab Administration
  </h3>

  {/* Lab Heads */}
  <h4 className="text-xl font-semibold mb-4">Doctors</h4>
 <div className="flex flex-wrap justify-center gap-6 mb-10">

    {admins
      .filter((admin) => admin.roleCategory === "head")
      .map((admin) => <AdminCard key={admin.id} admin={admin} />)}
  </div>

  {/* Research Assistants */}
  <h4 className="text-xl font-semibold mb-4">Research Assistants</h4>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
    {admins
      .filter((admin) => admin.roleCategory === "ra")
      .map((admin) => <AdminCard key={admin.id} admin={admin} />)}
  </div>

  {/* Other Admins - optional */}
  <h4 className="text-xl font-semibold mb-4"> Lab Heads</h4>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">

  {admins
    .filter((admin) => admin.roleCategory === "admin")
    .map((admin) => <AdminCard key={admin.id} admin={admin} />)}
</div>


</div>
      </div>
    </section>
  );
}
