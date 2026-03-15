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

export const getArticleCommentsApi=(id:string)=>{
  return request.get(`/articles/${id}/comments`) as Promise<Types.Comment[]>;
}

// export const postCommentApi=()=>{}