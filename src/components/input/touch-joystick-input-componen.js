import Phaser from 'phaser';
import { InputComponent } from './input-component.js';

/**
 * @typedef TouchJoystickInputComponentConfig
 * @type {object}
 * @property {number} [x] - x position of joystick base (screen space, default: radius + 40)
 * @property {number} [y] - y position of joystick base (screen space, default: bottom-left corner)
 * @property {number} [radius] - max radius the thumb can travel from base (default: 50)
 * @property {number} [deadZone] - minimum drag distance before a direction registers (default: 10)
 */

export class TouchJoystickInputComponent extends InputComponent {
  /** @type {Phaser.Scene} */
  #scene;
  /** @type {number} */
  #baseX;
  /** @type {number} */
  #baseY;
  /** @type {number} */
  #radius;
  /** @type {number} */
  #deadZone;
  /** @type {Phaser.GameObjects.Arc} */
  #base;
  /** @type {Phaser.GameObjects.Arc} */
  #thumb;
  /** @type {number | null} */
  #activePointerId;

  /**
   * @param {Phaser.Scene} scene
   * @param {TouchJoystickInputComponentConfig} [config]
   */
  constructor(scene, config = {}) {
    super();
    this.#scene = scene;
    this.#radius = config.radius ?? 50;
    this.#deadZone = config.deadZone ?? 10;
    this.#baseX = config.x ?? this.#radius + 40;
    this.#baseY = config.y ?? scene.scale.height - this.#radius - 40;
    this.#activePointerId = null;

    this.#createJoystick();
  }

  /**
   * @returns {void}
   */
  #createJoystick() {
    this.#base = this.#scene.add
      .circle(this.#baseX, this.#baseY, this.#radius, 0x333333, 0.4)
      .setStrokeStyle(2, 0xffffff, 0.6)
      .setScrollFactor(0)
      .setDepth(1000)
      .setInteractive();

    this.#thumb = this.#scene.add
      .circle(this.#baseX, this.#baseY, this.#radius * 0.5, 0xffffff, 0.8)
      .setScrollFactor(0)
      .setDepth(1001);

    // mulai drag hanya kalau tap dimulai di area lingkaran base
    this.#base.on('pointerdown', (pointer) => {
      this.#activePointerId = pointer.id;
      this.#updateFromPointer(pointer);
    });

    // drag bisa keluar dari area base, makanya pointermove/pointerup
    // didengarkan secara global lewat scene.input, bukan cuma di this.#base
    const onPointerMove = (pointer) => {
      if (pointer.id === this.#activePointerId) {
        this.#updateFromPointer(pointer);
      }
    };
    const onPointerUp = (pointer) => {
      if (pointer.id === this.#activePointerId) {
        this.#resetJoystick();
      }
    };

    this.#scene.input.on(Phaser.Input.Events.POINTER_MOVE, onPointerMove);
    this.#scene.input.on(Phaser.Input.Events.POINTER_UP, onPointerUp);

    this.#scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.#scene.input.off(Phaser.Input.Events.POINTER_MOVE, onPointerMove);
      this.#scene.input.off(Phaser.Input.Events.POINTER_UP, onPointerUp);
    });
  }

  /**
   * @param {Phaser.Input.Pointer} pointer
   * @returns {void}
   */
  #updateFromPointer(pointer) {
    const dx = pointer.x - this.#baseX;
    const dy = pointer.y - this.#baseY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < this.#deadZone) {
      this.reset();
      this.#thumb.setPosition(this.#baseX, this.#baseY);
      return;
    }

    // posisi visual thumb, di-clamp supaya nggak keluar dari radius
    const angleRad = Math.atan2(dy, dx);
    const clampedDistance = Math.min(distance, this.#radius);
    this.#thumb.setPosition(
      this.#baseX + Math.cos(angleRad) * clampedDistance,
      this.#baseY + Math.sin(angleRad) * clampedDistance
    );

    // snap sudut ke salah satu dari 8 arah (kelipatan 45 derajat)
    // 0 = RIGHT, 90 = DOWN, 180 = LEFT, 270 = UP (karena sumbu Y ke bawah)
    let angleDeg = Phaser.Math.RadToDeg(angleRad);
    if (angleDeg < 0) {
      angleDeg += 360;
    }
    const octant = Math.round(angleDeg / 45) % 8;

    this.#setFlagsFromOctant(octant);
  }

  /**
   * @param {number} octant - angka 0-7, tiap step mewakili 45 derajat
   * @returns {void}
   */
  #setFlagsFromOctant(octant) {
    this.reset();
    switch (octant) {
      case 0: // RIGHT
        this._right = true;
        break;
      case 1: // DOWN_RIGHT
        this._right = true;
        this._down = true;
        break;
      case 2: // DOWN
        this._down = true;
        break;
      case 3: // DOWN_LEFT
        this._down = true;
        this._left = true;
        break;
      case 4: // LEFT
        this._left = true;
        break;
      case 5: // UP_LEFT
        this._left = true;
        this._up = true;
        break;
      case 6: // UP
        this._up = true;
        break;
      case 7: // UP_RIGHT
        this._up = true;
        this._right = true;
        break;
    }
  }

  /**
   * @returns {void}
   */
  #resetJoystick() {
    this.reset();
    this.#activePointerId = null;
    this.#thumb.setPosition(this.#baseX, this.#baseY);
  }
}