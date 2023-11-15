import { useState } from "react";
import { useRouter } from "next/navigation";

import { updateUserProfileByUserId } from "@/services/client/profile-service";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import { toast } from "@/components/UI/use-toast";
import { DeleteModal } from "@/components/UI/Modal/DeleteModal";
import { createClient } from "@/lib/supabase/client";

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
        title: "Votre compte a bien été supprimé. Vous allez être redirigé vers la page d'accueil.",
      });

      // router.push("/");
      router.refresh();
    } catch (error) {
      toast({
        title: "Une erreur est survenue lors de la suppression de votre compte. Veuillez réessayer ou nous contacter.",
        variant: "orange",
      });
    }
  }
  return (
    <div
      className="border-l-8 border-orange-600 rounded-md shadow-shadowDK cursor-pointer"
      onClick={() => setOpenDeleteAccordion(!openDeleteAccordion)}
    >
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-lg font-medium text-orangeDK">Supprimer mon compte</h2>
        <div className="border border-orangeDK p-2 rounded-full">
          {openDeleteAccordion ? (
            <ChevronUpIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
          ) : (
            <ChevronDownIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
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
            Vous n'êtes pas satisfait des services de DreamKeys ? Vous pouvez à tout moment supprimer votre compte. Attention,
            cette action est irréversible.
          </p>

          <button
            onClick={() => setOpenDeleteModal(!openDeleteModal)}
            className="px-4 py-2 bg-orangeDK text-white rounded-full mt-5"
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
