import { Grid as GridHelper } from "@react-three/drei";
import { DoubleSide } from "three";

import { useGridVisible } from "../../model/store";

export const Grid = () => {
  const gridVisible = useGridVisible();

  return (
    <GridHelper
      args={[20, 20]}
      cellSize={0.5}
      cellThickness={1}
      cellColor="#737373"
      sectionSize={1}
      sectionThickness={1}
      sectionColor="#a3a3a3"
      infiniteGrid={false}
      followCamera={false}
      visible={gridVisible}
      side={DoubleSide}
    />
  );
};