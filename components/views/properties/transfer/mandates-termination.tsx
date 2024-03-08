import {
  PropertyManagerTypes,
  agencyMandateCancellationStepsData,
  whenToContactPreviousAgencyData,
  whenToTerminateCurrentMandateData,
} from '@/lib/PropertyManagementTransferUtils';
import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import { useRouter } from 'next/router';
import { usePropertiesStore } from '@/stores/PropertiesStore';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';

export type MandatesTerminationProps = {
  children?: React.ReactNode;
};

export function MandatesTermination({}: MandatesTerminationProps) {
  const { t } = useTranslation();
  const [propertyManagementTransferForm, setPropertyManagementTransferForm] =
    usePropertiesStore((state) => [
      state.propertyManagementTransferForm,
      state.setPropertyManagementTransferForm,
    ]);

  function handleChange(e) {
    const { name, value } = e.target;

    setPropertyManagementTransferForm({
      ...propertyManagementTransferForm,
      [name]: value,
    });
  }

  return (
    <div className="pb-20">
      <div className="space-y-5 pb-5">
        <p className="text-greenDK mt-5 text-xl underline sm:text-2xl md:hidden">
          Résiliation du mandat
        </p>

        {propertyManagementTransferForm.property_manager_type ===
        PropertyManagerTypes.PERSON ? (
          <>
            <div>
              Aucune resilation de mandat n'est nécessaire dans votre situation.
            </div>
          </>
        ) : (
          <div>
            <div className="space-y-5 pb-5 md:pt-5">
              <p className="font-semibold sm:leading-none">
                Avez-vous déjà résilié votre mandat avec l’agence{' '}
                <span className="text-greenDK">
                  Samba DIAW – 5, Rue D'es Coures, 25600, Vieux-Charmont
                </span>{' '}
                ?
              </p>
              <div className="grid gap-5 sm:grid-cols-3">
                {agencyMandateCancellationStepsData.map(
                  (agencyMandateCancellationStep) => (
                    <SelectableCard
                      key={agencyMandateCancellationStep.id}
                      handleOnCardClick={() =>
                        setPropertyManagementTransferForm({
                          ...propertyManagementTransferForm,
                          agency_mandate_cancellation_step:
                            agencyMandateCancellationStep.id,
                        })
                      }
                      // name={t(`AgencyMandateCancellationSteps_${agencyMandateCancellationStep.name}`)}
                      name={t(`${agencyMandateCancellationStep.name}`)}
                      selected={
                        propertyManagementTransferForm.agency_mandate_cancellation_step ===
                        agencyMandateCancellationStep.id
                      }
                      SVGWidth={agencyMandateCancellationStep.SVGWidth}
                    >
                      {propertyManagementTransferForm.agency_mandate_cancellation_step ===
                      agencyMandateCancellationStep.id
                        ? agencyMandateCancellationStep.selectedSVG
                        : agencyMandateCancellationStep.SVG}
                    </SelectableCard>
                  ),
                )}
              </div>
            </div>

            <div className="space-y-5 py-5">
              <p className="font-semibold sm:leading-none">
                Est-ce que nous pouvons contacter votre agence actuelle ?
              </p>
              <div className="grid gap-5 sm:grid-cols-3">
                {whenToContactPreviousAgencyData.map((whenToContact) => (
                  <SelectableCard
                    key={whenToContact.id}
                    handleOnCardClick={() =>
                      setPropertyManagementTransferForm({
                        ...propertyManagementTransferForm,
                        when_to_contact_previous_agency: whenToContact.id,
                      })
                    }
                    name={t(
                      `WhenToContactPreviousAgency_${whenToContact.name}`,
                    )}
                    selected={
                      propertyManagementTransferForm.when_to_contact_previous_agency ===
                      whenToContact.id
                    }
                    SVGWidth={whenToContact.SVGWidth}
                  >
                    {propertyManagementTransferForm.when_to_contact_previous_agency ===
                    whenToContact.id
                      ? whenToContact.selectedSVG
                      : whenToContact.SVG}
                  </SelectableCard>
                ))}
              </div>
            </div>

            <div className="space-y-5 py-5">
              <p className="font-semibold leading-none">
                Quand souhaitez-vous résilier votre mandat ?
              </p>
              <div className="grid gap-5 sm:grid-cols-3">
                {whenToTerminateCurrentMandateData.map((whenToTerminate) => (
                  <SelectableCard
                    key={whenToTerminate.id}
                    handleOnCardClick={() =>
                      setPropertyManagementTransferForm({
                        ...propertyManagementTransferForm,
                        when_to_terminate_current_mandate: whenToTerminate.id,
                      })
                    }
                    name={t(
                      `WhenToTerminateCurrentMandate_${whenToTerminate.name}`,
                    )}
                    selected={
                      propertyManagementTransferForm.when_to_terminate_current_mandate ===
                      whenToTerminate.id
                    }
                    SVGWidth={whenToTerminate.SVGWidth}
                  >
                    {propertyManagementTransferForm.when_to_terminate_current_mandate ===
                    whenToTerminate.id
                      ? whenToTerminate.selectedSVG
                      : whenToTerminate.SVG}
                  </SelectableCard>
                ))}
              </div>
            </div>

            <div className="space-y-5 py-5">
              <p className="font-semibold sm:leading-none">
                Quelle est la date de signature de votre mandat ?
              </p>
              <div className="flex items-center space-x-10">
                <input
                  type="date"
                  name="mandate_signature_date"
                  value={
                    propertyManagementTransferForm?.mandate_signature_date
                      ? format(
                          new Date(
                            propertyManagementTransferForm?.mandate_signature_date,
                          ),
                          'yyyy-MM-dd',
                        )
                      : ''
                  }
                  onChange={(e) => {
                    setPropertyManagementTransferForm({
                      ...propertyManagementTransferForm,
                      mandate_signature_date: e.target.value,
                    });
                    handleChange(e);
                  }}
                  className="border-grayDK  rounded-full border"
                />
                <div className="flex items-center space-x-2">
                  <input
                    id="forget_mandate_signature_date"
                    type="checkbox"
                    checked={
                      propertyManagementTransferForm.forget_mandate_signature_date
                    }
                    onChange={(e) => {
                      setPropertyManagementTransferForm({
                        ...propertyManagementTransferForm,
                        forget_mandate_signature_date: e.target.checked,
                        mandate_signature_date: e.target.checked
                          ? ''
                          : propertyManagementTransferForm.mandate_signature_date,
                      });
                    }}
                    style={{ appearance: 'none' }}
                    className="border-greenDK text-greenDK cursor-pointer border-2 p-3 outline-none"
                  />
                  <label htmlFor="forget_mandate_signature_date">
                    Je ne sais plus
                  </label>
                </div>
              </div>

              <div className="shadow-shadowDK space-y-2 rounded-[8px] p-5">
                <p>
                  La loi Chatel permet de résilier votre mandat de gestion si
                  votre agence vous a pas prévenu de sa tacite reconduction.
                </p>
                <p>
                  Comme vous n'avez pas indiqué la date de signature de votre
                  mandat, nous allons par défaut faire appel à cette loi.
                </p>
                <p>
                  Une fois la demande effectuée, la résiliation effective de
                  votre contrat{' '}
                  <span className="text-greenDK">
                    peut prendre jusqu’à 2 mois.
                  </span>
                </p>
                <p>
                  Ce délai dépend en grande partie de la réactivité de votre
                  agence actuelle.
                </p>
                <p>
                  Bien entendu, nous vous informerons de la date de transfert de
                  gestion dès que votre agence actuelle nous aura transmis tous
                  les documents.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
