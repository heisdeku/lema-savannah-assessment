import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel } from "../ui/form";
import { Textarea } from "../ui/textarea";

const createPostSchema = z.object({
  title: z.string().min(2),
  body: z.string().min(2),
});

type CreatePost = z.infer<typeof createPostSchema>;

interface NewPostModalProps {
  open: boolean;
  onOpenChange: (value: boolean) => void;
}

export function NewPostModal(props: NewPostModalProps) {
  const form = useForm<CreatePost>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  const onSubmit = (values: CreatePost) => {
    console.log(values);
  };

  return (
    <Dialog open={props?.open} onOpenChange={props?.onOpenChange}>
      <Form {...form}>
        <DialogContent className="max-w:w-1/2 md:max-w-[680px]">
          <DialogHeader>
            <DialogTitle>New Post</DialogTitle>
          </DialogHeader>
          <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="name" className="text-right">
                    Name
                  </FormLabel>
                  <Input
                    {...field}
                    placeholder="Give your post a title"
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="body"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="name" className="text-right">
                    Post Content
                  </FormLabel>
                  <Textarea
                    {...field}
                    placeholder="Write something mind blowing"
                    value={field.value}
                    onChange={field.onChange}
                    className="min-h-44"
                  />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                variant={"outline"}
                onClick={() => props?.onOpenChange(false)}
                type="button"
              >
                Cancel
              </Button>
              <Button
                disabled={!form.formState.isValid}
                variant={"default"}
                className="bg-[#334155] text-white"
                type="submit"
              >
                Publish
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Form>
    </Dialog>
  );
}
