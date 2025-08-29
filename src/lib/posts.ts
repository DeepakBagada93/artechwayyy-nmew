
const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export const posts = [
  {
    slug: generateSlug("The Intersection of Generative AI and Modern Art"),
    imageUrl: "https://picsum.photos/600/400",
    imageHint: "abstract art",
    title: "The Intersection of Generative AI and Modern Art",
    summary:
      "Exploring how new AI models are revolutionizing the art world, creating pieces that challenge our perception of creativity.",
    content: "Full blog post content goes here. This is a longer version of the summary, diving deep into the intersection of generative AI and modern art. We'll explore various AI models, their impact on artistic styles, and the philosophical questions that arise. We'll also showcase some stunning examples of AI-generated art. The world of art is changing, and AI is at the forefront of this revolution. Join us as we explore this exciting new frontier and what it means for artists and art lovers alike.",
    tags: "Generative AI, Modern Art, Creativity",
    date: "2023-10-27",
    category: "AI Design",
    status: "Published",
  },
  {
    slug: generateSlug("AI in Business: A Guide to Boosting Productivity"),
    imageUrl: "https://picsum.photos/601/400",
    imageHint: "business meeting",
    title: "AI in Business: A Guide to Boosting Productivity",
    summary:
      "Discover practical ways to integrate AI tools into your business operations for enhanced efficiency and decision-making.",
    content: "This comprehensive guide will walk you through the various ways AI can boost productivity in your business. From automating repetitive tasks to providing deep data insights, AI is a game-changer. We'll cover specific tools and strategies you can implement today to start seeing results. Whether you're a small startup or a large corporation, this post will provide valuable information to help you leverage the power of AI.",
    tags: "AI, Business, Productivity, Technology",
    date: "2023-10-24",
    category: "AI for Business",
    status: "Published",
  },
  {
    slug: generateSlug("What's Next for AI? Predictions for the Coming Decade"),
    imageUrl: "https://picsum.photos/600/401",
    imageHint: "futuristic technology",
    title: "What's Next for AI? Predictions for the Coming Decade",
    summary:
      "A deep dive into the trends and breakthroughs that will shape the future of artificial intelligence and its impact on society.",
    content: "Artificial intelligence is evolving at an exponential rate. In this post, we'll look at the most promising trends and make some bold predictions for the next ten years. From advancements in natural language processing to the rise of autonomous systems, we'll cover the technologies that are set to redefine our world. What will society look like in 2033? This post explores the possibilities.",
    tags: "AI, Future, Technology, Predictions",
    date: "2023-10-21",
    category: "Future of AI",
    status: "Published",
  },
  {
    slug: generateSlug("The Ethics of AI-Generated Content"),
    imageUrl: "https://picsum.photos/601/401",
    imageHint: "scales of justice",
    title: "The Ethics of AI-Generated Content",
    summary:
      "As AI becomes more capable of creating content, what are the ethical implications we need to consider?",
    content: "The rise of AI-generated content raises a host of ethical questions. Who owns the copyright to AI art? How do we combat misinformation when fake text and images are so easy to create? This article delves into the complex ethical landscape of AI content generation. We will discuss the challenges and potential solutions, and why it's crucial to have these conversations now.",
    tags: "AI, Ethics, Content Creation, Misinformation",
    date: "2023-10-19",
    category: "Future of AI",
    status: "Draft",
  },
];
