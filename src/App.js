import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Users from './Users';
import Posts from './Posts';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/posts/:userId" element={<Posts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;