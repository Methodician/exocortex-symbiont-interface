import { ResizablePanes } from '@/components/layout/ResizablePanes';
import { FlowPane } from '@/components/panes/FlowPane';
import { DraftingPane } from '@/components/panes/DraftingPane';
import { GroundPane } from '@/components/panes/GroundPane';

export default function Home() {
  return (
    <main style={{ height: '100vh', width: '100vw', background: 'var(--bg-void)' }}>
      <ResizablePanes
        left={<GroundPane />}
        center={<FlowPane />}
        right={<DraftingPane />}
      />
    </main>
  );
}
