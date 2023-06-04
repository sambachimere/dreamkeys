import { useEffect } from "react";

export function ProfessionalSituationForm({ formData, handleChange }) {
  return (
    <>
      <div className="w-full space-y-2">
        <label htmlFor="situation-professionnelle-select" className="font-semibold">
          Situation professionnelle
        </label>
        <select
          name="situationProfessionnelle"
          id="situation-professionnelle-select"
          className="rounded-full w-full border border-grayDK"
          onChange={handleChange}
          value={formData.situationProfessionnelle}
        >
          <option value="">--Choisir une option--</option>
          <option value="Salarié.e en CDI">Salarié.e en CDI</option>
          <option value="Salarié.e en CDD">Salarié.e en CDD</option>
          <option value="Indépendant.e">Indépendant.e</option>
          <option value="Étudiant.e / Alternant.e">Étudiant.e / Alternant.e</option>
          <option value="Retraité.e">Retraité.e</option>
          <option value="Sans emploi">Sans emploi</option>
          <option value="Autre">Autre</option>
        </select>
      </div>
      {formData.situationProfessionnelle !== "" && (
        <>
          {formData.situationProfessionnelle === "Étudiant.e / Alternant.e" && (
            <div className="flex item-center space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Revenu net mensuel (€/mois)</label>
                <input
                  type="number"
                  name="netMonthlyIncome"
                  value={formData.netMonthlyIncome}
                  onChange={handleChange}
                  className="rounded-full w-full border border-grayDK"
                />
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">Date estimée de fin des études</label>
                <input
                  type="date"
                  name="estimatedCompletionDateOfStudy"
                  value={formData.estimatedCompletionDateOfStudy}
                  onChange={handleChange}
                  className="rounded-full w-full border border-grayDK"
                />
              </div>
            </div>
          )}
          {formData.situationProfessionnelle !== "Étudiant.e / Alternant.e" && (
            <div className="flex item-center space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">
                  {formData.situationProfessionnelle === "Retraité.e" || formData.situationProfessionnelle === "Sans emploi"
                    ? "Dans la situation actuelle depuis le"
                    : "Dans le poste actuel depuis le"}
                </label>
                <input
                  type="date"
                  name="currentJobStartingDate"
                  value={formData.currentJobStartingDate}
                  onChange={handleChange}
                  className="rounded-full w-full border border-grayDK"
                />
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">Revenu net mensuel (€/mois)</label>
                <input
                  type="number"
                  name="netMonthlyIncome"
                  value={formData.netMonthlyIncome}
                  onChange={handleChange}
                  className="rounded-full w-full border border-grayDK"
                />
              </div>
            </div>
          )}
          {formData.situationProfessionnelle !== "Étudiant.e / Alternant.e" &&
          formData.situationProfessionnelle !== "Retraité.e" &&
          formData.situationProfessionnelle !== "Sans emploi" ? (
            <div className="flex item-center space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Intitulé du poste</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  className="rounded-full w-full border border-grayDK"
                />
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">Nom de la société</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="rounded-full w-full border border-grayDK"
                />
              </div>
            </div>
          ) : null}
          {formData.situationProfessionnelle === "Salarié.e en CDI" && (
            <div className="w-full space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  id="trialPeriod"
                  type="checkbox"
                  checked={formData.trialPeriod}
                  onChange={handleChange}
                  style={{ appearance: "none" }}
                  className="p-3 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
                />
                <label htmlFor="trialPeriod">La personne est en période d'essai</label>
              </div>
            </div>
          )}
          {formData.situationProfessionnelle === "Salarié.e en CDD" && (
            <div className="flex item-center space-x-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Date de fin de contrat</label>
                <input
                  type="date"
                  name="endDateOfContract"
                  value={formData.endDateOfContract}
                  onChange={handleChange}
                  className="rounded-full w-full border border-grayDK"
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
