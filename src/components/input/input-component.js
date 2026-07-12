import { DIRECTION } from '../common/index.js';

export class InputComponent {
  /** @protected @type {boolean} */
  _up;
  /** @protected @type {boolean} */
  _down;
  /** @protected @type {boolean} */
  _left;
  /** @protected @type {boolean} */
  _right;

  constructor() {
    this.reset();
  }

  /** @type {boolean} */
  get leftIsDown() {
    return this._left;
  }

  /** @type {boolean} */
  get rightIsDown() {
    return this._right;
  }

  /** @type {boolean} */
  get downIsDown() {
    return this._down;
  }

  /** @type {boolean} */
  get upIsDown() {
    return this._up;
  }

  /** @type {import("../common/index").Direction | undefined} */
  get directionKeyPressed() {
    // cek kombinasi diagonal dulu (2 tombol bareng)
    if (this._up && this._left) {
      return DIRECTION.UP_LEFT;
    }
    if (this._up && this._right) {
      return DIRECTION.UP_RIGHT;
    }
    if (this._down && this._left) {
      return DIRECTION.DOWN_LEFT;
    }
    if (this._down && this._right) {
      return DIRECTION.DOWN_RIGHT;
    }

    // baru cek arah tunggal
    if (this._left) {
      return DIRECTION.LEFT;
    }
    if (this._right) {
      return DIRECTION.RIGHT;
    }
    if (this._up) {
      return DIRECTION.UP;
    }
    if (this._down) {
      return DIRECTION.DOWN;
    }
    return undefined;
  }

  /**
   * @returns {void}
   */
  reset() {
    this._up = false;
    this._down = false;
    this._right = false;
    this._left = false;
  }
}
