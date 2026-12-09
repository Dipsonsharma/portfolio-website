import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "learning-ml-by-building",
    title: "Learning machine learning by building",
    excerpt:
      "Prediction projects — loan approval, churn, membership conversion — taught me more than tutorials: start with the question, then the data.",
    date: "2026-10-19",
    readTime: "4 min read",
    content: [
      "I learn fastest when a problem is real enough to care about. Loan approval, telecom churn, and membership conversion are not abstract notebooks — they are decisions that affect people.",
      "Each project starts the same way: what is the question, what does the data actually contain, and what would a wrong prediction cost? That order matters more than picking a fashionable algorithm.",
      "The GitHub repos are a public trail of that practice. They are experiments, not finished products — and that is the point. I want the work to stay honest about limitations while still being useful.",
    ],
  },
  {
    slug: "responsible-ai-as-a-student",
    title: "Using AI without outsourcing judgement",
    excerpt:
      "AI is a tool for research and drafting. It is not a substitute for checking facts, understanding context, or owning the conclusion.",
    date: "2026-08-12",
    readTime: "5 min read",
    content: [
      "I use AI in my workflow — for prompting, drafting, and exploring unfamiliar topics — but I treat every output as a claim that still needs a human.",
      "That means verifying sources, noticing when an answer is too confident, and asking whether the result would still make sense for the people it might affect.",
      "As a student aiming at AI for development, this is not optional. Technology that skips judgement is not helpful; it is just fast.",
    ],
  },
  {
    slug: "from-php-to-data",
    title: "From PHP and C++ toward data",
    excerpt:
      "A practical computing foundation — Python, PHP, C, C++ — is what lets me move into machine learning without treating models as magic.",
    date: "2026-05-14",
    readTime: "4 min read",
    content: [
      "Before I cared about models, I cared about making programs run. PHP web work, C and C++ coursework, and small Python projects taught me how systems actually behave.",
      "That foundation is useful in machine learning. You still need to clean data, understand types, debug, and explain what a result means.",
      "I am in the fifth semester of my BSc. CSIT degree, and the direction is clear: keep the engineering habits, go deeper on data, and stay responsible with the tools.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
