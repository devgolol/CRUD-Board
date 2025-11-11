//게시글
export interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
    created_at: string;
}

//게시글 생성 요청
export interface PostCreate {
    title: string;
    content: string;
    author: string;
}

//게시글 수정 요청 타입
export interface PostUpdate {
    title?: string;
    content?: string;
}

//댓글
export interface Comment {
    id: number;
    post_id: number;
    content: string;
    author: string;
    created_at: string;
}

//댓글 생성 요청
export interface CommentCreate{
    content: string;
    author: string;
}

//댓글 수정 요청
export interface CommentUpdate{
    content?: string;
}

//게시글 상세
export interface PostDetail extends Post{
    comments: Comment[];
}