import { DocsFrame } from '@/components/paper/docs-frame';
import { compareSource } from '@/lib/source';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsFrame tree={compareSource.getPageTree()} navLabel="Compare">
      {children}
    </DocsFrame>
  );
}
