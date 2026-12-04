import * as THREE from 'three';

export interface CircleObstacle {
  id: string;
  x: number;
  z: number;
  radius: number;
  minY: number;
  maxY: number;
}

/**
 * Lightweight, rock-solid cylinder obstacle solver for islands, buildings,
 * stone arch columns, trees, chests, NPCs, and shrines.
 * Supports vertical bounds so paragliding/grappling over roofs stays unobstructed.
 */
export class ObstacleColliderSet {
  public readonly obstacles: CircleObstacle[] = [];

  add(id: string, x: number, z: number, radius: number, minY: number, maxY: number): void {
    this.obstacles.push({ id, x, z, radius, minY, maxY });
  }

  /**
   * Resolves horizontal overlap between a moving actor cylinder and all static obstacles.
   * Slides cleanly along surfaces and zeroes only the inward velocity component.
   */
  resolve(
    pos: THREE.Vector3,
    vel: THREE.Vector3 | null,
    actorRadius: number,
    actorHeight = 1.85,
  ): boolean {
    let hitAny = false;

    // 2 solver passes eliminate corner jitter where two colliders meet
    for (let pass = 0; pass < 2; pass++) {
      let passHit = false;
      const actorTop = pos.y + actorHeight;

      for (let i = 0; i < this.obstacles.length; i++) {
        const obs = this.obstacles[i];
        if (pos.y >= obs.maxY || actorTop <= obs.minY) continue;

        const dx = pos.x - obs.x;
        const dz = pos.z - obs.z;
        const minDist = obs.radius + actorRadius;
        const distSq = dx * dx + dz * dz;

        if (distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq);
          const nx = dist > 0.0001 ? dx / dist : 1;
          const nz = dist > 0.0001 ? dz / dist : 0;
          const push = minDist - dist;

          pos.x += nx * push;
          pos.z += nz * push;

          if (vel) {
            const inward = vel.x * nx + vel.z * nz;
            if (inward < 0) {
              vel.x -= nx * inward;
              vel.z -= nz * inward;
            }
          }

          passHit = true;
          hitAny = true;
        }
      }

      if (!passHit) break;
    }

    return hitAny;
  }
}

/**
 * Separates two vertical-cylinder actors (e.g. Hero vs Enemy) horizontally so they never clip through each other.
 */
export function resolveActorPairSeparation(
  posA: THREE.Vector3,
  velA: THREE.Vector3 | null,
  radiusA: number,
  posB: THREE.Vector3,
  radiusB: number,
  maxVertDiff = 2.1,
): boolean {
  if (Math.abs(posA.y - posB.y) > maxVertDiff) return false;
  const dx = posA.x - posB.x;
  const dz = posA.z - posB.z;
  const minDist = radiusA + radiusB;
  const distSq = dx * dx + dz * dz;
  if (distSq >= minDist * minDist) return false;

  const dist = Math.sqrt(distSq);
  const nx = dist > 0.0001 ? dx / dist : 1;
  const nz = dist > 0.0001 ? dz / dist : 0;
  const push = minDist - dist;

  posA.x += nx * push;
  posA.z += nz * push;
  if (velA) {
    const inward = velA.x * nx + velA.z * nz;
    if (inward < 0) {
      velA.x -= nx * inward;
      velA.z -= nz * inward;
    }
  }
  return true;
}
