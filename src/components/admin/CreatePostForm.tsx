"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FilePlus, UploadCloud } from "lucide-react";

type FormValues = {
  title: string;
  content: string;
  tags: string;
  category: string;
  featuredImage: FileList;
};

export function CreatePostForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    // Here you would typically handle the form submission,
    // like uploading the image and saving the post data.
    console.log(data);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Post Published!",
      description: "Your new blog post has been successfully published.",
    });

    setIsLoading(false);
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <FilePlus className="h-6 w-6 text-primary" />
          <CardTitle className="text-xl font-headline">
            Create a New Post
          </CardTitle>
        </div>
        <CardDescription>
          Fill out the form below to create a new blog post.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-grow">
        <CardContent className="space-y-4 flex-grow">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Your Post Title"
              {...register("title", { required: "Title is required." })}
              disabled={isLoading}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              placeholder="Write your amazing blog post here..."
              className="min-h-[300px]"
              {...register("content", { required: "Content is required." })}
              disabled={isLoading}
            />
            {errors.content && (
              <p className="text-sm text-destructive">
                {errors.content.message}
              </p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                placeholder="e.g., AI, Art, Tech"
                {...register("tags")}
                disabled={isLoading}
              />
               <p className="text-xs text-muted-foreground">Comma-separated tags.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
               <Select
                onValueChange={(value) => {
                  // This would be handled by react-hook-form's Controller,
                  // but for simplicity we're just setting it up visually.
                }}
                disabled={isLoading}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ai-news">AI News</SelectItem>
                  <SelectItem value="ai-design">AI Design</SelectItem>
                  <SelectItem value="ai-for-business">AI for Business</SelectItem>
                  <SelectItem value="ai-marketing">AI Marketing</SelectItem>
                  <SelectItem value="future-of-ai">Future of AI</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
           <div className="space-y-2">
            <Label htmlFor="featured-image">Featured Image</Label>
            <div className="flex items-center justify-center w-full">
                <label htmlFor="featured-image" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/75">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                    </div>
                    <Input id="featured-image" type="file" className="hidden" {...register("featuredImage")} disabled={isLoading} />
                </label>
            </div> 
           </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} size="lg">
            {isLoading ? "Publishing..." : "Publish Post"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
