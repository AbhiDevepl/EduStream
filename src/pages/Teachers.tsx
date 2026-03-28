import { useQuery } from '@tanstack/react-query';
import { fetchTeachers } from '../services/teacherService';
import { queryKeys } from '../lib/queryKeys';
import { ErrorState } from '../components/ui/StateMessage';
import { Mail, BookOpen } from 'lucide-react';

const Teachers = () => {
  const { data: teachers, isLoading, isError, refetch } = useQuery({ queryKey: queryKeys.teachers, queryFn: fetchTeachers });

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Faculty Directory</h1>
        <p className="page-subtitle">Manage teaching staff and departments.</p>
      </div>
      
      {isLoading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="card skeleton" style={{ height: '240px' }} />)}
        </div>
      ) : isError ? (
        <ErrorState title="Failed to load faculty." onRetry={() => refetch()} />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {teachers?.map(teacher => (
            <div key={teacher.id} className="card teacher-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <img 
                src={teacher.avatar} 
                alt={teacher.name} 
                style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '16px', border: '3px solid var(--bg-tertiary)' }}
              />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>{teacher.name}</h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', backgroundColor: 'rgba(67,97,238,0.1)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', marginBottom: '16px' }}>
                <BookOpen size={14} />
                <span>{teacher.department}</span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <Mail size={16} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '200px' }}>{teacher.email}</span>
              </div>
              
              <button 
                className="nav-item" 
                style={{ marginTop: 'auto', paddingTop: '16px', justifyContent: 'center', color: 'var(--text-primary)', borderTop: '1px solid var(--border-color)', borderRadius: '0 0 var(--radius-md) var(--radius-md)' }}
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Teachers;
