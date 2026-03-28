import { useQuery } from '@tanstack/react-query';
import { fetchStudents } from '../services/studentService';
import { fetchTeachers } from '../services/teacherService';
import { fetchDemographics } from '../services/demographicsService';
import { calculateWeightedAttendance } from '../utils/attendance';
import { Users, BookOpen, MapPin, Activity } from 'lucide-react';
import { NewsWidget } from '../components/widgets/NewsWidget';
import { HolidaysWidget } from '../components/widgets/HolidaysWidget';
import { LibraryWidget } from '../components/widgets/LibraryWidget';

const Dashboard = () => {
  const { data: students, isLoading: loadingStudents } = useQuery({ queryKey: ['students'], queryFn: () => fetchStudents(100) });
  const { data: teachers, isLoading: loadingTeachers } = useQuery({ queryKey: ['teachers'], queryFn: () => fetchTeachers() });
  const { data: demographics, isLoading: loadingDemo } = useQuery({ queryKey: ['demographics'], queryFn: fetchDemographics });

  // Mock records for attendance formula testing
  const attendanceRecords = [
    { present: 95, total: 100, weight: 1.2 }, // AP Class
    { present: 88, total: 100, weight: 1.0 }, // Regular
    { present: 92, total: 95, weight: 1.5 },  // Honors
  ];
  
  const avgAttendance = calculateWeightedAttendance(attendanceRecords).toFixed(1);

  if (loadingStudents || loadingTeachers || loadingDemo) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title skeleton" style={{ width: '300px', height: '40px' }}>&nbsp;</h1>
        </div>
        <div className="metrics-grid">
          {[1,2,3,4].map(i => <div key={i} className="card skeleton" style={{ height: '120px' }} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard Overview</h1>
        <p className="page-subtitle">Welcome back! Here is what's happening today.</p>
      </div>

      <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div className="card metric-card">
          <div className="metric-icon" style={{ color: 'var(--accent-primary)', marginBottom: '16px' }}>
            <Users size={32} />
          </div>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Total Enrollment</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{students?.length || 0}</p>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ color: 'var(--success)', marginBottom: '16px' }}>
            <Activity size={32} />
          </div>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Avg Attendance (Weighted)</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{avgAttendance}%</p>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ color: 'var(--warning)', marginBottom: '16px' }}>
            <BookOpen size={32} />
          </div>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Faculty Count</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{teachers?.length || 0}</p>
        </div>

        <div className="card metric-card">
          <div className="metric-icon" style={{ color: '#ffb703', marginBottom: '16px' }}>
            <MapPin size={32} />
          </div>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Global Demographics</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{demographics ? demographics.length : 0} Countries</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <NewsWidget />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <HolidaysWidget />
          <LibraryWidget />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
