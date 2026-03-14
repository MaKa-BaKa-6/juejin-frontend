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
