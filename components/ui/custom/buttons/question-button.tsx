import { cn } from "@/lib/utils";
import { AvatarComp } from "@/components/ui/custom/avatar-comp";

export function QuestionButton() {
  return (
    <a
      href="mailto:contact@dreamkeys.com"
      target="_blank"
      className={cn(
        "text-md flex h-10 items-center gap-4 rounded-full border border-[#A8A8A8] bg-white px-4 py-6 font-semibold text-[#5B5B5B] hover:bg-[white] hover:text-[#5B5B5B] sm:text-lg",
      )}
    >
      <AvatarComp
        classnames="h-9 w-9 text-white text-sm"
        avatarImage="/images/stephanie.webp"
        avatarFallbackClassnames="bg-pinkDK"
        initials="S"
      />
      <p>Des questions ?</p>
    </a>
  );
}
