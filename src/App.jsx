import { Routes, Route } from 'react-router-dom';
import LenisScroll from "./components/lenis-scroll";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import HeroSection from "./sections/hero-section";
import Features from "./sections/features";
import WorkflowSteps from "./sections/workflow-steps";
import Testimonials from "./sections/testimonials";
import PricingPlans from "./sections/pricing-plans";
import CallToAction from "./sections/call-to-action";
import ContactForm from "./sections/contact-form";
import Login from "./components/Login";
import GeneratePage from "./pages/generate"; 
import MyGenerationsPage from "./pages/my-generations";
import ProtectedRoute from "./components/ProtectedRoute";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import ScrollToTop from "./components/ScrollToTop";

function HomePage() {
    return (
        <>
            <HeroSection />
            <Features />
            <WorkflowSteps />
            <Testimonials />
            <PricingPlans />
            <ContactForm />
            <CallToAction />
        </>
    );
}

export default function App() {
    return (
        <>
            <LenisScroll />
            <ScrollToTop />
            <Navbar />
            <div className="fixed inset-0 overflow-hidden -z-20 pointer-events-none">
                <div className="absolute rounded-full top-80 left-2/5 -translate-x-1/2 size-130 bg-[#D10A8A] blur-[100px]" />
                <div className="absolute rounded-full top-80 right-0 -translate-x-1/2 size-130 bg-[#2E08CF] blur-[100px]" />
                <div className="absolute rounded-full top-0 left-1/2 -translate-x-1/2 size-130 bg-[#F26A06] blur-[100px]" />
            </div>
            <main className='px-4'>
                <Routes>
                    <Route path="/" element={
                        <ProtectedRoute>
                            <HomePage />
                        </ProtectedRoute>
                    } />
                    <Route path="/login" element={<Login />} />
                    <Route path="/generate" element={
                        <ProtectedRoute>
                            <GeneratePage />
                        </ProtectedRoute>
                    } />
                    <Route path="/my-generations" element={
                        <ProtectedRoute>
                            <MyGenerationsPage />
                        </ProtectedRoute>
                    } />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/terms-of-service" element={<TermsOfService />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
}