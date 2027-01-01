import type { Point3D, Wall } from "./types";

export const getWallLength = (wall: Wall): number => {
  const { startPoint, endPoint} = wall;
  
  const dx = endPoint.x - startPoint.x;
  const dz = endPoint.z - startPoint.z;

  return Math.hypot(dx, dz);
};

export const getWallCenter = (wall: Wall): Point3D => {
  const { startPoint, endPoint, height } = wall;

  return {
    x: (startPoint.x + endPoint.x) / 2,
    y: startPoint.y + height / 2,
    z: (startPoint.z + endPoint.z) / 2,
  };
};

export const getWallRotation = (wall: Wall): number => {
  const { startPoint, endPoint } = wall;

  const dx = endPoint.x - startPoint.x;
  const dz = endPoint.z - startPoint.z;

  return -Math.atan2(dz, dx);
};