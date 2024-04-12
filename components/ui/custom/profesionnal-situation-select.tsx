import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ProfessionalSituations } from "@/types/database/professional-situations";
import { useTranslation } from "react-i18next";

export function ProfesionnalSituationSelect() {
  const { t } = useTranslation();

  return (
    <Select>
      <SelectTrigger className="text-md rounded-[11px] border border-[#A8A8A8] py-6">
        <SelectValue placeholder="Situation professionnelle" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Sélectionnez votre situation professionnelle</SelectLabel>

          {Object.keys(ProfessionalSituations).map((key) => (
            <SelectItem key={key} value={key}>
              {t(`_ProfessionalSituations_${key}`)}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
