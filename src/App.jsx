import { AppRoutes } from './routes/AppRoutes'
import { AppPreferencesProvider } from './contexts/AppPreferencesProvider'

function App() {
  return (
    <AppPreferencesProvider>
      <AppRoutes />
    </AppPreferencesProvider>
  )
}

export default App
