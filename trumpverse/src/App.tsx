import AppRouting from './routing/AppRouting'
import { ThoughtProvider } from './contexts/ThoughtContext'

function App() {


  return (
    <>
    <ThoughtProvider>
      <AppRouting/>
    </ThoughtProvider>
    </>
  )
}

export default App
