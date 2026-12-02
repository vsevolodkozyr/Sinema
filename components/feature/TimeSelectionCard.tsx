import { MapPin } from "lucide-react";
import { TimeButton } from "./TimeButton";

export function TimeSelectionCard() {
  return (
    <div className="bg-neutral-900 rounded-sm p-[24px]">
      <h6 className="text-[20px] mb-[15px] md:text-[24px]">
        Regal Gallery Place
      </h6>
      <div className="flex mb-[10px] md:mb-[20px] gap-2 items-center">
        <MapPin className="size-[20px] text-neutral-400 shrink-0" />
        <p className="typo-body-m text-secondary-600 text-[14px] md:text-[16px]">
          701 Seventh Street Northwest, Washington, DC
        </p>
      </div>
      <h6 className="text-[18px] md:text-[20px] mb-2">Regal Gallery Place</h6>
      <div className="flex gap-1 mb-6">
        <p className="typo-body-m truncate">Reserved seating</p>
        <span>|</span>
        <p className="typo-body-m truncate">Closed caption</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <TimeButton disabled />
        <TimeButton />
      </div>
    </div>
  );
}
