import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp } from "lucide-react";

import { updateUserProfileByUserId } from "@/services/client/profile-service";
import { toast } from "@/components/ui/use-toast";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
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
        title: "Votre compte a bien été supprimé.",
      });

      router.refresh();
    } catch (error) {
      toast({
        title: "Une erreur est survenue lors de la suppression de votre compte. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white shadow-surface">
      <button
        type="button"
        onClick={() => setOpenDeleteAccordion((prev) => !prev)}
        aria-expanded={openDeleteAccordion}
        className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK"
      >
        <div>
          <h2 className="text-sm font-semibold text-darkBlueDK">Supprimer mon compte</h2>
          <p className="text-xs text-slate-500">Clôturer définitivement votre espace locataire DreamKeys.</p>
        </div>
        {openDeleteAccordion ? (
          <ChevronUp className="h-4 w-4 text-slate-500" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
        )}
      </button>

      {openDeleteAccordion ? (
        <div className="space-y-4 border-t border-slate-100 px-6 py-4">
          <p className="text-sm text-slate-600">
            Vous pouvez supprimer votre compte à tout moment. Cette action est irréversible et entraînera la
            fermeture de votre dossier locatif.
          </p>

          <button
            type="button"
            onClick={() => setOpenDeleteModal(true)}
            className="h-9 rounded-lg border border-red-200 bg-red-50 px-4 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
          >
            Supprimer mon compte
          </button>
        </div>
      ) : null}

      <DeleteModal
        openModal={openDeleteModal}
        setOpenModal={() => setOpenDeleteModal((prev) => !prev)}
        text="votre compte"
        handleDelete={handleDeleteAccount}
      />
    </div>
  );
}

