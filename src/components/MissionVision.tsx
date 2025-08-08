import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Lightbulb, } from "lucide-react";
const MissionVision: React.FC = () => {
    return (
        <div >
             <section className="py-16">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-0 shadow-lg w-full min-h-[400px]">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/10">
                  <Target className="h-8 w-8 text-blue-500" />
                </div>
                <CardTitle className="text-5xl font-bold text-center">Our Mission</CardTitle>

              </CardHeader>
              <CardContent><p className="text-muted-foreground text-center text-xl leading-relaxed">
                  Our mission is to create a vibrant community where students can explore their intellectual curiosity, develop practical skills, and collaborate with peers to solve real world challenges. We aim to inspire innovation, critical thinking, and a lifelong passion for learning by providing opportunities for hands-on experimentation, research, and project-based learning. By fostering a supportive and inclusive environment, we empower students to reach their full potential and become well-rounded individuals prepared for the demands of the modern workforce.
                </p>
              </CardContent>
            </Card>

           <Card className="border-0 shadow-lg w-full min-h-[400px]">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10">
                  <Lightbulb className="h-8 w-8 text-purple-500" />
                </div>
                <CardTitle className="text-5xl font-bold text-center">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center text-xl leading-relaxed">
                  We envision a future where our students are at the forefront of technological advancement, driving innovation and shaping the world around them. We strive to create a legacy of excellence, where our graduates are sought-after by top employers for their technical expertise, problem-solving skills, and entrepreneurial spirit. By fostering a culture of collaboration, creativity, and continuous improvement, we will equip our students with the tools and knowledge they need to succeed in their academic and professional endeavors.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
        </div>
    );
};

export default MissionVision;