import './styles/App.css'
import { MeowFactList } from '@/widgets/MeowFactList'
import { MeowFactsOptions } from '@/widgets/MeowFactsOptions'

function App() {
    return (
        <div className="app">
            <MeowFactsOptions />
            <MeowFactList />
        </div>
    )
}

export default App
