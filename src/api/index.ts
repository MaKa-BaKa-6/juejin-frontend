import type * as Types from "./types";
import request from "@/utils/request";

// Front
export const getExploreArticlesApi = (params: { category?: string; offset: number; limit: number }) => {
  return request.get("/articles/explore", { params }) as Promise<Types.ArticleExplore[]>;
};

export const getCategoriesApi = () => {
  return request.get("/categories") as Promise<Types.Category[]>;
};

export const getArticleRankingApi = () => {
  return request.get("/articles/ranking") as Promise<Types.ArticleRanking[]>;
};

export const getArticleDetailApi = (id: string) => {
  return request.get(`/articles/${id}`) as Promise<Types.ArticleDetail>;
};

export const getArticleCommentsApi = (id: string) => {
  return request.get(`/articles/${id}/comments`) as Promise<Types.Comment[]>;
};

// export const postCommentApi=()=>{}

// user 用户接口
export const loginApi = (data: { phone: string; password: string; remember: boolean }) => request.post("/auth/login", data) as Promise<Types.LoginResponse>;

export const sendEmailCodeApi = (data: { email: string }) => request.post("/auth/send-code", data);

export const emailLoginApi = (data: { email: string; code: string; remember: boolean }) =>
  request.post("/auth/email-login", data) as Promise<Types.LoginResponse>;

export const registerApi = (data: { phone: string; password: string }) => request.post("/auth/register", data);
