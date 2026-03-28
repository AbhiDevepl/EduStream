import { useState, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useVirtualizer } from '@tanstack/react-virtual';
import { fetchStudents } from '../services/studentService';
import { Search, Filter } from 'lucide-react';

const Students = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');

  // Fetching a large dataset for virtualization (2000 mock students)
  const { data: students, isLoading, isError } = useQuery({ 
    queryKey: ['students-large'], 
    queryFn: () => fetchStudents(2000),
    staleTime: 10 * 60 * 1000,
  });

  const filteredStudents = students?.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.country.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesGrade = gradeFilter ? student.grade === gradeFilter : true;
    
    return matchesSearch && matchesGrade;
  }) || [];

  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: filteredStudents.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 64, // Estimated row height
    overscan: 10,
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Student Directory</h1>
        <p className="page-subtitle">Manage {students?.length || 0} enrolled students globally.</p>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 200px)' }}>
        
        {/* Filters Top Bar */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          <div className="search-bar" style={{ width: '300px', backgroundColor: 'var(--bg-tertiary)' }}>
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search name or country..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-tertiary)', padding: '0 16px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
            <Filter size={18} color="var(--text-muted)" />
            <select 
              value={gradeFilter} 
              onChange={(e) => setGradeFilter(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none' }}
            >
              <option value="">All Grades</option>
              <option value="9th Grade">9th Grade</option>
              <option value="10th Grade">10th Grade</option>
              <option value="11th Grade">11th Grade</option>
              <option value="12th Grade">12th Grade</option>
            </select>
          </div>
        </div>

        {/* Virtualized Table Container */}
        {isLoading ? (
          <div className="skeleton" style={{ flex: 1 }} />
        ) : isError ? (
          <div style={{ color: 'var(--danger)', padding: '24px', textAlign: 'center' }}>Failed to load students.</div>
        ) : (
          <div 
            ref={parentRef} 
            style={{ 
              flex: 1, 
              overflow: 'auto',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <div
              style={{
                height: `${rowVirtualizer.getTotalSize()}px`,
                width: '100%',
                position: 'relative',
              }}
            >
              {/* Table Header (Sticky) */}
              <div style={{ 
                position: 'sticky', 
                top: 0, 
                backgroundColor: 'var(--bg-tertiary)', 
                zIndex: 2,
                display: 'grid',
                gridTemplateColumns: '80px 2fr 2fr 1.5fr 1fr 1fr',
                padding: '16px',
                borderBottom: '1px solid var(--border-color)',
                fontWeight: 600,
                color: 'var(--text-secondary)'
                }}>
                <div>Avatar</div>
                <div>Name</div>
                <div>Email</div>
                <div>Country</div>
                <div>Grade</div>
                <div>GPA</div>
              </div>

              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const student = filteredStudents[virtualRow.index];
                return (
                  <div
                    key={virtualRow.key}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: `${virtualRow.size}px`,
                      transform: `translateY(${virtualRow.start + 55}px)`, // Offset by header height
                      display: 'grid',
                      gridTemplateColumns: '80px 2fr 2fr 1.5fr 1fr 1fr',
                      alignItems: 'center',
                      padding: '0 16px',
                      borderBottom: '1px solid var(--border-color)',
                      transition: 'background-color 0.2s',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <div>
                      <img 
                        src={student.avatar} 
                        alt={student.firstName} 
                        style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--bg-tertiary)' }} 
                      />
                    </div>
                    <div style={{ fontWeight: 500 }}>{student.firstName} {student.lastName}</div>
                    <div style={{ color: 'var(--text-muted)' }}>{student.email}</div>
                    <div>{student.country}</div>
                    <div>
                      <span style={{ 
                        background: 'rgba(67, 97, 238, 0.1)', 
                        color: 'var(--accent-primary)',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        fontWeight: 600
                      }}>
                        {student.grade}
                      </span>
                    </div>
                    <div style={{ fontWeight: 600, color: student.gpa >= 3.5 ? 'var(--success)' : student.gpa < 2.5 ? 'var(--danger)' : 'var(--text-primary)' }}>
                      {student.gpa.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
