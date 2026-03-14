// Front
export interface ArticleExplore {
  id: number;
  title: string;
  summary: string;
  author: string;
  views: string | number;
  likes: number;
  tags: string[];
  cover: string | null;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface ArticleRanking {
  id: number;
  title: string;
  views_count: number;
}

// export interface CreatorArticleItem {
//   id: number;
//   title: string;
//   time: string;
//   views: number;
//   reads: number;
//   likes: number;
//   status: number;
// }

// export interface ArticleListResponse {
//   list: CreatorArticleItem[];
//   total: number;
//   published: number;
//   drafts: number;
// }
