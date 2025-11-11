import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost, deletePost, createComment, updateComment, deleteComment } from '../api/api';
import type { PostDetail, CommentCreate, CommentUpdate, Comment } from '../types/types';

function PostDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [post, setPost] = useState<PostDetail | null>(null);
    const [loading, setLoading] = useState(true);

    const [commentContent, setCommentContent] = useState('');
    const [commentAuthor, setCommentAuthor] = useState('');

    const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
    const [editContent, setEditContent] = useState('');

    useEffect(() => {
        loadPost();
    }, [id]);

    const loadPost = async () => {
        try {
            setLoading(true);
            const data = await getPost(Number(id));
            setPost(data);
        } catch (error) {
            console.error('게시글 조회 실패: ', error);
            alert('게시글을 불러오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleDeletePost = async () => {
        if (!window.confirm('게시글을 삭제하시겠습니까?')) {
            return;
        }
        try {
            await deletePost(Number(id));
            alert('게시글이 삭제되었습니다.');
            navigate('/');
        } catch (error) {
            console.error('게시글 삭제 실패: ', error);
            alert('게시글 삭제에 실패했습니다.');
        }
    };

    const handleCreateComment = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!commentContent.trim()) {
            alert('댓글 내용을 입력해주세요.');
            return;
        }
        if (!commentAuthor.trim()) {
            alert('작성자를 입력해주세요.');
            return;
        }

        try {
            const newComment: CommentCreate = {
                content: commentContent,
                author: commentAuthor,
            };
            await createComment(Number(id), newComment);
            setCommentContent('');
            setCommentAuthor('');
            loadPost();
        } catch (error) {
            console.error('댓글 작성 실패:', error);
            alert('댓글 작성에 실패했습니다.');
        }
    };

    const startEditComment = (comment: Comment) => {
        setEditingCommentId(comment.id);
        setEditContent(comment.content);
    };

    const cancelEditComment = () => {
        setEditingCommentId(null);
        setEditContent('');
    };

    const handleUpdateComment = async (commentId: number) => {
        if (!editContent.trim()) {
            alert('댓글 내용을 입력해주세요.');
            return;
        }

        try {
            const updateData: CommentUpdate = {
                content: editContent,
            };
            await updateComment(commentId, updateData);
            setEditingCommentId(null);
            setEditContent('');
            loadPost();
        } catch (error) {
            console.error('댓글 수정 실패: ', error);
            alert('댓글 수정에 실패했습니다.');
        }
    };

    const handleDeleteComment = async (commentId: number) => {
        if (!window.confirm('댓글을 삭제하시겠습니까?')) {
            return;
        }

        try {
            await deleteComment(commentId);
            loadPost();
        } catch (error) {
            console.error('댓글 삭제 실패:', error);
            alert('댓글 삭제에 실패했습니다.');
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

    if (!post) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger text-center">
                    게시글을 찾을 수 없습니다.
                </div>
            </div>
        );
    }

    return (
        <div className="py-4" style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* 게시글 */}
            <div className="card shadow-sm mb-4">
                <div className="card-body p-4">
                    <h1 className="card-title fw-bold mb-3">{post.title}</h1>
                    <div className="d-flex gap-3 text-muted mb-3 pb-3 border-bottom">
                        <span><i className="bi bi-person-circle"></i> {post.author}</span>
                        <span><i className="bi bi-clock"></i> {formatDate(post.created_at)}</span>
                    </div>
                    <div className="card-text mb-4 p-3 bg-light rounded" style={{ whiteSpace: 'pre-wrap', minHeight: '200px', lineHeight: '1.8' }}>
                        {post.content}
                    </div>

                    <div className="d-flex gap-2">
                        <Link to={`/posts/${id}/edit`} className="btn btn-success">
                            수정
                        </Link>
                        <button onClick={handleDeletePost} className="btn btn-danger">
                            삭제
                        </button>
                        <Link to="/" className="btn btn-secondary">
                            목록
                        </Link>
                    </div>
                </div>
            </div>

            {/* 댓글 섹션 */}
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <h2 className="h4 fw-bold mb-4">댓글 ({post.comments.length})</h2>

                    {/* 댓글 작성 폼 */}
                    <div className="card bg-light mb-4">
                        <div className="card-body">
                            <h3 className="h6 fw-semibold mb-3">댓글 작성</h3>
                            <form onSubmit={handleCreateComment}>
                                <div className="mb-2">
                                    <input
                                        type="text"
                                        value={commentAuthor}
                                        onChange={(e) => setCommentAuthor(e.target.value)}
                                        placeholder="작성자"
                                        className="form-control"
                                    />
                                </div>
                                <div className="mb-2">
                                    <textarea
                                        value={commentContent}
                                        onChange={(e) => setCommentContent(e.target.value)}
                                        placeholder="댓글을 입력하세요"
                                        rows={3}
                                        className="form-control"
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary">
                                    댓글 작성
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* 댓글 목록 */}
                    {post.comments.length === 0 ? (
                        <div className="alert alert-info text-center">
                            댓글이 없습니다. 첫 댓글을 작성해보세요!
                        </div>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {post.comments.map((comment) => (
                                <div key={comment.id} className="card">
                                    <div className="card-body">
                                        {editingCommentId === comment.id ? (
                                            // 수정 모드
                                            <>
                                                <textarea
                                                    value={editContent}
                                                    onChange={(e) => setEditContent(e.target.value)}
                                                    rows={3}
                                                    className="form-control mb-2"
                                                />
                                                <div className="d-flex gap-2">
                                                    <button
                                                        onClick={() => handleUpdateComment(comment.id)}
                                                        className="btn btn-sm btn-success"
                                                    >
                                                        저장
                                                    </button>
                                                    <button
                                                        onClick={cancelEditComment}
                                                        className="btn btn-sm btn-secondary"
                                                    >
                                                        취소
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            // 일반 모드
                                            <>
                                                <div className="d-flex justify-content-between align-items-start mb-2">
                                                    <div>
                                                        <span className="fw-bold me-2">{comment.author}</span>
                                                        <small className="text-muted">{formatDate(comment.created_at)}</small>
                                                    </div>
                                                </div>
                                                <p className="card-text mb-2" style={{ whiteSpace: 'pre-wrap' }}>
                                                    {comment.content}
                                                </p>
                                                <div className="d-flex gap-2">
                                                    <button
                                                        onClick={() => startEditComment(comment)}
                                                        className="btn btn-sm btn-warning"
                                                    >
                                                        수정
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteComment(comment.id)}
                                                        className="btn btn-sm btn-danger"
                                                    >
                                                        삭제
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default PostDetailPage;
