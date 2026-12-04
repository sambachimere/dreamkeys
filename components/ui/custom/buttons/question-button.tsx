import { Mail } from "lucide-react";

export function QuestionButton() {
  return (
    <a
      href="mailto:contact@dreamkeys.fr"
      className="inline-flex h-10 items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <Mail className="h-4 w-4 text-stone-200" aria-hidden="true" />
      <span>Des questions ?</span>
    </a>
  );
}
