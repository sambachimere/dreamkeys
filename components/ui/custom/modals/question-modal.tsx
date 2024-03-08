import { XMarkIcon } from '@heroicons/react/24/outline';
import { Dispatch, FormEvent, SetStateAction, useState } from 'react';
import { Modal } from '@/components/ui/custom/modals/modal';

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
};

export function QuestionModal({
  openModal,
  setOpenModal,
  onXMarkIconClick,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(event.currentTarget);

      // console.log("QuestionModal -> formData", formData.get("question"));

      const response = await fetch('/api/question', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      // console.log(result);
    } catch (error) {
      console.error(error);
      throw new Error(error);
    } finally {
      setLoading(false);
      setSuccess(true);
    }
  }

  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="shadow-shadowDK flex w-full flex-col gap-8 rounded-md border bg-white p-4 sm:w-1/2"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={onXMarkIconClick}
            className="group-hover:text-greenDK h-6 w-6 shrink-0 cursor-pointer text-gray-400"
            aria-hidden="true"
          />
        </div>
        {success ? (
          <div className="flex flex-col gap-5 px-5 pb-5">
            <div className="text-center text-xl">
              <p className="text-greenDK">
                Votre question a bien été envoyée !
              </p>
            </div>
            <div className="text-center">
              <p className="text-grayDK text-lg">
                Nous vous répondrons par email dans les plus brefs délais.
              </p>
            </div>
            <button
              onClick={() => setSuccess(false)}
              className="bg-greenDK rounded-full px-10 py-5 text-white"
            >
              Envoyer une autre question
            </button>
          </div>
        ) : (
          <div className="space-y-5 px-5 pb-5">
            <div className="text-center text-xl">
              <p className="text-greenDK">Posez-nous votre question !</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-semibold">Votre question</label>
                <textarea
                  name="question"
                  rows={5}
                  placeholder="Peut-on candidater à plusieurs appartements ?"
                  className="border-grayDK w-full rounded-[8px] border"
                />
              </div>

              <button
                type="submit"
                className="bg-greenDK rounded-full px-10 py-5 text-white"
                aria-disabled={loading}
                disabled={loading}
              >
                {loading ? 'Envoi en cours...' : 'Envoyer votre question'}
              </button>
            </form>
          </div>
        )}
      </div>
    </Modal>
  );
}
