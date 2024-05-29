import * as Dialog from "@radix-ui/react-dialog";
import { Phone, Video, Calendar, Circle } from "lucide-react";
import React, { useState } from "react";

enum IconName {
  PHONE = "PHONE",
  CAM = "CAM",
  CALENDAR = "CALENDAR",
}

type Action = {
  name: IconName;
  text: string;
};

const actions: Action[] = [
  {
    name: IconName.PHONE,
    text: "Appeler un conseiller",
  },
  {
    name: IconName.CAM,
    text: "Prendre un RDV démo visio",
  },
  {
    name: IconName.CALENDAR,
    text: "Programmer un appel",
  },
];

export function DiscoverPremiumModal({ children }) {
  const [open, setOpen] = useState<boolean>(false);
  const [activeAction, setActiveAction] = useState<IconName>(IconName.PHONE);

  const handleActionClick = (name: IconName) => {
    if (activeAction !== name) {
      setActiveAction(name);
    }
  };

  const buildAction = (name: IconName, text: string, index: number): React.JSX.Element => {
    let Icon: JSX.Element;
    let className: string = "text-white ";

    switch (name) {
      case IconName.PHONE:
        Icon = <Phone className={className} size={18} />;
        break;
      case IconName.CAM:
        Icon = <Video className={className} size={20} />;
        break;
      case IconName.CALENDAR:
        Icon = <Calendar className={className} size={20} />;
        break;
      default:
        throw new Error("This icon name doesn't exist !");
    }

    const actionClass = activeAction === name ? "bg-gray-100" : "";

    return (
      <div
        key={index}
        className={`my-4 flex w-10/12 cursor-pointer items-center justify-between rounded-lg border-2 border-black p-2.5 hover:bg-gray-100 ${actionClass}`}
        onClick={() => handleActionClick(name)}
      >
        <div className={"flex items-center gap-x-4"}>
          <div className={"rounded-full bg-black p-2"}>{Icon}</div>
          <p className={"text-md font-semibold"}>{text}</p>
        </div>

        {activeAction === name ? (
          <span className={"rounded-full border-4 border-black bg-white p-1"} />
        ) : (
          <Circle className={"text-gray-300"} size={16} />
        )}
      </div>
    );
  };

  const handleValidateClick = () => {
    let href = "";

    switch (activeAction) {
      case IconName.PHONE:
        href = "tel:0184600606";
        break;
      case IconName.CAM:
        href = "mailto:contact@dreamkeys.com";
        break;
      case IconName.CALENDAR:
        href = "mailto:contact@dreamkeys.com";
        break;
      default:
        break;
    }

    if (href) {
      window.open(href, "_blank");
      setOpen(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="DialogOverlay">
          <Dialog.Content className="DialogContent">
            <Dialog.Title className={"DialogTitleH2"}>{"Contactez votre conseiller Dreamkeys"}</Dialog.Title>
            <p className={"text-md sm:text-md my-4 max-w-md text-center"}>
              {"Obtenez un accompagnement téléphonique ou planifiez un RDV avec un conseiller"}
            </p>
            <div className={"bottom-0 flex flex-col items-center justify-center"}>
              {actions.map((action, index) => buildAction(action.name, action.text, index))}

              <button
                className={"mt-12 w-10/12 rounded-md bg-green-600 px-12 py-3 text-white hover:opacity-80"}
                onClick={() => handleValidateClick()}
              >
                Valider
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
