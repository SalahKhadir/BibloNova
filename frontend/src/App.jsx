import AppRoutes from './routes/AppRoutes'
import BibloBot from './components/chat/BibloBot'

function App() {
  return (
    <div className="app-container">
      <AppRoutes />
      <BibloBot />
    </div>
  )
}

export default App
