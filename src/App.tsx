import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard1 from './components/dashboards/Dashboard1';
import Dashboard2 from './components/dashboards/Dashboard2';
import Dashboard3 from './components/dashboards/Dashboard3';
import Dashboard4 from './components/dashboards/Dashboard4';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard1 />} />
        <Route path="/setup" element={<Dashboard2 />} />
        <Route path="/visualization" element={<Dashboard3 />} />
        <Route path="/results" element={<Dashboard4 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
