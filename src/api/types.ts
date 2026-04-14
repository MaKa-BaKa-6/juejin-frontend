//user
export interface BaseUser {
  id: number;
  username: string;
  avatar?: string;
}

export interface UserProfile extends BaseUser {
  fans_count?: number;
  follow_count?: number;
  article_count?: number;
  total_views?: number;
  create_days?: number;
}

export interface LoginResponse {
  access_token: string;
  user: UserProfile;
}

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

export interface ArticleDetail {
  id: number;
  title: string;
  content: string;
  views_count: number;
  likes_count: number;
  comments_count: number;
  publish_time: string;
  tags: string[];
  user: {
    id: number;
    username: string;
    avatar: string;
    fans_count: number;
    juejin_power: number;
    article_count: number;
    total_views: number;
  };
}

export interface Comment {
  id: number;
  content: string;
  likes: number;
  time: string;
  user: {
    id: number;
    username: string;
    avatar: string;
  };
  reply_to_user?: {
    id: number;
    username: string;
  };
  replies?: Comment[];
}
