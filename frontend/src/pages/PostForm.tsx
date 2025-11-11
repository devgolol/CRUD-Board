import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost, createPost, updatePost } from '../api/api';
import type { PostCreate, PostUpdate } from '../types/types';

function PostForm() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            loadPost();
        }
    }, [id]);

    const loadPost = async () => {
        try {
            setLoading(true);
            const data = await getPost(Number(id));
            setTitle(data.title);
            setAuthor(data.author);
            setContent(data.content);
        } catch (error) {
            console.error('게시글 조회 실패: ', error);
            alert('게시글을 불러오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim()) {
            alert('제목을 입력해주세요.');
            return;
        }
        if (!author.trim() && !isEditMode) {
            alert('작성자를 입력해주세요.');
            return;
        }
        if (!content.trim()) {
            alert('내용을 입력해주세요.');
            return;
        }

        try {
            setLoading(true);

            if (isEditMode) {
                const updateData: PostUpdate = {
                    title,
                    content,
                };
                await updatePost(Number(id), updateData);
                alert('게시글이 수정되었습니다.');
                navigate(`/posts/${id}`);
            } else {
                const newPost: PostCreate = {
                    title,
                    author,
                    content,
                };
                const createdPost = await createPost(newPost);
                alert('게시글이 작성되었습니다.');
                navigate(`/posts/${createdPost.id}`);
            }
        } catch (error) {
            console.error('게시글 저장 실패:', error);
            alert('게시글 저장에 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        if (window.confirm('작성을 취소하시겠습니까?')) {
            navigate(isEditMode ? `/posts/${id}` : '/');
        }
    };

    if (loading && isEditMode) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">로딩 중...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="py-4" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h1 className="text-center mb-4 fw-bold fs-2">
                {isEditMode ? '게시글 수정' : '새 게시글 작성'}
            </h1>

            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">제목</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="제목을 입력하세요"
                                className="form-control form-control-lg"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">작성자</label>
                            <input
                                type="text"
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                                placeholder="작성자 이름을 입력하세요"
                                disabled={isEditMode}
                                className="form-control"
                            />
                            {isEditMode && (
                                <div className="form-text">
                                    작성자는 수정할 수 없습니다.
                                </div>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">내용</label>
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="내용을 입력하세요"
                                rows={15}
                                className="form-control"
                            />
                        </div>

                        <div className="d-flex gap-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn btn-primary btn-lg flex-fill"
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                        저장 중...
                                    </>
                                ) : (
                                    <>{isEditMode ? '수정' : '작성'}</>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={loading}
                                className="btn btn-secondary btn-lg flex-fill"
                            >
                                취소
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default PostForm;
