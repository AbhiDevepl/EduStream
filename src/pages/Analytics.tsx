import { useQuery } from '@tanstack/react-query';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { fetchStudents } from '../services/studentService';
import { fetchDemographics } from '../services/demographicsService';

const COLORS = ['#4361ee', '#4cc9f0', '#f72585', '#ffb703', '#ef233c'];

const Analytics = () => {
  const { data: students, isLoading: loadingStudents } = useQuery({ 
    queryKey: ['analytics-students'], 
    queryFn: () => fetchStudents(500), // taking smaller sample for analytics
    staleTime: 10 * 60 * 1000,
  });

  const { data: demographics, isLoading: loadingDemo } = useQuery({
    queryKey: ['demographics'],
    queryFn: fetchDemographics,
  });

  // Calculate generic grade distributions
  const gradeDistribution = students ? Object.values(
    students.reduce((acc, curr) => {
      acc[curr.grade] = (acc[curr.grade] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map((count, i) => ({ name: ['9th Grade', '10th Grade', '11th Grade', '12th Grade'][i] || 'Other', students: count }))
  : [];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">System Analytics</h1>
        <p className="page-subtitle">Detailed performance patterns and system scale overview.</p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        {/* Grade Distribution Chart */}
        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>Grade Level Distribution</h3>
          {loadingStudents ? (
            <div className="skeleton" style={{ height: '300px' }} />
          ) : (
             <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gradeDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <Tooltip 
                    cursor={{ fill: 'var(--bg-tertiary)' }}
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} 
                  />
                  <Bar dataKey="students" radius={[4, 4, 0, 0]}>
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* GPA Averages (Placeholder) */}
        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>GPA Average by Department</h3>
          {loadingStudents ? (
             <div className="skeleton" style={{ height: '300px' }} />
          ) : (
            <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              Analytics data populating...
            </div>
          )}
        </div>
      </div>

      {/* Global Demographics Chips */}
      <div className="card">
        <h3 style={{ marginBottom: '24px' }}>Global Demographics (Enrolled Origins)</h3>
        {loadingDemo ? (
          <div className="skeleton" style={{ height: '100px' }} />
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {demographics?.slice(0, 50).map(country => (
              <div 
                key={country.code} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  background: 'var(--bg-tertiary)', 
                  padding: '8px 16px', 
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.9rem'
                }}
              >
                <img src={country.flag} alt={country.name} style={{ width: '20px', borderRadius: '2px' }} />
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
