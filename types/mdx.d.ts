declare module "*.mdx" {
  export const project: {
    slug: string;
    title: string;
    summary: string;
    date?: string;
    thumbnail?: string;
    thumbnailAlt?: string;

    hideDetailThumbnail?: boolean;
    metric?: string;
    status?: string;
    technologies?: readonly string[];
  };
}
