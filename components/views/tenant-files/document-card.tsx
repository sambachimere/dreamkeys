import { classNames } from '@/lib/classNames';
import {
  QuestionMarkCircleIcon,
  MinusIcon,
  ExclamationTriangleIcon,
  CloudArrowUpIcon,
} from '@heroicons/react/24/outline';

type DocumentCardProps = {
  children?: React.ReactNode;
};

export function DocumentCard({ children }: DocumentCardProps) {
  return (
    <div className="shadow-shadowDK mb-8 flex h-48 items-center justify-between gap-4 rounded-md p-4">
      {/* documents preview */}
      <div className="flex h-full w-1/5 min-w-[150px] items-center justify-center">
        <img
          className="w-full"
          src="/icons/identity_card.svg"
          alt="identity-card"
        />
      </div>

      {/* documents description */}
      <div className="flex h-full w-full flex-col justify-center gap-3">
        <div className="flex items-center gap-2 text-lg">
          <span className="">Pièce d'identité</span>
          <button>
            <QuestionMarkCircleIcon className="h-5 w-5 text-gray-400" />
          </button>
          <MinusIcon className="h-5 w-5 text-gray-600" />
          <div className="flex items-center gap-2 text-red-500">
            <ExclamationTriangleIcon className="h-5 w-5" />
            <span className="">Incomplet</span>
          </div>
        </div>
        <p className="text-md">
          Carte d'identité <span className="text-greenDK">(recto-verso)</span>{' '}
          OU passeport <span className="text-greenDK">(double page)</span> OU
          permis de conduire <span className="text-greenDK">(recto-verso)</span>{' '}
        </p>
      </div>

      {/* upload input */}
      <div className="flex h-full w-1/4 min-w-[180px] items-center justify-center">
        <div className="hover:text-greenDK flex w-full items-center justify-center text-gray-500">
          <label
            className={classNames(
              'flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-gray-400 p-4 text-center text-gray-400',
              'hover:border-greenDK hover:text-greenDK',
            )}
            htmlFor="documentName"
          >
            <CloudArrowUpIcon className="w-7" />
            <span className="text-xs">Cliquez ici pour télécharger</span>
          </label>
          <input
            style={{
              visibility: 'hidden',
              position: 'absolute',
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
