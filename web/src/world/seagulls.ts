import * as THREE from 'three';
import { PALETTE } from '../core/palette';

interface GullAgent {
  group: THREE.Group;
  wingL: THREE.Mesh;
  wingR: THREE.Mesh;
  orbitAngle: number;
  orbitRadius: number;
  heightOffset: number;
  speed: number;
  flapPhase: number;
}

/**
 * Iconic Wind-Waker-style soaring flock of cel-shaded seagulls wheeling around
 * the player's mast and nearby island shores!
 */
export class SeagullFlock {
  public readonly group = new THREE.Group();
  private readonly gulls: GullAgent[] = [];

  constructor(count = 9) {
    const bodyMat = new THREE.MeshBasicMaterial({ color: PALETTE.oceanFoam });
    const tipMat = new THREE.MeshBasicMaterial({ color: PALETTE.outlineInk });
    const beakMat = new THREE.MeshBasicMaterial({ color: PALETTE.surgeGold });

    for (let i = 0; i < count; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.72), bodyMat);
      const beak = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.26), beakMat);
      beak.position.set(0, -0.01, 0.44);

      const wingGeom = new THREE.BoxGeometry(0.88, 0.05, 0.28);
      wingGeom.translate(0.44, 0, 0);
      const wingR = new THREE.Mesh(wingGeom, bodyMat);
      wingR.position.set(0.08, 0.04, 0.05);
      const tipR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.24), tipMat);
      tipR.position.set(0.82, 0, 0);
      wingR.add(tipR);

      const wingGeomL = new THREE.BoxGeometry(0.88, 0.05, 0.28);
      wingGeomL.translate(-0.44, 0, 0);
      const wingL = new THREE.Mesh(wingGeomL, bodyMat);
      wingL.position.set(-0.08, 0.04, 0.05);
      const tipL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.24), tipMat);
      tipL.position.set(-0.82, 0, 0);
      wingL.add(tipL);

      g.add(body, beak, wingL, wingR);
      this.group.add(g);

      this.gulls.push({
        group: g,
        wingL,
        wingR,
        orbitAngle: (i / count) * Math.PI * 2,
        orbitRadius: 16 + (i % 4) * 9,
        heightOffset: 10 + (i % 3) * 4.5,
        speed: 0.42 + (i % 3) * 0.14,
        flapPhase: i * 1.3,
      });
    }
  }

  update(center: THREE.Vector3, time: number, dt: number): void {
    for (const b of this.gulls) {
      b.orbitAngle += b.speed * dt;
      const x = center.x + Math.cos(b.orbitAngle) * b.orbitRadius;
      const z = center.z + Math.sin(b.orbitAngle) * b.orbitRadius;
      const y = b.heightOffset + Math.sin(time * 1.4 + b.flapPhase) * 2.2;

      b.group.position.set(x, y, z);
      b.group.rotation.y = -b.orbitAngle;
      b.group.rotation.z = 0.22; // Graceful banking turn

      const flap = Math.sin(time * 7.2 + b.flapPhase) * 0.42;
      b.wingR.rotation.z = flap;
      b.wingL.rotation.z = -flap;
    }
  }
}
