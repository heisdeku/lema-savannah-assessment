import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IPost } from "@/entities/interface";
import { useDeletePost } from "@/services/post/mutation";
import { Trash2Icon } from "lucide-react";
import { toast } from "sonner";

interface PostCardProps {
  post: IPost;
}

export const PostItem = ({ post }: PostCardProps) => {
  const mutation = useDeletePost(post?.userId);

  const handleDeletePost = async () => {
    mutation.mutate(post);
    toast.success("Post deleted successfully");
  };

  return (
    <Card className="relative flex flex-col h-[293px] border border-[#D5D7DA] shadow-md overflow-hidden rounded-[8px] text-[#535862]">
      <CardHeader className="flex-row justify-between gap-4">
        <CardTitle className="text-lg font-medium leading-5">
          {post?.title}
        </CardTitle>
        <Button
          role="button"
          className="absolute right-3 top-3 text-red-400 hover:text-red-600 p-0 m-0 size-1 z-10"
          onClick={handleDeletePost}
          size="icon"
          variant="ghost"
        >
          <Trash2Icon />
        </Button>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <p className="text-sm leading-5 overflow-hidden text-ellipsis whitespace-break-spaces h-full">
          {post?.body}
        </p>
      </CardContent>
    </Card>
  );
};
