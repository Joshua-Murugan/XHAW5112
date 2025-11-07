import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import SixMonthCourses from "./pages/SixMonthCourses";
import SixWeekCourses from "./pages/SixWeekCourses";
import CourseDetail from "./pages/CourseDetail";
import CalculateFees from "./pages/CalculateFees";
import Contact from "./pages/Contact";
import Invoice from "./pages/Invoice";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/six-month-courses" element={<SixMonthCourses />} />
            <Route path="/six-week-courses" element={<SixWeekCourses />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/calculate-fees" element={<CalculateFees />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
