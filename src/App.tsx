import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Gallery from "./pages/Gallery";
import Events from "./pages/Events";
import RacingTeam from "./pages/RacingTeam";
import Blog from "./pages/Blog";
import Testimonials from "./pages/Testimonials";
import Safety from "./pages/Safety";
import Resources from "./pages/Resources";
import EventDetail from "./pages/EventDetail";
import Partnership from "./pages/Partnership";
import StreetRidingFoundation from "./pages/StreetRidingFoundation";
import TrackRidingTraining from "./pages/TrackRidingTraining";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/events" element={<Events />} />
          <Route path="/racing-team" element={<RacingTeam />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/courses/street-riding-foundation" element={<StreetRidingFoundation />} />
          <Route path="/track-riding-training" element={<TrackRidingTraining />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
