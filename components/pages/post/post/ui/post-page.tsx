import { PostContent } from '@widgets/post-content/ui/post-content'

export type PostPageProps = {
  post: string | string[]
}

export const PostPage: React.FC<PostPageProps> = ({ post }) => {
  return <PostContent post={post} />
}
