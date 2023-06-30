import { classNames } from "@/utils/classNames";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

type ModalProps = {
  children?: React.ReactNode;
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
  backdropClassnames?: string;
  className?: string;
};

export function Modal({ children, showModal, setShowModal, backdropClassnames, className }: ModalProps) {
  return (
    showModal && (
      <div
        className={classNames(
          backdropClassnames,
          "z-50 fixed top-0 left-0 w-full h-full flex justify-center items-center bg-[rgba(0,0,0,0.2)] px-4"
        )}
        onClick={() => setShowModal((curr) => !curr)}
      >
        <div className={classNames(className, "flex justify-center items-center")} onClick={(e) => e.stopPropagation()}>
          {children}
        </div>
      </div>
    )
  );
}
