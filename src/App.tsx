import { Moon, Sun } from 'lucide-react';
import { lazy, Suspense, useEffect } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { Button } from './components/common';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { selectTheme } from './store/selectors';
import { setTheme, toggleTheme, type ThemePreference } from './store/slices/uiSlice';
import styles from './App.module.scss';

const Dashboard = lazy(() => import('./pages/Dashboard').then((module) => ({ default: module.Dashboard })));

const getSystemTheme = (): ThemePreference =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

export function App() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);
  const [storedTheme, setStoredTheme] = useLocalStorage<ThemePreference>('theme-preference', getSystemTheme());

  useEffect(() => {
    dispatch(setTheme(storedTheme));
  }, [dispatch, storedTheme]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    dispatch(toggleTheme());
    setStoredTheme(nextTheme);
  };

  return (
    <div className={styles.app}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className={styles.shellHeader}>
        <Link className={styles.brand} to="/dashboard">
          Results
        </Link>
        <Button
          aria-label="Toggle dark mode"
          icon={theme === 'dark' ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}
          onClick={handleToggleTheme}
          variant="ghost"
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </Button>
      </header>
      <Suspense fallback={<main className={styles.loading}>Loading...</main>}>
        <Routes>
          <Route element={<Dashboard />} path="/dashboard" />
          <Route element={<Navigate replace to="/dashboard" />} path="/" />
          <Route element={<main id="main-content">Page not found</main>} path="*" />
        </Routes>
      </Suspense>
    </div>
  );
}

