import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SectionOverview from './pages/SectionOverview';
import DeepDiveInsight from './pages/DeepDiveInsight';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<SectionOverview />} />
          <Route path="/insights" element={<DeepDiveInsight />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
