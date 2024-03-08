import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { updateUserProfileByUserId } from '@/services/client/profile-service';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { toast } from '@/components/ui/use-toast';
import { DeleteModal } from '@/components/ui/custom/modals/delete-modal';
import { createClient } from '@/lib/supabase/client';

export function DeleteAccount({ session, userProfile }) {
  const supabase = createClient();
  const router = useRouter();
  const [openDeleteAccordion, setOpenDeleteAccordion] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  async function handleDeleteAccount() {
    try {
      await supabase.auth.signOut();

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
          to_be_deleted: true,
        },
      });

      toast({
        title:
          "Votre compte a bien été supprimé. Vous allez être redirigé vers la page d'accueil.",
      });

      // router.push("/");
      router.refresh();
    } catch (error) {
      toast({
        title:
          'Une erreur est survenue lors de la suppression de votre compte. Veuillez réessayer ou nous contacter.',
        variant: 'orange',
      });
    }
  }
  return (
    <div
      className="shadow-shadowDK cursor-pointer rounded-md border-l-8 border-orange-600"
      onClick={() => setOpenDeleteAccordion(!openDeleteAccordion)}
    >
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-orangeDK text-lg font-medium">
          Supprimer mon compte
        </h2>
        <div className="border-orangeDK rounded-full border p-2">
          {openDeleteAccordion ? (
            <ChevronUpIcon
              className="text-orangeDK h-6 w-6"
              aria-hidden="true"
            />
          ) : (
            <ChevronDownIcon
              className="text-orangeDK h-6 w-6"
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {openDeleteAccordion ? (
        <div
          className="p-5"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <p>
            Vous n'êtes pas satisfait des services de DreamKeys ? Vous pouvez à
            tout moment supprimer votre compte. Attention, cette action est
            irréversible.
          </p>

          <button
            onClick={() => setOpenDeleteModal(!openDeleteModal)}
            className="bg-orangeDK mt-5 rounded-full px-4 py-2 text-white"
          >
            Supprimer mon compte
          </button>
        </div>
      ) : null}
      <DeleteModal
        openModal={openDeleteModal}
        setOpenModal={() => setOpenDeleteModal(!openDeleteModal)}
        text="votre compte"
        handleDelete={handleDeleteAccount}
      />
    </div>
  );
}
