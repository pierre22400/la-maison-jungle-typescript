import Sun from "../../assets/sun.svg";
import Water from "../../assets/water.svg";
import { CareLevel } from "../../types";

interface CareScaleProps {
  scaleValue: CareLevel;
  careType: "light" | "water";
}

function CareScale({ scaleValue, careType }: CareScaleProps) {
  const range: CareLevel[] = [CareLevel.Low, CareLevel.Medium, CareLevel.High];
  const scaleType =
    careType === "light" ? (
      <img src={Sun} alt="sun-icon" />
    ) : (
      <img src={Water} alt="water-icon" />
    );

  return (
    <div>
      {range.map((rangeElem) =>
        scaleValue >= rangeElem ? (
          <span key={rangeElem.toString()}>{scaleType}</span>
        ) : null,
      )}
    </div>
  );
}

export default CareScale;
