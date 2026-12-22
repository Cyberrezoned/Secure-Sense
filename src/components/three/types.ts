import type { Camera, Scene, Vector3 } from 'three';

export type SceneWorld = {
  scene: Scene;
  camera: Camera;
  /** Points the HTML labels follow, in the order the labels are given. */
  anchors: Vector3[];
  /** A time, in seconds, at which the scene is complete. Used for the still frame. */
  stillAt: number;
  update: (time: number, delta: number, pointer: { x: number; y: number }) => void;
  resize: (width: number, height: number) => void;
  setTheme: (dark: boolean) => void;
};

export type SceneBuilder = () => SceneWorld;
