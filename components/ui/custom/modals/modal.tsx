import { cn } from "@/lib/utils";
import { Dispatch, SetStateAction, useEffect } from "react";

type ModalProps = {
  children?: React.ReactNode;
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
  backdropClassnames?: string;
  className?: string;
  backdropClickThrough?: boolean;
};

export function Modal({
  children,
  showModal,
  setShowModal,
  backdropClassnames,
  className,
  backdropClickThrough = true,
}: ModalProps) {
  useEffect(() => {
    if (!showModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowModal(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showModal, setShowModal]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    if (!backdropClickThrough) {
      e.stopPropagation();
    }

    setShowModal(false);
  }

  return showModal ? (
    <div
      role="dialog"
      aria-modal="true"
      className={cn(
        backdropClassnames,
        "fixed inset-0 z-[100] flex h-full w-full items-center justify-center overscroll-contain bg-slate-950/45 px-4 backdrop-blur-[2px]",
      )}
      onClick={handleBackdropClick}
    >
      <div
        className={cn(className, "flex overscroll-contain items-center justify-center shadow-elevated")}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  ) : null;
}
