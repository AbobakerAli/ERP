/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import { lazy } from 'react';

const CenterlessGrinding = lazy(() => import('./pages/CenterlessGrinding'));
const Contact = lazy(() => import('./pages/Contact'));
const CustomPunches = lazy(() => import('./pages/CustomPunches'));
const DrillBlanks = lazy(() => import('./pages/DrillBlanks'));
const KnockoutPins = lazy(() => import('./pages/KnockoutPins'));
const StandardKOPins = lazy(() => import('./pages/StandardKOPins'));
const MedicalTooling = lazy(() => import('./pages/MedicalTooling'));
const ProductionGrinding = lazy(() => import('./pages/ProductionGrinding'));
const Services = lazy(() => import('./pages/Services'));
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Capabilities = lazy(() => import('./pages/Capabilities'));
const __Layout = lazy(() => import('./Layout.jsx'));

export const PAGES = {
    "CenterlessGrinding": CenterlessGrinding,
    "Contact": Contact,
    "CustomPunches": CustomPunches,
    "DrillBlanks": DrillBlanks,
    "KnockoutPins": KnockoutPins,
    "StandardKOPins": StandardKOPins,
    "MedicalTooling": MedicalTooling,
    "ProductionGrinding": ProductionGrinding,
    "Services": Services,
    "Home": Home,
    "About": About,
    "Capabilities": Capabilities,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};
