import Phaser from 'phaser';
import { DIRECTION } from './components/common/index.js';
import { EventBusComponent } from './components/events/event-bus-component.js';
import { KeyboardInputComponent } from './components/input/keyboard-input-component.js';
import { GridMovementAnimationComponent } from './components/movement/grid-movement-animation-component.js';
import { GRID_MOVEMENT_EVENTS, GridMovementComponent } from './components/movement/grid-movement-component.js';

const SCALE_FACTOR = 2;

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    this.load.pack('assetPack', 'assets/data/assets.json');
    this.load.animation('gemData', 'assets/data/animations.json');
  }

  create() {
    const mainBg = this.add.image(0, 0, 'background').setOrigin(0).setScale(2);
    const player = this.add
      .sprite(220 * SCALE_FACTOR, 220 * SCALE_FACTOR, 'characters', 55)
      .setOrigin(0)
      .setScale(SCALE_FACTOR)
      .setName('player')
      .play('walk_down');
    this.cameras.main.setBounds(0, 0, this.scale.width * SCALE_FACTOR, this.scale.height * SCALE_FACTOR);
    this.cameras.main.startFollow(player);
    const playerEventBusComponent = new EventBusComponent();
    const keyboardInputComponent = new KeyboardInputComponent(this);
    const gridMovementComponent = new GridMovementComponent({
      inputComponent: keyboardInputComponent,
      currentDirection: DIRECTION.DOWN,
      phaserGameObject: player,
      gridTileSize: 32,
      eventBusComponent: playerEventBusComponent,
    });
    new GridMovementAnimationComponent({
      gridMovementComponent,
      phaserGameObject: player,
      idleFrameConfig: {
        DOWN: 55,
        LEFT: 67,
        RIGHT: 79,
        UP: 91,
      },
      movementAnimationConfig: {
        DOWN: 'walk_down',
        LEFT: 'walk_left',
        RIGHT: 'walk_right',
        UP: 'walk_up',
      },
    });

    /* start of code for camera minimap */
    /* end of code for camera minimap */

    const qKey = this.input.keyboard.addKey('q');
    qKey.once(Phaser.Input.Keyboard.Events.DOWN, () => {
    });
  }
}
