export type ViewMode = "2d" | "3d";

export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export interface Wall {
  id: string;
  startPoint: Point3D;
  endPoint: Point3D;
  height: number;
  thickness: number;
}

export interface Room {
  walls: Wall[];
}