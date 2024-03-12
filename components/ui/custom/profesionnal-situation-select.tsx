import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { ProfessionalSituations } from '@/types/database/professional-situations';

export function ProfesionnalSituationSelect() {
  return (
    <Select>
      <SelectTrigger className="text-md rounded-[11px] border border-[#A8A8A8] py-6">
        <SelectValue placeholder="Situation professionnelle" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>
            Sélectionnez votre situation professionnelle
          </SelectLabel>
          <SelectItem value={ProfessionalSituations.CDI}>
            {ProfessionalSituations.CDI}
          </SelectItem>
          <SelectItem value={ProfessionalSituations.CDD}>
            {ProfessionalSituations.CDD}
          </SelectItem>
          <SelectItem value={ProfessionalSituations.INDEPENDANT}>
            {ProfessionalSituations.INDEPENDANT}
          </SelectItem>
          <SelectItem value={ProfessionalSituations.STUDENTORWORKSTUDY}>
            {ProfessionalSituations.STUDENTORWORKSTUDY}
          </SelectItem>
          <SelectItem value={ProfessionalSituations.RETIRED}>
            {ProfessionalSituations.RETIRED}
          </SelectItem>
          <SelectItem value={ProfessionalSituations.UNEMPLOYED}>
            {ProfessionalSituations.UNEMPLOYED}
          </SelectItem>
          <SelectItem value={ProfessionalSituations.OTHER}>
            {ProfessionalSituations.OTHER}
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
