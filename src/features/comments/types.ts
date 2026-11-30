export type Comment = {
  id: number;
  instagramId: string;
  content: string;
  createdAt: Date;
};

export type NewComment = {
  instagramId: string;
  content: string;
  pageSlug?: string;
};
