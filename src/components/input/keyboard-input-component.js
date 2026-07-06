import Phaser from 'phaser';
import { InputComponent } from './input-component.js';

export class KeyboardInputComponent extends InputComponent {
  /** @type {Phaser.Types.Input.Keyboard.CursorKeys | undefined} */
  #cursorKeys;
  /** @type {any} */
  #wasdKeys;

  /**
   * @param {Phaser.Scene} scene
   */
  constructor(scene) {
    super();

    if (!scene.input.keyboard === undefined) {
      console.log('Phaser Keyboard Plugin is not enabled, KeyboardInputComponent will not work properly');
      return;
    }
    this.#cursorKeys = scene.input.keyboard.createCursorKeys();
    this.#wasdKeys = scene.input.keyboard.addKeys('W,A,S,D');

    scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this);
    scene.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      () => {
        scene.events.off(Phaser.Scenes.Events.UPDATE, this.update, this);
      },
      this
    );
  }

  /**
   * @returns {void}
   */
  update() {
    if (this.#cursorKeys === undefined || this.#wasdKeys === undefined) {
      return;
    }
    this._up = this.#cursorKeys.up.isDown || this.#wasdKeys.W.isDown || false;
    this._down = this.#cursorKeys.down.isDown || this.#wasdKeys.S.isDown || false;
    this._left = this.#cursorKeys.left.isDown || this.#wasdKeys.A.isDown || false;
    this._right = this.#cursorKeys.right.isDown || this.#wasdKeys.D.isDown || false;
  }
}
