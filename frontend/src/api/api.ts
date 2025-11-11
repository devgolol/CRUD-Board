import axios from "axios";
import type { Post, PostCreate, PostUpdate, PostDetail, Comment, CommentCreate, CommentUpdate } from "../types/types";

// axios 생성
const api = axios.create({
    baseURL: 'http://localhost:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// ===== 게시글 API =====


//게시글 목록 조회
export const getPosts = async (skip: number = 0, limit: number = 20): Promise<Post[]> => {
    const response = await api.get(`/api/posts?skip=${skip}&limit=${limit}`);
    return response.data;
};

//게시글 상세 조회(댓글 포함)
export const getPost = async (postId: number): Promise<PostDetail> => {
    const response = await api.get(`/api/posts/${postId}`);
    return response.data;
};

//게시글 생성
export const createPost = async (post: PostCreate): Promise<Post> => {
    const response = await api.post('/api/posts', post);
    return response.data;
};

//게시글 수정
export const updatePost = async (postId: number, post: PostUpdate): Promise<Post> => {
    const response = await api.put(`/api/posts/${postId}`, post);
    return response.data;
};

//게시글 삭제
export const deletePost = async(postId: number): Promise<void> => {
    await api.delete(`/api/posts/${postId}`);
};

// ===== 댓글 API =====

//댓글 목록 조회
export const getComments = async(postId: number): Promise<Comment[]> => {
    const response = await api.get(`/api/posts/${postId}/comments`);
    return response.data;
};

//댓글 생성
export const createComment = async(postId: number, comment: CommentCreate): Promise<Comment> => {
    const response = await api.post(`/api/posts/${postId}/comments`, comment);
    return response.data;
};

//댓글 수정
export const updateComment = async(commentId: number, comment: CommentUpdate): Promise<Comment> => {
    const response = await api.put(`/api/comments/${commentId}`, comment);
    return response.data;
};

//댓글 삭제
export const deleteComment = async(commentId: number): Promise<void> => {
    await api.delete(`/api/comments/${commentId}`);
};