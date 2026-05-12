import type { SelectHTMLAttributes } from 'react';
import { useAppSelector } from '../../../store/hooks';
import { selectSemesters } from '../../../store/selectors';
import styles from './SemesterSelector.module.scss';

export interface SemesterSelectorProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  onSemesterChange: (semesterId: string) => void;
  value?: string;
}

export function SemesterSelector({
  className = '',
  disabled = false,
  onSemesterChange,
  value = '',
  ...rest
}: SemesterSelectorProps) {
  const semesters = useAppSelector(selectSemesters);

  return (
    <nav aria-label="Semester selection" className={[styles.wrapper, className].join(' ')}>
      <label htmlFor="semester-select">Select Semester</label>
      <select
        aria-describedby="semester-help"
        disabled={disabled}
        id="semester-select"
        onChange={(event) => onSemesterChange(event.target.value)}
        value={value}
        {...rest}
      >
        <option value="">Choose semester</option>
        {semesters.map((semester) => (
          <option key={semester.semesterId} value={semester.semesterId}>
            {semester.semesterLabel} ({semester.academicYear})
          </option>
        ))}
      </select>
      <span className={styles.help} id="semester-help">
        Choose a semester to view marks and GPA.
      </span>
    </nav>
  );
}

