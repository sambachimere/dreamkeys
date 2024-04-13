import { formatDateFromDbToInput } from '@/lib/utils';
import { ProfessionalSituations } from '@/types/database/professional-situations';

export function ProfessionalSituationForm({ formData, handleChange }) {
  return (
    <>
      <div className="w-full space-y-2">
        <label
          htmlFor="situation-professionnelle-select"
          className="font-semibold"
        >
          Situation professionnelle
        </label>
        <select
          name="professional_situation"
          id="situation-professionnelle-select"
          className="border-grayDK w-full rounded-full border"
          onChange={handleChange}
          value={formData?.professional_situation}
        >
          <option value="">--Choisir une option--</option>
          <option value={ProfessionalSituations.CDI}>
            {ProfessionalSituations.CDI}
          </option>
          <option value={ProfessionalSituations.CDD}>
            {ProfessionalSituations.CDD}
          </option>
          <option value={ProfessionalSituations.INDEPENDANT}>
            {ProfessionalSituations.INDEPENDANT}
          </option>
          <option value={ProfessionalSituations.STUDENT_OR_WORK_STUDY}>
            {ProfessionalSituations.STUDENT_OR_WORK_STUDY}
          </option>
          <option value={ProfessionalSituations.RETIRED}>
            {ProfessionalSituations.RETIRED}
          </option>
          <option value={ProfessionalSituations.UNEMPLOYED}>
            {ProfessionalSituations.UNEMPLOYED}
          </option>
          <option value={ProfessionalSituations.OTHER}>
            {ProfessionalSituations.OTHER}
          </option>
        </select>
      </div>
      {formData?.professional_situation !== '' && (
        <>
          {formData?.professional_situation ===
            ProfessionalSituations.STUDENT_OR_WORK_STUDY && (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">
                  Revenu net mensuel (€/mois)
                </label>
                <input
                  type="number"
                  name="salary"
                  value={formData?.salary}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">
                  Date estimée de fin des études
                </label>
                <input
                  type="date"
                  name="completion_date_of_study"
                  value={formData?.completion_date_of_study}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
            </div>
          )}
          {formData?.professional_situation !==
            ProfessionalSituations.STUDENT_OR_WORK_STUDY && (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">
                  {formData?.professional_situation ===
                    ProfessionalSituations.RETIRED ||
                  formData?.professional_situation ===
                    ProfessionalSituations.UNEMPLOYED
                    ? 'Dans la situation actuelle depuis le'
                    : 'Dans le poste actuel depuis le'}
                </label>
                <input
                  type="date"
                  name="job_start_date"
                  value={
                    formData?.job_start_date
                      ? formatDateFromDbToInput(formData.job_start_date)
                      : ''
                  }
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">
                  Revenu net mensuel (€/mois)
                </label>
                <input
                  type="number"
                  name="salary"
                  value={formData?.salary}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
            </div>
          )}
          {formData?.professional_situation !==
            ProfessionalSituations.STUDENT_OR_WORK_STUDY &&
          formData?.professional_situation !== ProfessionalSituations.RETIRED &&
          formData?.professional_situation !==
            ProfessionalSituations.UNEMPLOYED ? (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Intitulé du poste</label>
                <input
                  type="text"
                  name="job_title"
                  value={formData?.job_title}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">Nom de la société</label>
                <input
                  type="text"
                  name="company_name"
                  value={formData?.company_name}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
            </div>
          ) : null}
          {formData?.professional_situation === ProfessionalSituations.CDI && (
            <div className="w-full space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  id="trial_period"
                  type="checkbox"
                  checked={formData?.trial_period}
                  onChange={handleChange}
                  style={{ appearance: 'none' }}
                  className="border-greenDK text-greenDK cursor-pointer border-2 p-3 outline-none"
                />
                <label htmlFor="trial_period">
                  La personne est en période d'essai
                </label>
              </div>
            </div>
          )}
          {formData?.professional_situation === ProfessionalSituations.CDD && (
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Date de fin de contrat</label>
                <input
                  type="date"
                  name="job_start_end"
                  value={formData?.job_start_end}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
              <div className="w-full" />
            </div>
          )}
        </>
      )}
    </>
  );
}
