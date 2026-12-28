import type { Metadata } from 'next';
import { DocPage, DocSection, Preview, RefTable } from '@/docs/components/doc-page';
import { MotionDemo } from '@/docs/demos/motion';

export const metadata: Metadata = { title: 'Motion' };

export default function MotionPage() {
  return (
    <DocPage
      title="Motion"
      intro="Motion explains a change: where something came from or what it replaced. It never delays the user."
      toc={[
        { id: 'tokens', title: 'Tokens' },
        { id: 'rules', title: 'Rules' },
        { id: 'example', title: 'Example' },
      ]}
    >
      <DocSection id="tokens" title="Tokens">
        <RefTable
          label="Motion tokens"
          head={['Token', 'Value', 'Use']}
          rows={[
            ['--duration-fast', '120ms', 'Hover, press, menus, exits'],
            ['--duration-base', '200ms', 'Toggles, fades'],
            ['--duration-slow', '320ms', 'Side panels'],
            ['--easing-standard', 'cubic-bezier(0.2, 0, 0, 1)', 'Entering and moving'],
            ['--easing-exit', 'cubic-bezier(0.4, 0, 1, 1)', 'Leaving'],
          ]}
        />
      </DocSection>
      <DocSection id="rules" title="Rules">
        <ul className="list-disc pl-5">
          <li>Animate only transform and opacity (colour changes on hover are the exception).</li>
          <li>Exits are faster than entrances.</li>
          <li>Nothing waits for an animation before it can be used.</li>
          <li>With “reduce motion” on, durations drop to nearly zero and movement is removed.</li>
        </ul>
      </DocSection>
      <DocSection id="example" title="Example">
        <Preview>
          <MotionDemo />
        </Preview>
      </DocSection>
    </DocPage>
  );
}
