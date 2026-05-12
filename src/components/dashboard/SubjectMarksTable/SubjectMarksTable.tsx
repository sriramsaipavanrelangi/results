import { ArrowDownAZ, ArrowUpAZ, CheckCircle2, Clock3, XCircle } from 'lucide-react';
import type { HTMLAttributes, KeyboardEvent } from 'react';
import { formatMarks } from '../../../utils/formatting';
import type { SortColumn, SortOrder } from '../../../store/slices/resultsSlice';
import type { Subject } from '../../../types';
import styles from './SubjectMarksTable.module.scss';

export interface SubjectMarksTableProps extends HTMLAttributes<HTMLTableElement> {
  subjects: Subject[];
  sortBy: SortColumn;
  sortOrder: SortOrder;
  onSort: (column: SortColumn, order: SortOrder) => void;
}

const columns: Array<{ key: SortColumn | 'internal' | 'external' | 'status'; label: string; numeric?: boolean }> = [
  { key: 'code', label: 'Subject Code' },
  { key: 'name', label: 'Subject Name' },
  { key: 'internal', label: 'Internal', numeric: true },
  { key: 'external', label: 'External', numeric: true },
  { key: 'totalMarks', label: 'Total', numeric: true },
  { key: 'grade', label: 'Grade' },
  { key: 'status', label: 'Status' },
];

const sortableColumns: SortColumn[] = ['code', 'name', 'totalMarks', 'grade'];

const statusIcon = (subject: Subject) => {
  if (subject.status === 'Pass') return <CheckCircle2 aria-hidden="true" size={16} />;
  if (subject.status === 'Fail') return <XCircle aria-hidden="true" size={16} />;
  return <Clock3 aria-hidden="true" size={16} />;
};

export function SubjectMarksTable({
  className = '',
  onSort,
  sortBy,
  sortOrder,
  subjects,
  ...rest
}: SubjectMarksTableProps) {
  const handleSort = (column: SortColumn) => {
    const nextOrder: SortOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
    onSort(column, nextOrder);
  };

  const handleHeaderKeyDown = (event: KeyboardEvent<HTMLButtonElement>, column: SortColumn) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSort(column);
    }
  };

  return (
    <div className={styles.wrapper}>
      <table
        aria-labelledby="results-table-caption"
        className={[styles.table, className].join(' ')}
        {...rest}
      >
        <caption className={styles.caption} id="results-table-caption">
          Student marks and grades for the selected semester
        </caption>
        <thead>
          <tr>
            {columns.map((column) => {
              const isSortable = sortableColumns.includes(column.key as SortColumn);
              const isActive = sortBy === column.key;
              return (
                <th
                  aria-sort={isSortable ? (isActive ? (sortOrder === 'asc' ? 'ascending' : 'descending') : 'none') : undefined}
                  className={column.numeric ? styles.numeric : undefined}
                  key={column.key}
                  scope="col"
                >
                  {isSortable ? (
                    <button
                      onClick={() => handleSort(column.key as SortColumn)}
                      onKeyDown={(event) => handleHeaderKeyDown(event, column.key as SortColumn)}
                      type="button"
                    >
                      {column.label}
                      {isActive ? (
                        sortOrder === 'asc' ? (
                          <ArrowUpAZ aria-hidden="true" size={16} />
                        ) : (
                          <ArrowDownAZ aria-hidden="true" size={16} />
                        )
                      ) : null}
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {subjects.map((subject) => (
            <tr className={styles[subject.status.replace(/\s+/g, '').toLowerCase()]} key={subject.subjectCode}>
              <td data-label="Subject Code">{subject.subjectCode}</td>
              <td data-label="Subject Name">{subject.subjectName}</td>
              <td className={styles.numeric} data-label="Internal">
                {formatMarks(subject.internalMarks)}
              </td>
              <td className={styles.numeric} data-label="External">
                {formatMarks(subject.externalMarks)}
              </td>
              <td className={styles.numeric} data-label="Total">
                {formatMarks(subject.totalMarks)}
              </td>
              <td data-label="Grade">{subject.grade}</td>
              <td data-label="Status">
                <span className={styles.badge} aria-label={`Subject status: ${subject.status}`}>
                  {statusIcon(subject)}
                  {subject.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

