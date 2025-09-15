import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from "./Views/Home/Home.jsx"
import NewToDo from './Views/NewToDo/NewToDo.jsx';

import { BrowserRouter, Routes, Route } from 'react-router';
import App from './Views/Home/Home.jsx';

const root = createRoot(document.getElementById('root')).render
(<BrowserRouter>
    <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/new' element={<NewToDo />}></Route>
    </Routes>
</BrowserRouter>
);
