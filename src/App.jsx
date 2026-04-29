import { Component, Suspense, useEffect } from 'react';
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { SITE } from '@/lib/site';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;
const routerBasename = import.meta.env.BASE_URL === '/'
  ? undefined
  : import.meta.env.BASE_URL.replace(/\/$/, '');

class AppErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="brand-page flex min-h-screen items-center justify-center px-6 py-32">
          <div className="brand-panel max-w-lg rounded-[2rem] p-8 text-center md:p-10">
            <span className="brand-chip mb-6">Please refresh</span>
            <h1 className="text-3xl font-light tracking-tight text-white md:text-4xl">
              Something on this page did not load correctly.
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Refresh the page or return home to continue browsing Ever Ready services.
            </p>
            <a
              href="/"
              className="mt-8 inline-flex items-center rounded-full bg-gradient-to-r from-[#9b0b10] to-[#2a0305] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#9b0b10]/25 transition-colors hover:from-[#b30d13] hover:to-[#171717]"
            >
              Return Home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const AppShellLoader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-[hsl(var(--background))]">
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="brand-chip">Ever Ready Pin</div>
      <div className="h-10 w-10 rounded-full border-2 border-[hsl(var(--brand-border))] border-t-[hsl(var(--brand-accent))] animate-spin" />
      <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading precision manufacturing experience...</p>
    </div>
  </div>
);

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const PublicApp = () => {
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  useEffect(() => {
    document.title = SITE.name;
  }, []);

  return (
    <Router basename={routerBasename}>
      <AppErrorBoundary>
        <Suspense fallback={<AppShellLoader />}>
          <PublicApp />
        </Suspense>
      </AppErrorBoundary>
    </Router>
  )
}

export default App
