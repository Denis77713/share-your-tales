import { Wrapper } from '@shared/ui/wrapper/wrapper'
import { DemoUi } from '@widgets/demo-ui/demo-ui'
import { TestFrom } from '@widgets/test-form/ui/test-from'

export default function Index() {
  return (
    <Wrapper>
      <TestFrom />
      <DemoUi />
    </Wrapper>
  )
}
