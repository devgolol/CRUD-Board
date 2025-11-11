import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostForm from './pages/PostForm';

function App() {
  return (
    <BrowserRouter>
      <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
        {/* 네비게이션 바 */}
        <nav className="navbar navbar-dark bg-primary shadow-sm mb-4">
          <div className="container-fluid" style={{ maxWidth: '1600px', margin: '0 auto' }}>
            <Link to="/" className="navbar-brand fw-bold fs-3">
              CRUD 커뮤니티 게시판
            </Link>
          </div>
        </nav>

        {/* 메인 컨텐츠 */}
        <div className="container-fluid" style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 20px' }}>
          <Routes>
            <Route path='/' element={<PostList />} />
            <Route path='/posts/:id' element={<PostDetail />} />
            <Route path='/posts/new' element={<PostForm />} />
            <Route path='/posts/:id/edit' element={<PostForm />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
