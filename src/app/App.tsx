import { RouterProvider } from 'react-router'

import { router } from './routes'
import { AppProvider } from './context/AppContext'
import { Toaster } from './components/ui/sonner'

function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />

      <Toaster
        position="top-center"
        richColors
        closeButton
      />
    </AppProvider>
  )
}

export default App