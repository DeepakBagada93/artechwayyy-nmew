"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { generateHeadline } from "@/ai/flows/generate-headline";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type FormValues = {
  blogPostContent: string;
};

export function HeadlineGenerator() {
  const [headline, setHeadline] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setHeadline(null);
    try {
      const result = await generateHeadline({
        blogPostContent: data.blogPostContent,
      });
      setHeadline(result.headline);
      toast({
        title: "Headline Generated",
        description: "A new headline has been successfully created.",
      });
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate headline. Please try again.",
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Wand2 className="h-6 w-6 text-primary" />
          <CardTitle className="text-xl font-headline">
            AI Headline Generator
          </CardTitle>
        </div>
        <CardDescription>
          Generate catchy headlines for your blog posts using AI.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-grow">
        <CardContent className="space-y-4 flex-grow">
          <div className="space-y-2">
            <Label htmlFor="blogPostContent">Blog Post Content</Label>
            <Textarea
              id="blogPostContent"
              placeholder="Paste your blog post content here..."
              className="min-h-[200px]"
              {...register("blogPostContent", {
                required: "Content is required.",
              })}
              disabled={isLoading}
            />
            {errors.blogPostContent && (
              <p className="text-sm text-destructive">
                {errors.blogPostContent.message}
              </p>
            )}
          </div>
          {headline && (
            <div className="space-y-2 rounded-md border border-primary/20 bg-primary/5 p-4">
              <Label>Generated Headline:</Label>
              <p className="font-medium text-primary-foreground bg-primary rounded px-2 py-1">
                {headline}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Generating..." : "Generate Headline"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
