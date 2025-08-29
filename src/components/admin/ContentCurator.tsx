"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { curateContent } from "@/ai/flows/content-curation";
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
import { Badge } from "@/components/ui/badge";
import { Tags } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type FormValues = {
  title: string;
  content: string;
};

type CurationResult = {
  category: string;
  summary: string;
};

export function ContentCurator() {
  const [result, setResult] = useState<CurationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    try {
      const curationResult = await curateContent(data);
      setResult(curationResult);
      toast({
        title: "Content Curated",
        description: "Category and summary have been generated.",
      });
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to curate content. Please try again.",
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
          <Tags className="h-6 w-6 text-primary" />
          <CardTitle className="text-xl font-headline">
            AI Content Curator
          </CardTitle>
        </div>
        <CardDescription>
          Automatically categorize and summarize new blog posts.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-grow">
        <CardContent className="space-y-4 flex-grow">
          <div className="space-y-2">
            <Label htmlFor="title">Post Title</Label>
            <Input
              id="title"
              placeholder="e.g., The Future of AI in Art"
              {...register("title", { required: "Title is required." })}
              disabled={isLoading}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Post Content</Label>
            <Textarea
              id="content"
              placeholder="Paste your blog post content here..."
              className="min-h-[200px]"
              {...register("content", { required: "Content is required." })}
              disabled={isLoading}
            />
            {errors.content && (
              <p className="text-sm text-destructive">
                {errors.content.message}
              </p>
            )}
          </div>
          {result && (
            <div className="space-y-4 rounded-md border border-primary/20 bg-primary/5 p-4">
              <h4 className="font-medium text-foreground">Curation Result:</h4>
              <div className="space-y-2">
                <Label>Suggested Category:</Label>
                <Badge variant="secondary">{result.category}</Badge>
              </div>
              <div className="space-y-2">
                <Label>Generated Summary:</Label>
                <p className="text-sm text-muted-foreground italic">
                  "{result.summary}"
                </p>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Curating..." : "Curate Content"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
