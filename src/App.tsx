import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import ScrollToTop from "@/components/ScrollToTop";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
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
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import BookSession from "./pages/BookSession";
import RegistrationForm from "./pages/RegistrationForm";
import GearWizard from "./pages/GearWizard";
import SuperbikeSchool from "./pages/SuperbikeSchool";
import Partners from "./pages/Partners";
import BecomePartner from "./pages/BecomePartner";
import SuccessStories from "./pages/SuccessStories";
import OneOnOneCoaching from "./pages/OneOnOneCoaching";
import CorporateTraining from "./pages/CorporateTraining";
import OpenTrackDays from "./pages/OpenTrackDays";
import PaymentPage from "./pages/PaymentPage";
import PaymentSuccess from "./pages/PaymentSuccess";
import BookingHistory from "./pages/BookingHistory";
import Profile from "./pages/Profile";
import RefundPolicy from "./pages/RefundPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import FirstRacingForm from "./pages/FirstRacingForm";
import FloatingCTA from "./components/FloatingCTA";
import FloatingPopup from "./components/FloatingPopup";
import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <FloatingCTA />
          <FloatingPopup />
          <ScrollToTop />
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
            <Route path="/partners" element={<Partners />} />
            <Route path="/become-a-partner" element={<BecomePartner />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/courses/street-riding-foundation" element={<StreetRidingFoundation />} />
            <Route path="/track-riding-training" element={<TrackRidingTraining />} />
            <Route path="/courses/superbike-school" element={<SuperbikeSchool />} />
            <Route path="/courses/one-on-one-coaching" element={<OneOnOneCoaching />} />
            <Route path="/courses/corporate-training" element={<CorporateTraining />} />
            <Route path="/courses/open-track-days" element={<OpenTrackDays />} />
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/book-session" element={<ProtectedRoute><BookSession /></ProtectedRoute>} />
            <Route path="/book-session/:eventId" element={<ProtectedRoute><RegistrationForm /></ProtectedRoute>} />
            <Route path="/book-session/:eventId/customize" element={<ProtectedRoute><GearWizard /></ProtectedRoute>} />
            <Route path="/book-session/:eventId/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
            <Route path="/payment-success" element={<ProtectedRoute><PaymentSuccess /></ProtectedRoute>} />
            <Route path="/booking-history" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/first-racing-form" element={<FirstRacingForm />} />
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
