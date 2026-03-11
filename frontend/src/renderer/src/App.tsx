import { MantineProvider } from '@mantine/core'

import '@mantine/core/styles.css'
import Earth from './components/Viewer'

function App(): React.JSX.Element {
  return (
    <>
      <MantineProvider defaultColorScheme="dark">
        <Earth />
      </MantineProvider>
    </>
  )
}

export default App
