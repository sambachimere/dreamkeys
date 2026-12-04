import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Properties } from "@/services/client/properties-service";

import { cn } from "@/lib/utils";

const ENERGY_COLORS_MAP: Record<string, string> = {
  A: "#319834",
  B: "#33CC31",
  C: "#9FE855",
  D: "#F7E600",
  E: "#FBCC05",
  F: "#FC9935",
  G: "#FC0205",
};

export type PropertyEnergyCostsProps = {
  property: Properties["Row"];
};
export function PropertyEnergyCosts({ property }: PropertyEnergyCostsProps) {
  const energyExpenses = property?.energy_expenses;

  return (
    <div className="property-energy-costs">
      <Table className="">
        <TableBody className="border text-black">
          <TableRow className="flex flex-col items-center justify-between bg-lightGrayDK sm:flex-row">
            <TableCell className="flex w-full flex-col items-center justify-center border-b py-3 font-medium sm:border-b-0 sm:border-r">
              <p>Nature du chauffage</p>
              <p className="font-bold">{energyExpenses?.["heating_system"]}</p>
            </TableCell>
            <TableCell className="flex w-full flex-col items-center justify-center border-b py-3 font-medium sm:border-b-0 sm:border-r">
              <p>Type de chauffage</p>
              <p className="font-bold">{energyExpenses?.["type_of_heating"]}</p>
            </TableCell>
          </TableRow>
          <TableRow className="">
            <TableCell className="grid w-full grid-cols-1 py-3 md:grid-cols-2">
              <p className="mb-2 text-base font-bold">Diagnostic performance énergétique</p>
              <div className="flex w-full flex-col items-center gap-1">
                <EnergyRatingBars currentRating={energyExpenses?.["consumption"]?.letter} />

                <div className="mt-3 flex w-full items-center justify-around rounded-md border p-3">
                  <div className="flex flex-col items-center justify-center gap-1">
                    <p className="text-sm font-semibold">Consommation</p>
                    <EnergyRatingDisplay
                      consumptionLetter={energyExpenses?.["consumption"]?.letter}
                      consumptionNumber={energyExpenses?.["consumption"]?.number}
                    />
                    <p className="text-xs">kWh/m².an</p>
                  </div>

                  <div className="h-[40px] w-[1px] bg-grayDK" />
                  <div className="flex flex-col items-center justify-center gap-1">
                    <p className="text-sm font-semibold">Émission</p>
                    <EnergyRatingDisplay
                      consumptionLetter={energyExpenses?.["emission"]?.letter}
                      consumptionNumber={energyExpenses?.["emission"]?.number}
                    />
                    <p className="text-xs">kg CO₂/m².an</p>
                  </div>
                </div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between bg-lightGrayDK sm:flex-row">
            <TableCell className="flex w-full flex-col items-center justify-center border-b py-3 font-medium sm:border-b-0 sm:border-r">
              <p>Estimation des coûts d&apos;énergie du logement</p>
              <p className="font-bold tabular-nums">Entre 340 et 500&nbsp;€ / an</p>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

function EnergyRatingBars({ currentRating }: { currentRating?: string }) {
  return (
    <div className="flex w-full items-center gap-1 text-white">
      {Object.entries(ENERGY_COLORS_MAP).map(([letter, color]) => (
        <div
          key={`EnergyRatingBars-${letter}-${color}-${currentRating}`}
          className={cn(`flex w-[15%] items-center justify-center rounded-[2px] p-1`)}
          style={{
            backgroundColor: color,
          }}
        >
          {currentRating === letter ? <p className="font-semibold">{letter}</p> : null}
        </div>
      ))}
    </div>
  );
}

function EnergyRatingDisplay({
  consumptionLetter,
  consumptionNumber,
}: {
  consumptionLetter: string;
  consumptionNumber: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="rounded-[2px] px-2 py-[2px] text-center text-white"
        style={{
          backgroundColor: ENERGY_COLORS_MAP[consumptionLetter],
        }}
      >
        <p className="font-semibold">{consumptionLetter}</p>
      </div>
      <p className="text-lg">{consumptionNumber}</p>
    </div>
  );
}
