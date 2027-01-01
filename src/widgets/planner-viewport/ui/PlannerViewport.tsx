import { Canvas } from "@react-three/fiber";

import { Grid, RoomMesh, useViewMode } from "@/entities/scene";

import styles from "./PlannerViewport.module.css";
import { Scene2D } from "./Scene2D";
import { Scene3D } from "./Scene3D";

interface PlannerViewportProps {
  className?: string;
}

export const PlannerViewport = (props: PlannerViewportProps) => {
  const { className } = props;
  const viewMode = useViewMode();

  return (
    <Canvas
      className={`${styles.viewport} ${className ?? ""}`}
      shadows
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} castShadow />

      {viewMode === "3d" ? <Scene3D /> : <Scene2D />}
      <RoomMesh />
      <Grid />
    </Canvas>
  );
};