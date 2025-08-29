import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";

interface Achievement {
  title: string;
  description: string;
  details?: string;
  image?: string;
}

interface HistoryItem {
  year: string;
  title: string;
  description: string;
  achievements: Achievement[];
  images: string[];
}

const historyData: HistoryItem[] = [
  {
    year: "2025",
    title: "Recent Achievements",
    description: "Our latest accomplishments in robotics competitions",
    achievements: [
      {
        title: "RRRC",
        description: "Held the Regional Robotics Research Conference",
        details: "Successfully organized and hosted the Regional Robotics Research Conference, bringing together researchers and students from across the region to showcase cutting-edge robotics innovations.",
        images: ["/placeholder.svg", "/placeholder.svg", "/Sky Dog.png"]
      },
      {
        title: "3rd place in ICMTC",
        description: "International Competition for Mechatronics Technology",
        details: "Achieved third place in the prestigious International Competition for Mechatronics Technology, demonstrating our advanced mechatronics capabilities.",
        image: "/placeholder.svg"
      }
    ],
    images: ["/placeholder.svg", "/placeholder.svg"]
  },
  {
    year: "2024",
    title: "Youth Leadership",
    description: "Engaging with the next generation of robotics enthusiasts",
    achievements: [
      {
        title: "YLF Participation",
        description: "Participated in the Youth Leadership Forum",
        details: "Active participation in the Youth Leadership Forum, mentoring young students and sharing our expertise in robotics and space technology.",
        image: "/placeholder.svg"
      }
    ],
    images: ["/placeholder.svg"]
  },
  {
    year: "2023",
    title: "Innovation Year",
    description: "A year of breakthrough projects and international participation",
    achievements: [
      {
        title: "LCTP2",
        description: "Launched Campus Technology Program Phase 2",
        details: "Successfully held the second phase of our Laboratory Campus Technology Program, expanding our research capabilities and student involvement.",
        image: "/placeholder.svg"
      },
      {
        title: "YLF Participation",
        description: "Youth Leadership Forum engagement",
        details: "Continued our commitment to youth education through active participation in the Youth Leadership Forum.",
        image: "/placeholder.svg"
      },
      {
        title: "Rover Flying Quadcopter",
        description: "Developed hybrid rover-drone technology",
        details: "Pioneered the development of a revolutionary hybrid system combining rover and quadcopter capabilities for enhanced terrain exploration.",
        image: "/placeholder.svg"
      },
      {
        title: "6 Wheel Space Rover",
        description: "Advanced space exploration vehicle",
        details: "Designed and built a sophisticated 6-wheel space rover with advanced navigation and sample collection capabilities.",
        image: "/placeholder.svg"
      }
    ],
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"]
  },
  {
    year: "2022",
    title: "Program Launch",
    description: "Initiating new educational programs",
    achievements: [
      {
        title: "LCTP1",
        description: "Held the first Laboratory Campus Technology Program",
        details: "Launched our flagship Laboratory Campus Technology Program, establishing a foundation for hands-on robotics education and research.",
        image: "/placeholder.svg"
      }
    ],
    images: ["/placeholder.svg"]
  },
  {
    year: "2021",
    title: "Space Technology",
    description: "Advancing satellite technology research",
    achievements: [
      {
        title: "EgSA Cube-sat",
        description: "Hosted the Egyptian Space Agency cube satellite project",
        details: "Successfully hosted and contributed to the Egyptian Space Agency's cube satellite project 'Space Keys', marking our entry into professional space technology development.",
        image: "/placeholder.svg"
      }
    ],
    images: ["/placeholder.svg", "/placeholder.svg"]
  },
  {
    year: "2014-2019",
    title: "Growth Period",
    description: "Extensive international competition participation",
    achievements: [
      {
        title: "ARLISS Competitions",
        description: "Multiple years of ARLISS participation",
        details: "Participated in the A Rocket Launch for International Student Satellites competition in 2014, 2015, 2016, and 2019, gaining invaluable experience in satellite technology.",
        image: "/placeholder.svg"
      },
      {
        title: "Campus Technology Programs",
        description: "CPT6 through CPT10 development",
        details: "Continuously evolved our Campus Technology Programs from CPT6 to CPT10, each iteration bringing new innovations and learning opportunities.",
        image: "/placeholder.svg"
      },
      {
        title: "Mars Rover Project",
        description: "2018/2019 Mars simulation rover",
        details: "Developed advanced Mars exploration rover prototypes in 2018 and 2019, focusing on autonomous navigation and scientific instrument deployment.",
        image: "/placeholder.svg"
      },
      {
        title: "CUSACT-1",
        description: "Cairo University satellite project",
        details: "Contributed to the Cairo University Small Satellite Program, developing our first university-level satellite technology.",
        image: "/placeholder.svg"
      },
      {
        title: "Cairo Sat",
        description: "Cube satellite development",
        details: "Participated in the development of Cairo Sat, a cube satellite project that advanced our understanding of miniaturized space technology.",
        image: "/placeholder.svg"
      }
    ],
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"]
  }
];

