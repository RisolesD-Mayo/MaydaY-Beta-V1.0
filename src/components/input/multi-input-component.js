import { InputComponent } from './input-component.js';

/**
 * Menggabungkan beberapa InputComponent (misal keyboard + touch joystick)
 * jadi satu input source. Arah dianggap aktif kalau SALAH SATU dari
 * component yang digabung melaporkan arah itu aktif (logical OR).
 *
 * Berguna untuk development: bisa test pakai keyboard tanpa harus selalu
 * gerakin virtual joystick, sementara di device asli touch tetap jalan.
 */
export class MultiInputComponent extends InputComponent {
  /** @type {InputComponent[]} */
  #components;

  /**
   * @param {InputComponent[]} components - daftar InputComponent yang mau digabung
   */
  constructor(components) {
    super();
    this.#components = components;
  }

  /**
   * @returns {void}
   */
  #syncFlags() {
    this._up = this.#components.some((component) => component.upIsDown);
    this._down = this.#components.some((component) => component.downIsDown);
    this._left = this.#components.some((component) => component.leftIsDown);
    this._right = this.#components.some((component) => component.rightIsDown);
  }

  /** @type {boolean} */
  get leftIsDown() {
    this.#syncFlags();
    return super.leftIsDown;
  }

  /** @type {boolean} */
  get rightIsDown() {
    this.#syncFlags();
    return super.rightIsDown;
  }

  /** @type {boolean} */
  get downIsDown() {
    this.#syncFlags();
    return super.downIsDown;
  }

  /** @type {boolean} */
  get upIsDown() {
    this.#syncFlags();
    return super.upIsDown;
  }

  /** @type {import("../common/index").Direction | undefined} */
  get directionKeyPressed() {
    this.#syncFlags();
    return super.directionKeyPressed;
  }
}