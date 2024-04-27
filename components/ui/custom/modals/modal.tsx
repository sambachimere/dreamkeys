import { classNames } from "@/lib/classNames";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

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
  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    if (!backdropClickThrough) {
      e.stopPropagation();
    }

    setShowModal((curr) => !curr);
  }

  return showModal ? (
    <div
      className={classNames(
        backdropClassnames,
        "fixed left-0 top-0 z-[100] flex h-full w-full items-center justify-center bg-[rgba(0,0,0,0.2)] px-4",
      )}
      onClick={handleBackdropClick}
    >
      <div className={classNames(className, "flex items-center justify-center")} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  ) : null;
}
