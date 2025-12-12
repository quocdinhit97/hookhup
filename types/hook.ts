export type Category =
  | "code-quality"
  | "testing"
  | "security"
  | "observability"
  | "workflow"
  | "ai-enhancement"
  | "utilities";

export interface Hook {
  id: string;
  name: string;
  description: string;
  category: Category;
  repoUrl: string;
  repoOwner: string;
  language: string;
}

export interface HooksData {
  hooks: Hook[];
}
