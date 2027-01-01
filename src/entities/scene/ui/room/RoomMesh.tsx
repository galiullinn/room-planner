import { useRoom } from "../../model/store";
import { WallMesh } from "../wall/WallMesh";

export const RoomMesh = () => {
  const room = useRoom();

  if (room === null) return null;

  return (
    <group>
      {room.walls.map((wall) => (
        <WallMesh
          key={wall.id}
          wall={wall}
        />
      ))}
    </group>
  );
};