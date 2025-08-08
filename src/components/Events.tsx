import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Events() {
  const [allEvents, setAllEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecentEvents = async () => {
      try {
        const res = await fetch("https://final-test-murex.vercel.app/api/events/all");
        const data = await res.json();
        setAllEvents(data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    fetchRecentEvents();
  }, []);

  const getEventTypeBadgeColor = (type: string) => {
    switch (type) {
      case "competition":
        return "bg-purple-500";
      case "update":
        return "bg-blue-500";
      case "workshop":
        return "bg-green-500";
      case "announcement":
        return "bg-orange-500";
      case "tranning":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleEventClick = (eventId: string) => {
    navigate(`/events/${eventId}`);
  };

  return (
   
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-16">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20">
                ✨ Latest Events
              </div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
                Stay Updated
              </h2>
              <p className="max-w-3xl text-lg text-muted-foreground leading-relaxed">
                Discover upcoming competitions, workshops, and lab updates. Join our community and never miss an important event.
              </p>
            </div>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {[...allEvents].reverse().map((event) => (
              <Card
                key={event._id}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hover:scale-[1.02] hover:-translate-y-1"
                onClick={() => handleEventClick(event._id)}
              >
                <div className="relative h-564 overflow-hidden">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <Badge
                    className={`absolute top-4 right-4 ${getEventTypeBadgeColor(event.type)} text-white border-0 shadow-lg transition-all duration-300`}
                  >
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </Badge>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="line-clamp-2 text-xl font-bold group-hover:text-primary transition-colors duration-300">
                    {event.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-1 text-base leading-relaxed">
                    {event.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      <Calendar className="mr-3 h-4 w-4 text-primary" />
                      <span className="font-medium">{formatDate(event.date)}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">Learn More</span>
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
  );
}