// Simplified data for remaining years
const remainingYears = [
  {
    year: "2015",
    title: "International Recognition",
    description: "Gaining global attention in robotics",
    achievements: [
      { title: "ARLISS", description: "Participated in ARLISS competition", images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"]},
      { title: "MIC", description: "Participated in Mechatronics Innovation Challenge", image: "/placeholder.svg" }
    ],
    images: ["/placeholder.svg"]
  },
  {
    year: "2014",
    title: "Breakthrough Year",
    description: "Establishing international presence",
    achievements: [
      { title: "UNISEC Egypt", description: "Represented UNISEC in Egypt", image: "/placeholder.svg" },
      { title: "ARLISS", description: "First ARLISS participation", image: "/placeholder.svg" },
      { title: "CTP4", description: "Campus Technology Program 4", image: "/placeholder.svg" },
      { title: "University Rover Challenge", description: "9th place in University Rover Challenge, USA", image: "/placeholder.svg" }
    ],
    images: ["/placeholder.svg", "/placeholder.svg"]
  },
  {
    year: "2013",
    title: "International Competition",
    description: "First major international recognition",
    achievements: [
      { title: "CTP3", description: "Campus Technology Program 3", image: "/placeholder.svg" },
      { title: "Iran CanSat", description: "7th Place in Iran CanSat International Competition", image: "/placeholder.svg" }
    ],
    images: ["/placeholder.svg"]
  },
  {
    year: "2012",
    title: "Program Development",
    description: "Continuing technology program expansion",
    achievements: [
      { title: "CTP2", description: "Campus Technology Program 2", image: "/placeholder.svg" }
    ],
    images: ["/placeholder.svg"]
  },
  {
    year: "2011",
    title: "Foundation",
    description: "The beginning of our journey",
    achievements: [
      { title: "SSTL Establishment", description: "Establishment of Space Systems Technology Laboratory", image: "/placeholder.svg" },
      { title: "CTP1", description: "First Campus Technology Program", image: "/placeholder.svg" }
    ],
    images: ["/placeholder.svg", "/placeholder.svg"]
  }
];

const allHistoryData = [...historyData, ...remainingYears];

const TimelineItem = ({ item, index }: { item: HistoryItem; index: number }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
const achievementImages = selectedAchievement
  ? selectedAchievement.images && selectedAchievement.images.length > 0
    ? selectedAchievement.images
    : selectedAchievement.image
      ? [selectedAchievement.image]
      : []
  : [];
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % achievementImages.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + achievementImages.length) % achievementImages.length);
  };

  return (
   
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative flex items-start mb-16"
    >
      {/* Year marker */}
      <div className="flex-shrink-0 w-16 sm:w-20 md:w-24 text-right pr-4 sm:pr-6 md:pr-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
          className="text-sm sm:text-base md:text-lg font-bold text-primary bg-background px-2 sm:px-3 py-1 sm:py-2 rounded-lg border-2 border-primary"
        >
          {item.year}
        </motion.div>
      </div>

      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 + 0.3 }}
        className="absolute left-16 sm:left-20 md:left-24 w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded-full -translate-x-1/2 mt-2 sm:mt-3 border-2 sm:border-4 border-background shadow-lg"
      />

      {/* Content Layout: Title/Description left, Images right */}
      <div className="flex-1 ml-8 sm:ml-10 md:ml-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Text Content - Left Side (takes 2/3 width on desktop) */}
        <motion.div
          className="md:col-span-2 order-1"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
        >
          <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary">
            <CardContent className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-4">{item.description}</p>
              
              <div className="space-y-3">
                {item.achievements.map((achievement, achievementIndex) => (
                  <motion.div
                    key={achievementIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.6 + achievementIndex * 0.1 }}
                  >
                    <Dialog>
                      <DialogTrigger asChild>
                        <div 
                          className="flex items-start cursor-pointer group hover:bg-muted/50 p-3 rounded-lg transition-all duration-200"
                          onClick={() => setSelectedAchievement(achievement)}
                        >
                          <span className="text-primary mr-3 mt-1 text-lg group-hover:scale-125 transition-transform">•</span>
                          <div>
                            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {achievement.title}
                            </h4>
                            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                              {achievement.description}
                            </p>
                          </div>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold text-primary">
                            {item.title} - {item.year}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6">
                          {/* Image Slider */}
                          {achievementImages.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3 }}
                              className="relative w-full h-80 bg-muted rounded-lg overflow-hidden"
                            >
                              <motion.img 
                                key={currentImageIndex}
                                src={achievementImages[currentImageIndex]} 
                                alt={`${item.title} - Image ${currentImageIndex + 1}`}
                                className="w-full h-full object-contain"
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.3 }}
                              />
                              
                              {/* Navigation buttons */}
                              {achievementImages.length > 1 && (
                                <>
                                  <Button
                                    variant="secondary"
                                    size="icon"
                                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
                                    onClick={prevImage}
                                  >
                                    <ChevronLeft className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="secondary"
                                    size="icon"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
                                    onClick={nextImage}
                                  >
                                    <ChevronRight className="h-4 w-4" />
                                  </Button>
                                  
                                  {/* Image indicators */}
                                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                                    {achievementImages.map((_, index) => (
                                      <button
                                        key={index}
                                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                                          index === currentImageIndex 
                                            ? 'bg-primary' 
                                            : 'bg-background/60'
                                        }`}
                                        onClick={() => setCurrentImageIndex(index)}
                                      />
                                    ))}
                                  </div>
                                </>
                              )}
                            </motion.div>
                          )}
                          
                          {/* Description */}
                          <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-muted-foreground leading-relaxed"
                          >
                            {item.description}
                          </motion.p>
                          
                          {/* Achievements List */}
                          {/* <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="space-y-4"
                          >
                            <h4 className="text-lg font-semibold text-foreground">Key Achievements:</h4>
                            <div className="grid gap-3">
                              {item.achievements.map((ach, achIndex) => (
                                <motion.div
                                  key={achIndex}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.3, delay: 0.3 + achIndex * 0.1 }}
                                  className="p-4 bg-muted/50 rounded-lg"
                                >
                                  <h5 className="font-semibold text-primary mb-2">{ach.title}</h5>
                                  <p className="text-sm text-muted-foreground mb-2">{ach.description}</p>
                                  {ach.details && (
                                    <p className="text-xs text-muted-foreground">{ach.details}</p>
                                  )}
                                </motion.div>
                              ))}
                            </div>
                          </motion.div> */}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Images - Right Side (takes 1/3 width on desktop) */}
        <motion.div
          className="md:col-span-1 order-2 space-y-2 sm:space-y-3"
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
        >
          {item.images.map((image, imageIndex) => (
            <motion.div
              key={imageIndex}
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.8, rotate: -5 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1 + 0.7 + imageIndex * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05, 
                rotate: imageIndex % 2 === 0 ? 2 : -2,
                transition: { duration: 0.2 }
              }}
              className="relative group cursor-pointer"
            >
              <div className="aspect-video bg-muted rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={image} 
                  alt={`${item.title} - Image ${imageIndex + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-xl border-2 border-primary/0 group-hover:border-primary/30 transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

const HistoryTimeline = () => {
  const { user } = useAuth();

  return (
    <Layout
      isAuthenticated={!!user} // هيبقى true لو فيه user و false لو مفيش
      userName={user?.name}
      userRole={user?.role}
    >
      <div className="w-full max-w-7xl mx-auto p-4 sm:p-6">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-16 sm:left-20 md:left-24 top-0 bottom-0 w-0.5 sm:w-1 bg-gradient-to-b from-primary via-primary/50 to-primary rounded-full shadow-lg"></div>

          {allHistoryData.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </Layout>
  );
};


export default HistoryTimeline;