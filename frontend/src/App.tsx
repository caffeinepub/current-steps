import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import AboutMatSection from './components/AboutMatSection';
import TargetMarketSection from './components/TargetMarketSection';
import FuturePlansSection from './components/FuturePlansSection';
import TeamSection from './components/TeamSection';
import SupportJoinSection from './components/SupportJoinSection';
import VirtualGardenSection from './components/VirtualGardenSection';

// Layout component with Navbar and Footer
function Layout() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <Navbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

// Root route
const rootRoute = createRootRoute({
    component: Layout,
});

// Page routes
const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: HeroSection,
});

const aboutMatRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/about-the-mat',
    component: AboutMatSection,
});

const targetMarketRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/target-market',
    component: TargetMarketSection,
});

const futurePlansRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/future-plans',
    component: FuturePlansSection,
});

const teamRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/team',
    component: TeamSection,
});

const supportRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/support',
    component: SupportJoinSection,
});

const ourGardenRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/our-garden',
    component: VirtualGardenSection,
});

const routeTree = rootRoute.addChildren([
    homeRoute,
    aboutMatRoute,
    targetMarketRoute,
    futurePlansRoute,
    teamRoute,
    supportRoute,
    ourGardenRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}

export default function App() {
    return <RouterProvider router={router} />;
}
