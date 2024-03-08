'use client';

import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

import { Toggler } from '@/components/ui/custom/toggler';
import { useEffect, useState } from 'react';
import { updateUserProfileByUserId } from '@/services/client/profile-service';
import { toast } from '@/components/ui/use-toast';

type Props = {
  session: any;
  profile: any;
};

export function Notifications({ session, profile }: Props) {
  const [housingInformationAlerts, setHousingInformationAlerts] = useState({
    show: false,
    email: false,
    push: false,
  });
  const [tenantSearchAlerts, setTenantSearchAlerts] = useState({
    show: false,
    email: false,
    sms: false,
    push: false,
  });
  const [balanceAndPaymentAlerts, setBalanceAndPaymentAlerts] = useState({
    show: false,
    email: false,
    sms: false,
    push: false,
  });
  const [alertsAdministrativeDocuments, setAlertsAdministrativeDocuments] =
    useState({
      show: false,
      email: false,
      sms: false,
      push: false,
    });
  const [incidentAlerts, setIncidentAlerts] = useState({
    show: false,
    email: false,
    sms: false,
    push: false,
  });
  const [alertsBenefits, setAlertsBenefits] = useState({
    show: false,
    email: false,
    sms: false,
    push: false,
  });
  const [alertsPreferences, setAlertsPreferences] = useState({
    show: false,
    email: false,
    sms: false,
    push: false,
  });
  const [userProfile, setUserProfile] = useState(profile);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   console.log(housingInformationAlerts);
  // }, [housingInformationAlerts]);

  async function updateProfile() {
    setLoading(true);

    try {
      updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
        },
      });

      toast({
        title: 'Profil mis à jour',
      });
    } catch (error) {
      toast({
        title:
          'Erreur lors de la mise à jour du profil. Veuillez réessayer ou nous contacter.',
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="items-start justify-start gap-5 sm:flex">
        <div className="w-full">
          <div className="pt-5">
            <Notification
              text="Alertes Informations logements"
              subText="Email, Push"
              alerts={housingInformationAlerts}
              showAlerts={() =>
                setHousingInformationAlerts({
                  ...housingInformationAlerts,
                  show: !housingInformationAlerts.show,
                })
              }
              emailEnabled={housingInformationAlerts.email}
              smsEnabled={null}
              pushEnabled={housingInformationAlerts.push}
              setEmailEnabled={() =>
                setHousingInformationAlerts({
                  ...housingInformationAlerts,
                  email: !housingInformationAlerts.email,
                })
              }
              setPushEnabled={() =>
                setHousingInformationAlerts({
                  ...housingInformationAlerts,
                  push: !housingInformationAlerts.push,
                })
              }
            />
          </div>
          <hr />
          <div className="pt-5">
            <Notification
              text="Alertes Recherche de locataires"
              subText="Email, SMS, Push"
              alerts={tenantSearchAlerts}
              showAlerts={() =>
                setTenantSearchAlerts({
                  ...tenantSearchAlerts,
                  show: !tenantSearchAlerts.show,
                })
              }
              emailEnabled={tenantSearchAlerts.email}
              smsEnabled={tenantSearchAlerts.sms}
              pushEnabled={tenantSearchAlerts.push}
              setEmailEnabled={() =>
                setTenantSearchAlerts({
                  ...tenantSearchAlerts,
                  email: !tenantSearchAlerts.email,
                })
              }
              setSMSEnabled={() =>
                setTenantSearchAlerts({
                  ...tenantSearchAlerts,
                  sms: !tenantSearchAlerts.push,
                })
              }
              setPushEnabled={() =>
                setTenantSearchAlerts({
                  ...tenantSearchAlerts,
                  push: !tenantSearchAlerts.push,
                })
              }
            />
          </div>
          <hr />
          <div className="pt-5">
            <Notification
              text="Alertes Soldes et paiements"
              subText="Email, SMS, Push"
              alerts={balanceAndPaymentAlerts}
              showAlerts={() =>
                setBalanceAndPaymentAlerts({
                  ...balanceAndPaymentAlerts,
                  show: !balanceAndPaymentAlerts.show,
                })
              }
              emailEnabled={balanceAndPaymentAlerts.email}
              smsEnabled={balanceAndPaymentAlerts.sms}
              pushEnabled={balanceAndPaymentAlerts.push}
              setEmailEnabled={() =>
                setBalanceAndPaymentAlerts({
                  ...balanceAndPaymentAlerts,
                  email: !balanceAndPaymentAlerts.email,
                })
              }
              setSMSEnabled={() =>
                setBalanceAndPaymentAlerts({
                  ...balanceAndPaymentAlerts,
                  sms: !balanceAndPaymentAlerts.push,
                })
              }
              setPushEnabled={() =>
                setBalanceAndPaymentAlerts({
                  ...balanceAndPaymentAlerts,
                  push: !balanceAndPaymentAlerts.push,
                })
              }
            />
          </div>
          <hr />
          <div className="pt-5">
            <Notification
              text="Alertes Documents administratifs"
              subText="Email, Push"
              alerts={alertsAdministrativeDocuments}
              showAlerts={() =>
                setAlertsAdministrativeDocuments({
                  ...alertsAdministrativeDocuments,
                  show: !alertsAdministrativeDocuments.show,
                })
              }
              emailEnabled={alertsAdministrativeDocuments.email}
              smsEnabled={null}
              pushEnabled={alertsAdministrativeDocuments.push}
              setEmailEnabled={() =>
                setAlertsAdministrativeDocuments({
                  ...alertsAdministrativeDocuments,
                  email: !alertsAdministrativeDocuments.email,
                })
              }
              setPushEnabled={() =>
                setAlertsAdministrativeDocuments({
                  ...alertsAdministrativeDocuments,
                  push: !alertsAdministrativeDocuments.push,
                })
              }
            />
          </div>
          <hr />
          <div className="pt-5">
            <Notification
              text="Alertes Incidents"
              subText="Email, SMS, Push"
              alerts={incidentAlerts}
              showAlerts={() =>
                setIncidentAlerts({
                  ...incidentAlerts,
                  show: !incidentAlerts.show,
                })
              }
              emailEnabled={incidentAlerts.email}
              smsEnabled={incidentAlerts.sms}
              pushEnabled={incidentAlerts.push}
              setEmailEnabled={() =>
                setIncidentAlerts({
                  ...incidentAlerts,
                  email: !incidentAlerts.email,
                })
              }
              setSMSEnabled={() =>
                setIncidentAlerts({
                  ...incidentAlerts,
                  sms: !incidentAlerts.push,
                })
              }
              setPushEnabled={() =>
                setIncidentAlerts({
                  ...incidentAlerts,
                  push: !incidentAlerts.push,
                })
              }
            />
          </div>
          {/* <hr />
          <div className="pt-5">
            <Notification
              text="Alertes Avantages"
              subText="Email, Push"
              alerts={alertsBenefits}
              showAlerts={() => setAlertsBenefits({ ...alertsBenefits, show: !alertsBenefits.show })}
              emailEnabled={alertsBenefits.email}
              smsEnabled={null}
              pushEnabled={alertsBenefits.push}
              setEmailEnabled={() => setAlertsBenefits({ ...alertsBenefits, email: !alertsBenefits.email })}
              setPushEnabled={() => setAlertsBenefits({ ...alertsBenefits, push: !alertsBenefits.push })}
            />
          </div>
          <hr />
          <div className="pt-5">
            <Notification
              text="Alertes Préférences"
              subText="Email, Push"
              alerts={alertsPreferences}
              showAlerts={() => setAlertsPreferences({ ...alertsPreferences, show: !alertsPreferences.show })}
              emailEnabled={alertsPreferences.email}
              smsEnabled={null}
              pushEnabled={alertsPreferences.push}
              setEmailEnabled={() => setAlertsPreferences({ ...alertsPreferences, email: !alertsPreferences.email })}
              setPushEnabled={() => setAlertsPreferences({ ...alertsPreferences, push: !alertsPreferences.push })}
            />
          </div> */}
        </div>
        <form className="shadow-shadowDK rounded-[8px] sm:w-3/4">
          <div className="space-y-5 p-5">
            <p className="text-greenDK text-xl">
              Confirmez votre numéro de téléphone sur lequel vous <br />{' '}
              souhaitez être contacté
            </p>
            <p>
              Assurez-vous que votre numéro de téléphone est correct afin que
              votre gestionnaire puisse vous joindre facilement et que vous
              receviez les SMS les plus urgents.
            </p>
            <div className="w-full space-y-2">
              <label className="font-semibold">Votre numéro de téléphone</label>
              <input
                type="tel"
                name="phone_number"
                value={userProfile?.phone_number}
                onChange={(e) =>
                  setUserProfile({
                    ...userProfile,
                    phone_number: e.target.value,
                  })
                }
                className="border-grayDK w-full rounded-full border"
              />
            </div>
          </div>
        </form>
      </div>
      <div className="flex justify-end">
        <button
          onClick={updateProfile}
          className="bg-greenDK mt-5 rounded-full px-4 py-2 text-white"
        >
          {loading
            ? 'Enregistrement en cours...'
            : 'Enregistrer les préférences'}
        </button>
      </div>
    </>
  );
}

type NotificationProps = {
  text: string;
  subText: string;
  alerts: { show: boolean; email?: boolean; sms?: boolean; push?: boolean };
  showAlerts: () => void;
  emailEnabled?: boolean;
  smsEnabled?: boolean;
  pushEnabled?: boolean;
  setEmailEnabled: () => void;
  setSMSEnabled?: () => void;
  setPushEnabled: () => void;
};

function Notification({
  alerts,
  text,
  subText,
  showAlerts,
  emailEnabled,
  smsEnabled,
  pushEnabled,
  setEmailEnabled,
  setSMSEnabled,
  setPushEnabled,
}: NotificationProps) {
  useEffect(() => {
    // // console.log(alerts);
  }, [alerts]);
  return (
    <div>
      <div
        className="flex cursor-pointer items-center justify-between px-5 pb-5"
        onClick={showAlerts}
      >
        <div className="space-y-1">
          <p className="text-black">{text}</p>
          <p className="text-sm">{subText}</p>
        </div>

        {alerts.show ? (
          <ChevronUpIcon
            className="h-7 w-7 cursor-pointer sm:h-8 sm:w-8"
            aria-hidden="true"
          />
        ) : (
          <ChevronDownIcon
            className="h-7 w-7 cursor-pointer sm:h-8 sm:w-8"
            aria-hidden="true"
          />
        )}
      </div>
      {alerts.show ? (
        <div className="bg-grayDK/10">
          <div className="flex items-center justify-between p-5">
            <p>Par Email</p>
            <Toggler enabled={emailEnabled} setEnabled={setEmailEnabled} />
          </div>
          <hr className="mx-5" />
          {smsEnabled !== null && (
            <div className="flex items-center justify-between p-5">
              <p>Par SMS</p>
              <Toggler enabled={smsEnabled} setEnabled={setSMSEnabled} />
            </div>
          )}
          <hr className="mx-5" />
          <div className="flex items-center justify-between p-5">
            <p>Par Push</p>
            <Toggler enabled={pushEnabled} setEnabled={setPushEnabled} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
