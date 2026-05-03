import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Quizzes from './pages/Quizzes';
import MapPage from './pages/MapPage';
import Tips from './pages/Tips';
import Forum from './pages/Forum';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/quizzes" element={<Quizzes />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/forum" element={<Forum />} />
      </Routes>
    </Layout>
  );
}
