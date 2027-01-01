import { getWallCenter, getWallLength, getWallRotation } from "../../model/geometry";
import type { Wall } from "../../model/types";

interface WallMeshProps {
  wall: Wall;
}

export const WallMesh = (props: WallMeshProps) => {
  const { wall } = props;
  
  const length = getWallLength(wall);
  const center = getWallCenter(wall);
  const rotation = getWallRotation(wall);
  const height = wall.height;
  const thickness = wall.thickness;

  return (
    <mesh
      position={[center.x, center.y, center.z]}
      rotation={[0, rotation, 0]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[length, height, thickness]} />
      <meshStandardMaterial color="gray" />
    </mesh>
  );
};