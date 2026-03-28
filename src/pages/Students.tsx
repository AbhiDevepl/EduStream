import { memo, useMemo, useRef, useCallback, useState, type MouseEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useVirtualizer } from '@tanstack/react-virtual';
import { fetchStudents } from '../services/studentService';
import { queryKeys } from '../lib/queryKeys';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { EmptyState, ErrorState } from '../components/ui/StateMessage';
import type { Student } from '../types';
import { Search, Filter } from 'lucide-react';

const DIRECTORY_SIZE = 5000;
const ROW_H = 56;
const HEADER_H = 48;

type GpaFilter = '' | 'lt25' | '25to30' | '30to35' | '35to40';

function matchesGpaBucket(s: Student, bucket: GpaFilter): boolean {
  if (!bucket) return true;
  const g = s.gpa;
  switch (bucket) {
    case 'lt25':
      return g < 2.5;
    case '25to30':
      return g >= 2.5 && g < 3;
    case '30to35':
      return g >= 3 && g < 3.5;
    case '35to40':
      return g >= 3.5 && g <= 4;
    default:
      return true;
  }
}

const StudentRow = memo(function StudentRow({ student }: { student: Student }) {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img
          src={student.avatar}
          alt=""
          width={40}
          height={40}
          style={{ borderRadius: '50%', border: '2px solid var(--bg-tertiary)' }}
        />
      </div>
      <div style={{ fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {student.firstName} {student.lastName}
      </div>
      <div style={{ color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {student.email}
      </div>
      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{student.country}</div>
      <div>
        <span
          style={{
            background: 'rgba(67, 97, 238, 0.1)',
            color: 'var(--accent-primary)',
            padding: '4px 8px',
            borderRadius: 4,
            fontSize: '0.85rem',
            fontWeight: 600,
          }}
        >
          {student.grade}
        </span>
      </div>
      <div
        style={{
          fontWeight: 600,
          color: student.gpa >= 3.5 ? 'var(--success)' : student.gpa < 2.5 ? 'var(--danger)' : 'var(--text-primary)',
        }}
      >
        {student.gpa.toFixed(2)}
      </div>
    </>
  );
});

const Students = () => {
  const [searchRaw, setSearchRaw] = useState('');
  const debouncedSearch = useDebouncedValue(searchRaw, 280);
  const [gradeFilter, setGradeFilter] = useState('');
  const [gpaFilter, setGpaFilter] = useState<GpaFilter>('');

  const { data: students, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.students(DIRECTORY_SIZE),
    queryFn: () => fetchStudents(DIRECTORY_SIZE),
    staleTime: 10 * 60 * 1000,
  });

  const filteredStudents = useMemo(() => {
    if (!students?.length) return [];
    const q = debouncedSearch.trim().toLowerCase();
    return students.filter((student) => {
      const matchesSearch =
        !q ||
        `${student.firstName} ${student.lastName}`.toLowerCase().includes(q) ||
        student.country.toLowerCase().includes(q);
      const matchesGrade = gradeFilter ? student.grade === gradeFilter : true;
      const matchesGpa = matchesGpaBucket(student, gpaFilter);
      return matchesSearch && matchesGrade && matchesGpa;
    });
  }, [students, debouncedSearch, gradeFilter, gpaFilter]);

  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: filteredStudents.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_H,
    overscan: 12,
  });

  const onMouseEnter = useCallback((e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
  }, []);
  const onMouseLeave = useCallback((e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = 'transparent';
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Student directory</h1>
        <p className="page-subtitle">
          Virtualized list for large cohorts — search by name or country, filter by grade and GPA band. Cached with TanStack Query.
        </p>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 220px)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
          <div className="search-bar" style={{ flex: '1 1 280px', maxWidth: 400, backgroundColor: 'var(--bg-tertiary)' }}>
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search name or country..."
              value={searchRaw}
              onChange={(e) => setSearchRaw(e.target.value)}
              aria-label="Search students"
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--bg-tertiary)',
              padding: '0 16px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-color)',
            }}
          >
            <Filter size={18} color="var(--text-muted)" aria-hidden />
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', padding: '12px 0' }}
              aria-label="Filter by grade"
            >
              <option value="">All grades</option>
              <option value="9th Grade">9th Grade</option>
              <option value="10th Grade">10th Grade</option>
              <option value="11th Grade">11th Grade</option>
              <option value="12th Grade">12th Grade</option>
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--bg-tertiary)',
              padding: '0 16px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-color)',
            }}
          >
            <select
              value={gpaFilter}
              onChange={(e) => setGpaFilter(e.target.value as GpaFilter)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', padding: '12px 0' }}
              aria-label="Filter by GPA band"
            >
              <option value="">All GPAs</option>
              <option value="lt25">GPA &lt; 2.5</option>
              <option value="25to30">2.5 – 2.99</option>
              <option value="30to35">3.0 – 3.49</option>
              <option value="35to40">3.5 – 4.0</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="skeleton" style={{ flex: 1, minHeight: 400 }} />
        ) : isError ? (
          <ErrorState title="Failed to load students." onRetry={() => refetch()} />
        ) : filteredStudents.length === 0 ? (
          <EmptyState
            title="No students match"
            hint="Adjust filters or clear search — the virtualized list updates instantly."
          />
        ) : (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '80px 2fr 2fr 1.5fr 1fr 1fr',
                alignItems: 'center',
                padding: '0 16px',
                height: HEADER_H,
                backgroundColor: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
                borderBottom: 'none',
                borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
                fontWeight: 600,
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              <div>Avatar</div>
              <div>Name</div>
              <div>Email</div>
              <div>Country</div>
              <div>Grade</div>
              <div>GPA</div>
            </div>
            <div
              ref={parentRef}
              style={{
                flex: 1,
                overflow: 'auto',
                border: '1px solid var(--border-color)',
                borderTop: 'none',
                borderRadius: '0 0 var(--radius-md) var(--radius-md)',
                minHeight: 400,
              }}
            >
              <div
                style={{
                  height: rowVirtualizer.getTotalSize(),
                  width: '100%',
                  position: 'relative',
                }}
              >
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                  const student = filteredStudents[virtualRow.index];
                  return (
                    <div
                      key={virtualRow.key}
                      data-index={virtualRow.index}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: virtualRow.size,
                        transform: `translateY(${virtualRow.start}px)`,
                        display: 'grid',
                        gridTemplateColumns: '80px 2fr 2fr 1.5fr 1fr 1fr',
                        alignItems: 'center',
                        padding: '0 16px',
                        borderBottom: '1px solid var(--border-color)',
                        cursor: 'default',
                      }}
                      onMouseEnter={onMouseEnter}
                      onMouseLeave={onMouseLeave}
                    >
                      <StudentRow student={student} />
                    </div>
                  );
                })}
              </div>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 12 }}>
              Showing {filteredStudents.length.toLocaleString()} of {students?.length.toLocaleString() ?? 0} loaded — TanStack Virtual keeps DOM
              rows near viewport size only.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Students;
