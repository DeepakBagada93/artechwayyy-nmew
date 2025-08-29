"use client";

import { useEffect, useState } from "react";
import { useForm, type SubmitHandler, Controller } from "react-hook-form";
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
import { FilePlus, Sparkles, UploadCloud } from "lucide-react";
import { generateBlogPost } from "@/ai/flows/generate-blog-post";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type FormValues = {
  title: string;
  slug: string;
  content: string;
  tags: string;
  category: string;
  featuredImage: FileList;
};

const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export function CreatePostForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const { toast } = useToast();
  const supabase = createClient();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      slug: "",
      content: "",
      tags: "",
      category: "",
    },
  });

  const titleValue = watch("title");

  useEffect(() => {
    const slug = generateSlug(titleValue);
    setValue("slug", slug);
  }, [titleValue, setValue]);

  const handleGenerateWithAi = async () => {
    if (!titleValue) {
      toast({
        title: "Title is required",
        description: "Please enter a title to generate content with AI.",
        variant: "destructive",
      });
      return;
    }

    setIsAiGenerating(true);
    try {
      const result = await generateBlogPost({ title: titleValue });
      if (result) {
        setValue("content", result.content);
        setValue("tags", result.tags);
        toast({
          title: "AI Content Generated!",
          description: "The blog content and tags have been filled in for you.",
        });
      }
    } catch (error) {
      console.error("AI Generation Error:", error);
      toast({
        title: "AI Generation Failed",
        description:
          "There was an error generating content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAiGenerating(false);
    }
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);

    try {
      const imageFile = data.featuredImage[0];
      if (!imageFile) {
        throw new Error("Featured image is required.");
      }

      // 1. Upload image to Supabase Storage
      const filePath = `public/${data.slug}-${imageFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from("post_images")
        .upload(filePath, imageFile);

      if (uploadError) {
        console.error("Image upload error:", uploadError);
        throw new Error(`Image upload failed: ${uploadError.message}`);
      }

      // 2. Get public URL of the uploaded image
      const { data: publicUrlData } = supabase.storage
        .from("post_images")
        .getPublicUrl(filePath);

      if (!publicUrlData) {
        throw new Error("Could not get public URL for the image.");
      }
      const imageUrl = publicUrlData.publicUrl;

      // 3. Insert post data into the 'posts' table
      const { error: insertError } = await supabase.from("posts").insert([
        {
          title: data.title,
          slug: data.slug,
          content: data.content,
          tags: data.tags,
          category: data.category,
          image_url: imageUrl,
          // You might want to add author_id if you have user management
        },
      ]);

      if (insertError) {
        console.error("Database insert error:", insertError);
        throw new Error(`Failed to save post: ${insertError.message}`);
      }

      toast({
        title: "Post Published!",
        description: "Your new blog post has been successfully published.",
      });

      reset();
      router.push("/admin/posts");

    } catch (error: any) {
      console.error("Form submission error:", error);
      toast({
        title: "Submission Failed",
        description: error.message || "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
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
          Fill out the form below or use AI to generate a post.
        </CardDescription>
      </CardHeader>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col flex-grow"
      >
        <CardContent className="space-y-4 flex-grow">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Your Post Title"
              {...register("title", { required: "Title is required." })}
              disabled={isLoading || isAiGenerating}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>
          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleGenerateWithAi}
              disabled={isAiGenerating || !titleValue}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              {isAiGenerating ? "Generating..." : "Generate with AI"}
            </Button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              placeholder="your-post-slug"
              {...register("slug", { required: "Slug is required." })}
              readOnly
              className="bg-muted/50"
            />
            {errors.slug && (
              <p className="text-sm text-destructive">{errors.slug.message}</p>
            )}
             <p className="text-xs text-muted-foreground">URL-friendly version of the title.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              placeholder="Write your amazing blog post here, or generate it with AI."
              className="min-h-[300px]"
              {...register("content", { required: "Content is required." })}
              disabled={isLoading || isAiGenerating}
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
                disabled={isLoading || isAiGenerating}
              />
              <p className="text-xs text-muted-foreground">
                Comma-separated tags.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Controller
                name="category"
                control={control}
                rules={{ required: "Category is required." }}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isLoading || isAiGenerating}
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AI News">AI News</SelectItem>
                      <SelectItem value="AI Design">AI Design</SelectItem>
                      <SelectItem value="AI for Business">
                        AI for Business
                      </SelectItem>
                      <SelectItem value="AI Marketing">AI Marketing</SelectItem>
                      <SelectItem value="Future of AI">Future of AI</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
               {errors.category && (
              <p className="text-sm text-destructive">{errors.category.message}</p>
            )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="featuredImage">Featured Image</Label>
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="featuredImage"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/75"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or
                    drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    SVG, PNG, JPG or GIF
                  </p>
                </div>
                <Input
                  id="featuredImage"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  {...register("featuredImage", { required: "Featured image is required."})}
                  disabled={isLoading || isAiGenerating}
                />
              </label>
            </div>
             {errors.featuredImage && (
              <p className="text-sm text-destructive">{errors.featuredImage.message}</p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            disabled={isLoading || isAiGenerating}
            size="lg"
          >
            {isLoading ? "Publishing..." : "Publish Post"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

    