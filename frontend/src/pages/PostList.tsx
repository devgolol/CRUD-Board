import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../api/api';
import type { Post } from '../types/types';

function PostList() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            setLoading(true);
            const data = await getPosts();
            setPosts(data);
        } catch (error) {
            console.error('게시글 목록 조회 실패: ', error);
            alert('게시글을 불러오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('ko-KR');
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">로딩 중...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold fs-2">게시판</h2>
                <Link to="/posts/new">
                    <button className="btn btn-success btn-lg">
                        새글 작성
                    </button>
                </Link>
            </div>

            {posts.length === 0 ? (
                <div className="alert alert-info text-center" role="alert">
                    게시글이 없습니다. 첫 번째 게시글을 작성해보세요!
                </div>
            ) : (
                <div className="row g-3">
                    {posts.map((post) => (
                        <div key={post.id} className="col-12">
                            <Link to={`/posts/${post.id}`} style={{ textDecoration: 'none' }}>
                                <div className="card border-2 shadow-sm h-100 hover-card" style={{ transition: 'all 0.3s' }}>
                                    <div className="card-body p-4">
                                        <h5 className="card-title fw-bold text-dark mb-3 fs-4">{post.title}</h5>
                                        <div className="d-flex gap-4 text-muted">
                                            <span className="d-flex align-items-center gap-1">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                                                    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                                                    <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                                                </svg>
                                                {post.author}
                                            </span>
                                            <span className="d-flex align-items-center gap-1">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-clock" viewBox="0 0 16 16">
                                                    <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/>
                                                    <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
                                                </svg>
                                                {formatDate(post.created_at)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PostList;
