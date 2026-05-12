import { GpaCard, type GpaCardProps } from '../GpaCard';

export function CgpaCard(props: Omit<GpaCardProps, 'label'>) {
  return <GpaCard {...props} label="Cumulative GPA" />;
}

