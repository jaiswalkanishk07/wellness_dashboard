import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard — ZenStats',
  description: 'Weekly wellness insights for Emily Park.',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
