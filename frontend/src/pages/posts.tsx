import { Loader } from "@/components/global/loader";
import { NewPostModal } from "@/components/post/new-post-modal";
import { PostItem } from "@/components/post/post-item";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePostsQuery } from "@/services/post/query";
import { useUserQuery } from "@/services/user/query";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";

export const PostsPage = () => {
  const navigate = useNavigate();
  const { userId } = useParams();

  const [isModalOpen, setModalOpen] = useState(false);

  const { data: userPosts, isLoading: isPostsLoading } = usePostsQuery(
    userId as string
  );
  const { data: userData, isLoading: isUserDataLading } = useUserQuery(
    userId as string
  );

  if (isUserDataLading && isPostsLoading) {
    return (
      <div className="w-full h-full flex mt-24 justify-center items-center data-loading">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="p-0"
          size="sm"
        >
          <ArrowLeft />
          Back to Users
        </Button>
        <h2 className="text-3xl font-medium">{userData?.name}</h2>
        <p className="text-sm flex items-center gap-2">
          {userData?.email} <span className="text-2xl">•</span>{" "}
          {userPosts?.length ?? 0} Post{userPosts?.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 overflow-y-auto">
        <Card
          onClick={() => setModalOpen(true)}
          className="flex h-[293px] border border-dashed border-[#D5D7DA] shadow-md overflow-hidden rounded-[8px] text-[#535862] cursor-default select-none"
        >
          <CardContent className="flex-grow flex flex-col gap-y-2 justify-center items-center overflow-hidden">
            <PlusCircle className="size-6" />
            <p className="text-[#717680] leading-5 font-semibold">New Post</p>
          </CardContent>
        </Card>
        {userPosts?.map((post) => (
          <PostItem post={post} key={post.id} />
        ))}
        <NewPostModal open={isModalOpen} onOpenChange={setModalOpen} />
      </div>
    </div>
  );
};
