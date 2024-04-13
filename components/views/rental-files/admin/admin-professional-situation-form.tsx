import { formatDate } from "@/lib/utils";

import { ProfessionalSituations } from "@/types/database/professional-situations";
import { useTranslation } from "react-i18next";

export function AdminProfessionalSituationForm({ formData }) {
  const { t } = useTranslation();

  return (
    <>
      <div className="w-full space-y-2">
        <p className="font-semibold">Situation professionnelle</p>
        <p>{t("_ProfessionalSituations_" + formData?.professional_situation)}</p>
      </div>
      {formData?.professional_situation !== "" && (
        <>
          {formData?.professional_situation === ProfessionalSituations.STUDENT_OR_WORK_STUDY && (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <p className="font-semibold">Revenu net mensuel (€/mois)</p>
                <p>{formData?.salary}</p>
              </div>
              <div className="w-full space-y-2">
                <p className="font-semibold">Date estimée de fin des études</p>
                <p>{formData?.completion_date_of_study}</p>
              </div>
            </div>
          )}
          {formData?.professional_situation !== ProfessionalSituations.STUDENT_OR_WORK_STUDY && (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <p className="font-semibold">
                  {formData?.professional_situation === ProfessionalSituations.RETIRED ||
                  formData?.professional_situation === ProfessionalSituations.UNEMPLOYED
                    ? "Dans la situation actuelle depuis le"
                    : "Dans le poste actuel depuis le"}
                </p>
                <p>{formatDate(formData?.job_start_date)}</p>
              </div>
              <div className="w-full space-y-2">
                <p className="font-semibold">Revenu net mensuel (€/mois)</p>
                <p>{formData?.salary}</p>
              </div>
            </div>
          )}
          {formData?.professional_situation !== ProfessionalSituations.STUDENT_OR_WORK_STUDY &&
          formData?.professional_situation !== ProfessionalSituations.RETIRED &&
          formData?.professional_situation !== ProfessionalSituations.UNEMPLOYED ? (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <p className="font-semibold">Intitulé du poste</p>
                <p>{formData?.job_title}</p>
              </div>
              <div className="w-full space-y-2">
                <p className="font-semibold">Nom de la société</p>
                <p>{formData?.company_name}</p>
              </div>
            </div>
          ) : null}
          {formData?.professional_situation === ProfessionalSituations.CDI && (
            <div className="w-full space-y-2">
              <div className="flex items-center space-x-2">
                <p>La personne est en période d'essai ?</p>
                <p>{formData?.trial_period ? "Oui" : "Non"}</p>
              </div>
            </div>
          )}
          {formData?.professional_situation === ProfessionalSituations.CDD && (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <p className="font-semibold">Date de fin de contrat</p>
                <p>{formData?.job_start_end}</p>
              </div>
              <div className="w-full" />
            </div>
          )}
        </>
      )}
    </>
  );
}
