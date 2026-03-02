import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import SubjectDetail from './pages/SubjectDetail';
import ContentList from './pages/ContentList';
import Favorites from './pages/Favorites';
import Stats from './pages/Stats';
import Settings from './pages/Settings';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="favorites" element={<Favorites />} />
                    <Route path="stats" element={<Stats />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="subject/:id" element={<SubjectDetail />} />
                    <Route path="subject/:id/:type" element={<ContentList />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
