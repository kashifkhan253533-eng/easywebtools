import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ROUTE_PATHS } from "./lib/index";
import { Layout } from "./components/Layout";

import Home from "./pages/Home";
import Tools from "./pages/Tools";
import WordCounter from "./pages/WordCounter";
import PasswordGenerator from "./pages/PasswordGenerator";
import ImageConverter from "./pages/ImageConverter";
import BMICalculator from "./pages/BMICalculator";
import LoanCalculator from "./pages/LoanCalculator";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path={ROUTE_PATHS.HOME} element={<Home />} />
              <Route path={ROUTE_PATHS.TOOLS} element={<Tools />} />
              <Route path={ROUTE_PATHS.WORD_COUNTER} element={<WordCounter />} />
              <Route
                path={ROUTE_PATHS.PASSWORD_GENERATOR}
                element={<PasswordGenerator />}
              />
              <Route
                path={ROUTE_PATHS.IMAGE_CONVERTER}
                element={<ImageConverter />}
              />
              <Route path={ROUTE_PATHS.BMI_CALCULATOR} element={<BMICalculator />} />
              <Route
                path={ROUTE_PATHS.LOAN_CALCULATOR}
                element={<LoanCalculator />}
              />
              <Route path={ROUTE_PATHS.BLOG} element={<Blog />} />
              <Route path={ROUTE_PATHS.BLOG_POST} element={<BlogPost />} />
              <Route path={ROUTE_PATHS.ABOUT} element={<About />} />
              <Route path={ROUTE_PATHS.CONTACT} element={<Contact />} />
              <Route path={ROUTE_PATHS.PRIVACY} element={<Privacy />} />
              <Route path={ROUTE_PATHS.TERMS} element={<Terms />} />
              <Route
                path="*"
                element={
                  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                    <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
                    <p className="text-muted-foreground mb-8">
                      The page you are looking for doesn't exist or has been moved.
                    </p>
                    <a
                      href="/"
                      className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
                    >
                      Back to Home
                    </a>
                  </div>
                }
              />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
