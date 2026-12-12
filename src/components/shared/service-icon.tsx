import { Bot, Code2, Compass, Database, Workflow, type LucideProps } from "lucide-react";
import type { ServiceIcon as Name } from "@/content/services";

const map = { bot: Bot, code: Code2, workflow: Workflow, database: Database, compass: Compass } as const;

export function ServiceIcon({ name, ...props }: { name: Name } & LucideProps) {
  const Icon = map[name];
  return <Icon aria-hidden strokeWidth={1.5} {...props} />;
}
