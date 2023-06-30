import { PropertyManagerTypes, fakeProperties } from "@/utils/PropertyManagementTransferUtils";
import { AgencyForm } from "./AgencyForm";
import { SelectableCard } from "@/components/UI/SelectableCard";
import { useRouter } from "next/router";

export function MandatesTermination({
  agencyMandateCancellationSteps,
  whenToContactPreviousAgency,
  whenToTerminateCurrentMandate,
  currentPropertyManagementTransferForm,
  handleChange,
  handleOnSelectableCardClick,
}) {
  const router = useRouter();
  return (
    <div>
      <div className="py-10 space-y-5">
        <div className="flex items-center gap-3 text-xl sm:text-2xl text-greenDK">
          <div className="border border-greenDK h-10 sm:h-14 w-10 sm:w-14 rounded-full flex items-center justify-center">
            <p>2</p>
          </div>
          <p>Résiliation du mandat</p>
        </div>

        {currentPropertyManagementTransferForm.property_manager_type === PropertyManagerTypes.PERSON ? (
          <PropertiesManagers
            handleChange={handleChange}
            router={router}
            currentPropertyManagementTransferForm={currentPropertyManagementTransferForm}
          />
        ) : (
          <div>
            <AgencyMandateCancellationSteps
              agencyMandateCancellationSteps={agencyMandateCancellationSteps}
              handleOnSelectableCardClick={handleOnSelectableCardClick}
            />
            <WhenToContactPreviousAgency
              whenToContactPreviousAgency={whenToContactPreviousAgency}
              handleOnSelectableCardClick={handleOnSelectableCardClick}
            />
            <WhenToTerminateCurrentMandate
              whenToTerminateCurrentMandate={whenToTerminateCurrentMandate}
              handleOnSelectableCardClick={handleOnSelectableCardClick}
            />
            <MandateSignatureDate
              currentPropertyManagementTransferForm={currentPropertyManagementTransferForm}
              handleChange={handleChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function PropertiesManagers({ handleChange, router, currentPropertyManagementTransferForm }) {
  return (
    <div className="space-y-10">
      <p className="font-semibold leading-none">Veuillez indiquer comment chacun de vos biens est géré actuellement.</p>

      {fakeProperties.map((property) => (
        <div key={property.id} className="space-y-5">
          <hr />
          <div className="flex items-center justify-between">
            <div className="text-xl space-y-2">
              <p className="text-greenDK">{property.address}</p>
              <p>
                {property.surface}m² - {property.rent} €
              </p>
            </div>

            <div className="flex items-center space-x-5 ">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    id="self_managed_property"
                    type="checkbox"
                    checked={property.selfManaged}
                    onChange={handleChange}
                    style={{ appearance: "none" }}
                    className="p-3 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
                  />
                  <label htmlFor="self_managed_property" className="text-xl">
                    Géré par vous-même
                  </label>
                </div>
              </div>
              {property.id !== Number(router.query.property_id) && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input
                      id="self_managed_property"
                      type="checkbox"
                      checked={!property.selfManaged}
                      onChange={handleChange}
                      style={{ appearance: "none" }}
                      className="p-3 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
                    />
                    <label htmlFor="self_managed_property" className="text-xl">
                      Géré par une agence
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
          {!property.selfManaged && (
            <AgencyForm
              currentPropertyManagementTransferForm={currentPropertyManagementTransferForm}
              handleChange={handleChange}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function AgencyMandateCancellationSteps({ agencyMandateCancellationSteps, handleOnSelectableCardClick }) {
  return (
    <div className="py-10 space-y-5">
      <p className="font-semibold sm:leading-none">
        Avez-vous déjà résilié votre mandat avec l’agence{" "}
        <span className="text-greenDK">Samba DIAW – 5, Rue D'es Coures, 25600, Vieux-Charmont</span> ?
      </p>
      <div className="grid sm:grid-cols-3 gap-5 sm:gap-10">
        {agencyMandateCancellationSteps.map((agencyMandateCancellationStep) => (
          <SelectableCard
            key={agencyMandateCancellationStep.id}
            handleOnCardClick={() =>
              handleOnSelectableCardClick("agencyMandateCancellationStep", agencyMandateCancellationStep.id)
            }
            name={agencyMandateCancellationStep.name}
            selected={agencyMandateCancellationStep.selected}
            SVGWidth={agencyMandateCancellationStep.SVGWidth}
          >
            {agencyMandateCancellationStep.selected
              ? agencyMandateCancellationStep.selectedSVG
              : agencyMandateCancellationStep.SVG}
          </SelectableCard>
        ))}
      </div>
    </div>
  );
}

function WhenToContactPreviousAgency({ whenToContactPreviousAgency, handleOnSelectableCardClick }) {
  return (
    <div className="py-10 space-y-5">
      <p className="font-semibold sm:leading-none">Est-ce que nous pouvons contacter votre agence actuelle ?</p>
      <div className="grid sm:grid-cols-3 gap-10">
        {whenToContactPreviousAgency.map((whenToContact) => (
          <SelectableCard
            key={whenToContact.id}
            handleOnCardClick={() => handleOnSelectableCardClick("whenToContactPreviousAgency", whenToContact.id)}
            name={whenToContact.name}
            selected={whenToContact.selected}
            SVGWidth={whenToContact.SVGWidth}
          >
            {whenToContact.selected ? whenToContact.selectedSVG : whenToContact.SVG}
          </SelectableCard>
        ))}
      </div>
    </div>
  );
}
function WhenToTerminateCurrentMandate({ whenToTerminateCurrentMandate, handleOnSelectableCardClick }) {
  return (
    <div className="py-10 space-y-5">
      <p className="font-semibold leading-none">Quand souhaitez-vous résilier votre mandat ?</p>
      <div className="grid sm:grid-cols-3 gap-5 sm:gap-10">
        {whenToTerminateCurrentMandate.map((whenToTerminate) => (
          <SelectableCard
            key={whenToTerminate.id}
            handleOnCardClick={() => handleOnSelectableCardClick("whenToTerminateCurrentMandate", whenToTerminate.id)}
            name={whenToTerminate.name}
            selected={whenToTerminate.selected}
            SVGWidth={whenToTerminate.SVGWidth}
          >
            {whenToTerminate.selected ? whenToTerminate.selectedSVG : whenToTerminate.SVG}
          </SelectableCard>
        ))}
      </div>
    </div>
  );
}

function MandateSignatureDate({ currentPropertyManagementTransferForm, handleChange }) {
  return (
    <div className="py-10 space-y-5">
      <p className="font-semibold sm:leading-none">Quelle est la date de signature de votre mandat ?</p>
      <div className="flex items-center space-x-10">
        <input
          type="date"
          name="mandate_signature_date"
          value={currentPropertyManagementTransferForm?.mandate_signature_date}
          onChange={handleChange}
          className="rounded-full  border border-grayDK"
        />
        <div className="flex items-center space-x-2">
          <input
            id="forget_mandate_signature_date"
            type="checkbox"
            checked={true}
            onChange={handleChange}
            style={{ appearance: "none" }}
            className="p-3 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
          />
          <label htmlFor="forget_mandate_signature_date">Je ne sais plus</label>
        </div>
      </div>
      <div className="shadow-shadowDK p-5 rounded-[8px] space-y-2">
        <p>
          La loi Chatel permet de résilier votre mandat de gestion si votre agence vous a pas prévenu de sa tacite reconduction.
        </p>
        <p>Comme vous n'avez pas indiqué la date de signature de votre mandat, nous allons par défaut faire appel à cette loi.</p>
        <p>
          Une fois la demande effectuée, la résiliation effective de votre contrat{" "}
          <span className="text-greenDK">peut prendre jusqu’à 2 mois.</span>
        </p>
        <p>Ce délai dépend en grande partie de la réactivité de votre agence actuelle.</p>
        <p>
          Bien entendu, nous vous informerons de la date de transfert de gestion dès que votre agence actuelle nous aura transmis
          tous les documents.
        </p>
      </div>
    </div>
  );
}
