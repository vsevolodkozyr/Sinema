import { MapPin } from "lucide-react";
import { TimeButton } from "./TimeButton";

export function TimeSelectionCard() {
  return (
    <div className="bg-neutral-900 rounded-sm p-[24px]">
      <h6 className="text-[24px] mb-[15px]">Regal Gallery Place</h6>
      <div className="flex mb-[30px] items-center">
        <MapPin className="size-[20px] text-neutral-400" />
        <p className="typo-body-m text-secondary-600">
          701 Seventh Street Northwest, Washington, DC
        </p>
      </div>
      <h6 className="text-[20px] mb-2">Regal Gallery Place</h6>
      <div className="flex gap-2 mb-6">
        <p className="typo-body-m">Reserved seating</p>
        <p>.</p>
        <p className="typo-body-m">Closed caption</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <TimeButton disabled />
        <TimeButton />
      </div>
    </div>
  );
}
