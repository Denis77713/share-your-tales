import { Wrapper } from '@shared/ui/wrapper/wrapper'
import { DemoUi } from '@widgets/demo-ui/demo-ui'
import { TestFrom } from '@widgets/test-form/ui/test-from'
import { ScrollView } from 'react-native'

export default function Index() {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Wrapper>
        <TestFrom />
        <DemoUi />
      </Wrapper>
    </ScrollView>
  )
}
