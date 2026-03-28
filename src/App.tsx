import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Analytics from './pages/Analytics';
import LibraryPage from './pages/Library';
import NewsPage from './pages/News';
import CalendarPage from './pages/Calendar';
import DemographicsPage from './pages/Demographics';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="demographics" element={<DemographicsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
