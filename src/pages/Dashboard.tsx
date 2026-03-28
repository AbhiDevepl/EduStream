import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { fetchStudents } from '../services/studentService';
import { fetchTeachers } from '../services/teacherService';
import { fetchDemographics } from '../services/demographicsService';
import { calculateWeightedAttendance } from '../utils/attendance';
import { aggregateStudentAnalytics, attendanceRecordsFromGradeCounts } from '../utils/studentAnalytics';
import { queryKeys } from '../lib/queryKeys';
import { Users, BookOpen, MapPin, Activity } from 'lucide-react';
import { NewsWidget } from '../components/widgets/NewsWidget';
import { HolidaysWidget } from '../components/widgets/HolidaysWidget';
import { LibraryWidget } from '../components/widgets/LibraryWidget';
import { ErrorState } from '../components/ui/StateMessage';

const ENROLLMENT_SAMPLE = 5000;
const COLORS = ['#4361ee', '#4cc9f0', '#f72585', '#ffb703', '#7209b7'];

const Dashboard = () => {
  const {
    data: students,
    isLoading: loadingStudents,
    isError: errStudents,
    refetch: refetchStudents,
  } = useQuery({
    queryKey: queryKeys.students(ENROLLMENT_SAMPLE),
    queryFn: () => fetchStudents(ENROLLMENT_SAMPLE),
  });

  const { data: teachers, isLoading: loadingTeachers, isError: errTeachers } = useQuery({
    queryKey: queryKeys.teachers,
    queryFn: fetchTeachers,
  });

  const { data: demographics, isLoading: loadingDemo, isError: errDemo } = useQuery({
    queryKey: queryKeys.demographics,
    queryFn: fetchDemographics,
  });

  const { avgAttendance, countryTop, enrollment } = useMemo(() => {
    if (!students?.length) {
      return { avgAttendance: '0.0', countryTop: [], enrollment: 0 };
    }
    const agg = aggregateStudentAnalytics(students);
    const records = attendanceRecordsFromGradeCounts(agg.gradeDistribution);
    const weighted = calculateWeightedAttendance(records);
    return {
      avgAttendance: weighted.toFixed(1),
      countryTop: agg.countryTop.slice(0, 6),
      enrollment: agg.total,
    };
  }, [students]);

  const metricsLoading = loadingStudents || loadingTeachers || loadingDemo;

  if (metricsLoading) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title skeleton" style={{ width: 320, height: 40 }}>
            &nbsp;
          </h1>
        </div>
        <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 32 }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card skeleton" style={{ height: 120 }} />
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
          <div className="card skeleton" style={{ height: 280 }} />
          <div className="card skeleton" style={{ height: 280 }} />
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Command center</h1>
        <p className="page-subtitle">
          EduStream aggregates live public APIs into a single principal view — enrollment, weighted attendance, and geography at a glance.
        </p>
      </div>

      {errStudents ? (
        <ErrorState title="Student census could not be loaded." onRetry={() => refetchStudents()} />
      ) : (
        <div
          className="metrics-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 24, marginBottom: 32 }}
        >
          <div className="card metric-card">
            <div className="metric-icon" style={{ color: 'var(--accent-primary)', marginBottom: 16 }}>
              <Users size={32} />
            </div>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 8 }}>Total enrollment (sample)</h3>
            <p style={{ fontSize: '2rem', fontWeight: 700 }}>{enrollment.toLocaleString()}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>
              RandomUser cohort; scale tests batch up to 10k+ rows.
            </p>
          </div>

          <div className="card metric-card">
            <div className="metric-icon" style={{ color: 'var(--success)', marginBottom: 16 }}>
              <Activity size={32} />
            </div>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 8 }}>Weighted attendance</h3>
            <p style={{ fontSize: '2rem', fontWeight: 700 }}>{avgAttendance}%</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>
              (Σ(Present×Weight) / Σ(Total×Weight)) × 100 by grade cohort.
            </p>
          </div>

          <div className="card metric-card">
            <div className="metric-icon" style={{ color: 'var(--warning)', marginBottom: 16 }}>
              <BookOpen size={32} />
            </div>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 8 }}>Faculty</h3>
            <p style={{ fontSize: '2rem', fontWeight: 700 }}>{errTeachers ? '—' : (teachers?.length ?? 0)}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>JSONPlaceholder directory.</p>
          </div>

          <div className="card metric-card">
            <div className="metric-icon" style={{ color: '#ffb703', marginBottom: 16 }}>
              <MapPin size={32} />
            </div>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 8 }}>Country coverage</h3>
            <p style={{ fontSize: '2rem', fontWeight: 700 }}>{errDemo ? '—' : (demographics?.length ?? 0)}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>REST Countries reference set.</p>
          </div>
        </div>
      )}

      {!errStudents && (
        <div className="card" style={{ marginBottom: 32 }}>
          <h3 style={{ marginBottom: 8, fontSize: '1.05rem', fontWeight: 600 }}>Country distribution (enrollment)</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 16 }}>
            Top origins in the current student sample — use the Students view for full virtualized search.
          </p>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countryTop} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="country" stroke="var(--text-secondary)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--text-secondary)" allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(67, 97, 238, 0.06)' }}
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                  }}
                />
                <Bar dataKey="count" name="Students" radius={[4, 4, 0, 0]}>
                  {countryTop.map((_, i) => (
                    <Cell key={`ct-${i}`} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <NewsWidget />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <HolidaysWidget />
          <LibraryWidget />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
