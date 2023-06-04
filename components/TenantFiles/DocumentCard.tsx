import { classNames } from "@/utils/classNames";
import { QuestionMarkCircleIcon, MinusIcon, ExclamationTriangleIcon, CloudArrowUpIcon } from "@heroicons/react/24/outline";

type DocumentCardProps = {
  children?: React.ReactNode;
};

export function DocumentCard({ children }: DocumentCardProps) {
  return (
    <div className="flex justify-between items-center gap-4 rounded-md shadow-shadowDK mb-8 p-4 h-48">
      {/* documents preview */}
      <div className="min-w-[150px] w-1/5 flex justify-center items-center h-full">
        <img className="w-full" src="/svg/identity_card.svg" alt="identity-card" />
      </div>

      {/* documents description */}
      <div className="w-full h-full flex flex-col justify-center gap-3">
        <div className="flex items-center gap-2 text-lg">
          <span className="">Pièce d'identité</span>
          <button>
            <QuestionMarkCircleIcon className="w-5 h-5 text-gray-400" />
          </button>
          <MinusIcon className="w-5 h-5 text-gray-600" />
          <div className="flex items-center gap-2 text-red-500">
            <ExclamationTriangleIcon className="w-5 h-5" />
            <span className="">Incomplet</span>
          </div>
        </div>
        <p className="text-md">
          Carte d'identité <span className="text-greenDK">(recto-verso)</span> OU passeport{" "}
          <span className="text-greenDK">(double page)</span> OU permis de conduire{" "}
          <span className="text-greenDK">(recto-verso)</span>{" "}
        </p>
      </div>

      {/* upload input */}
      <div className="min-w-[180px] w-1/4 flex justify-center items-center h-full">
        <div className="w-full flex justify-center items-center text-gray-500 hover:text-greenDK">
          <label
            className={classNames(
              "w-full h-full flex flex-col justify-center items-center text-center p-4 border border-dashed rounded-lg border-gray-400 text-gray-400 cursor-pointer",
              "hover:border-greenDK hover:text-greenDK"
            )}
            htmlFor="documentName"
          >
            <CloudArrowUpIcon className="w-7" />
            <span className="text-xs">Cliquez ici pour télécharger</span>
          </label>
          <input
            style={{
              visibility: "hidden",
              position: "absolute",
            }}
            type="file"
            accept="image/*, application/pdf"
            id="documentName"
            // onChange={handleDocumentUpload}
          />
        </div>
      </div>
    </div>
  );
}
