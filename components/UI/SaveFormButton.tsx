import { classNames } from "@/utils/classNames";

type SaveFormButtonProps = {
  onSaveForm: () => void;
  buttonTitle: string;
  moreClassnames?: string;
};

export const SaveFormButton = ({ onSaveForm, buttonTitle, moreClassnames }: SaveFormButtonProps) => {
  return (
    // <div className="z-50 absolute bottom-10 left-0 right-0 bg-white border-t w-full h-20  flex items-center pl-5 sm:pl-10">
    // <div className="z-50 fixed bottom-0 left-0 lg:left-72 bg-white border-t w-full h-20  flex items-center pl-5 sm:pl-10">
    <div
      className={classNames(
        moreClassnames,
        "z-50 fixed bottom-0 left-0 lg:left-72 bg-white border-t w-full h-20  flex items-center pl-5 sm:pl-10"
      )}
    >
      <button onClick={onSaveForm} className="px-4 py-2 bg-greenDK text-white rounded-full">
        {buttonTitle}
      </button>
    </div>
  );
};
