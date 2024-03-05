import { classNames } from "@/lib/classNames";

type SaveFormButtonProps = {
  onSaveForm: () => void;
  buttonTitle: string;
  moreClassnames?: string;
};

export const SaveFormButton = ({ onSaveForm, buttonTitle, moreClassnames }: SaveFormButtonProps) => {
  return (
    // <div className="z-50 absolute bottom-10 left-0 right-0 bg-white border-t w-full h-20  flex items-center pl-5 sm:pl-10">
    // <div className="z-50 fixed bottom-0 left-0 lg:left-60 bg-white border-t w-full h-20  flex items-center pl-5 sm:pl-10">
    <div
      className={classNames(
        moreClassnames,
        "fixed bottom-0 left-0 z-50 flex h-20 w-full items-center border-t  bg-white pl-5 sm:pl-10 lg:left-60",
      )}
    >
      <button onClick={onSaveForm} className="rounded-full bg-greenDK px-4 py-2 text-white">
        {buttonTitle}
      </button>
    </div>
  );
};
