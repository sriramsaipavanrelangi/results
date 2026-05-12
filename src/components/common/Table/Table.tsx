import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Table.module.scss';

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  caption: string;
  children: ReactNode;
}

export function Table({ caption, children, className = '', id, ...rest }: TableProps) {
  const captionId = id ? `${id}-caption` : 'table-caption';

  return (
    <div className={styles.wrapper}>
      <table
        aria-labelledby={captionId}
        className={[styles.table, className].join(' ')}
        id={id}
        {...rest}
      >
        <caption className={styles.caption} id={captionId}>
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

