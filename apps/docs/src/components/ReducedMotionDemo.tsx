import { DemoBox } from './demo/DemoBox'
import { DemoButton } from './demo/DemoButton'
import { DemoHero } from './demo/DemoHero'
import { DemoWindow } from './demo/DemoWindow'

export function ReducedMotionDemo() {
  return (
    <div className="my-8 flex flex-col items-center">
      <DemoWindow
        actions={[
          [
            { action: 'config', config: { motion: 'auto' } },
            { action: 'focus', target: '[data-demo-1]' },
          ],
          { action: 'focus', target: '[data-demo-2]' },
          { action: 'focus', target: '[data-demo-3]' },
        ]}
        caption={'"auto"'}
      >
        <DemoHero
          primaryButton={<DemoButton colored data-demo-1 />}
          secondaryButton={<DemoButton colored data-demo-2 />}
        />
        <DemoBox>
          <DemoButton
            colored
            data-demo-3
            style={{ display: 'block', margin: '1rem auto', width: '8rem' }}
          />
        </DemoBox>
      </DemoWindow>
      <p className="m-0 mt-2 text-center text-sm">
        <span className="motion-reduce:hidden">
          Reduced motion is <strong>off</strong> on your device, so this moves
          like <code>&apos;always&apos;</code>.
        </span>
        <span className="hidden motion-reduce:inline">
          Reduced motion is <strong>on</strong> on your device, so this appears
          straight away like <code>&apos;never&apos;</code>.
        </span>
      </p>
    </div>
  )
}
