import './index.css';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { PDFProcessor } from './pages/PDFProcessor';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/process-pdf" element={<PDFProcessor />} />
    </Routes>
  );
}

export default App;
