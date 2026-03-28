import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts';
import { fetchStudents } from '../services/studentService';
import { fetchDemographics } from '../services/demographicsService';
import { queryKeys } from '../lib/queryKeys';
import { aggregateStudentAnalytics } from '../utils/studentAnalytics';
import { EmptyState, ErrorState } from '../components/ui/StateMessage';
import { Search } from 'lucide-react';

const COLORS = ['#4361ee', '#4cc9f0', '#f72585', '#ffb703', '#ef2330', '#3a0ca3', '#7209b7', '#f94144'];

const ANALYTICS_SAMPLE = 4000;

const Analytics = () => {
  const [demoSearch, setDemoSearch] = useState('');

  const {
    data: students,
    isLoading: loadingStudents,
    isError: errStudents,
    refetch: refetchStudents,
  } = useQuery({
    queryKey: queryKeys.studentsAnalytics(ANALYTICS_SAMPLE),
    queryFn: () => fetchStudents(ANALYTICS_SAMPLE),
    staleTime: 10 * 60 * 1000,
  });

  const {
    data: demographics,
    isLoading: loadingDemo,
    isError: errDemo,
    refetch: refetchDemo,
  } = useQuery({
    queryKey: queryKeys.demographics,
    queryFn: fetchDemographics,
  });

  const stats = useMemo(() => (students?.length ? aggregateStudentAnalytics(students) : null), [students]);

  const filteredDemographics = useMemo(() => {
    if (!demographics?.length) return [];
    const q = demoSearch.trim().toLowerCase();
    if (!q) return demographics;
    return demographics.filter(
      (d) => d.name.toLowerCase().includes(q) || d.currency.toLowerCase().includes(q) || d.code.toLowerCase().includes(q),
    );
  }, [demographics, demoSearch]);

  const gpaChartData = stats?.gpaBreakdown.filter((b) => b.count > 0) ?? [];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">
          Cohort composition and GPA distribution from a live sample ({ANALYTICS_SAMPLE.toLocaleString()} records). Demographics
          mirror REST Countries for global context.
        </p>
      </div>

      {errStudents ? (
        <ErrorState title="Could not load student analytics sample." onRetry={() => refetchStudents()} />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24, marginBottom: 24 }}>
          <div className="card" style={{ minHeight: 380 }}>
            <h3 style={{ marginBottom: 20, fontSize: '1.05rem', fontWeight: 600 }}>Enrollment by grade</h3>
            {loadingStudents ? (
              <div className="skeleton" style={{ height: 300 }} />
            ) : stats && stats.total === 0 ? (
              <EmptyState title="No student rows" hint="Try refetching the analytics sample." />
            ) : (
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats?.gradeDistribution ?? []} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                    <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fontSize: 11 }} interval={0} angle={-12} textAnchor="end" height={48} />
                    <YAxis stroke="var(--text-secondary)" allowDecimals={false} />
                    <Tooltip
                      cursor={{ fill: 'rgba(67, 97, 238, 0.06)' }}
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    />
                    <Bar dataKey="students" name="Students" radius={[4, 4, 0, 0]}>
                      {(stats?.gradeDistribution ?? []).map((_, index) => (
                        <Cell key={`g-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="card" style={{ minHeight: 380 }}>
            <h3 style={{ marginBottom: 8, fontSize: '1.05rem', fontWeight: 600 }}>GPA breakdown</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 16 }}>
              Mean GPA:{' '}
              <strong style={{ color: 'var(--text-primary)' }}>
                {stats ? stats.meanGpa.toFixed(2) : '—'}
              </strong>
            </p>
            {loadingStudents ? (
              <div className="skeleton" style={{ height: 300 }} />
            ) : !gpaChartData.length ? (
              <EmptyState title="No GPA buckets" hint="Insufficient data in the current sample." />
            ) : (
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={gpaChartData}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={96}
                      paddingAngle={2}
                    >
                      {gpaChartData.map((entry) => (
                        <Cell key={`gpa-${entry.name}`} fill={entry.fill} stroke="var(--bg-secondary)" />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 8, fontSize: '1.05rem', fontWeight: 600 }}>Top countries (enrollment sample)</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 20 }}>
          Derived from student home country in the randomuser.me cohort — optimized in a single aggregation pass.
        </p>
        {loadingStudents ? (
          <div className="skeleton" style={{ height: 120 }} />
        ) : (
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats?.countryTop ?? []}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={false} />
                <XAxis type="number" stroke="var(--text-secondary)" allowDecimals={false} />
                <YAxis type="category" dataKey="country" stroke="var(--text-secondary)" width={120} tick={{ fontSize: 11 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(67, 97, 238, 0.06)' }}
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                  }}
                />
                <Bar dataKey="count" name="Students" radius={[0, 4, 4, 0]}>
                  {(stats?.countryTop ?? []).map((_, i) => (
                    <Cell key={`c-${i}`} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Global demographics</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
              Flags and currencies from REST Countries — filter for quick lookup.
            </p>
          </div>
          <div className="search-bar" style={{ width: 280, maxWidth: '100%', backgroundColor: 'var(--bg-tertiary)' }}>
            <Search className="search-icon" size={18} />
            <input
              type="search"
              placeholder="Filter country or currency..."
              value={demoSearch}
              onChange={(e) => setDemoSearch(e.target.value)}
              aria-label="Filter demographics"
            />
          </div>
        </div>

        {errDemo ? (
          <ErrorState title="Demographics service unavailable." onRetry={() => refetchDemo()} />
        ) : loadingDemo ? (
          <div className="skeleton" style={{ height: 140 }} />
        ) : filteredDemographics.length === 0 ? (
          <EmptyState title="No countries match your filter" hint="Clear the search or try a different term." />
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, maxHeight: 320, overflowY: 'auto', paddingRight: 4 }}>
            {filteredDemographics.slice(0, 80).map((country) => (
              <div
                key={country.code}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'var(--bg-tertiary)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.88rem',
                }}
              >
                {country.flag ? (
                  <img src={country.flag} alt="" width={22} height={14} style={{ borderRadius: 2, objectFit: 'cover' }} />
                ) : null}
                <span>{country.name}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({country.currency})</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
