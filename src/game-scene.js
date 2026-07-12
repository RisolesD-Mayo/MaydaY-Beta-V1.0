import Phaser from 'phaser';
import { DIRECTION } from './components/common/index.js';
import { EventBusComponent } from './components/events/event-bus-component.js';
import { KeyboardInputComponent } from './components/input/keyboard-input-component.js';
import { GridMovementAnimationComponent } from './components/movement/grid-movement-animation-component.js';
import { GRID_MOVEMENT_EVENTS, GridMovementComponent } from './components/movement/grid-movement-component.js';
import { TouchJoystickInputComponent } from './components/input/touch-joystick-input-componen.js';
import { MultiInputComponent } from './components/input/multi-input-component.js';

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

    // Untuk debug
    console.log('bg size:', mainBg.width, mainBg.height);
    console.log('canvas size:', this.scale.width, this.scale.height);

    const mapWidth = mainBg.width * SCALE_FACTOR;
    const mapHeight = mainBg.height * SCALE_FACTOR;

    const gridTileSize = 32;

    // pilih posisi spawn dalam satuan "tile", lalu kali gridTileSize
    const spawnTileX = 2;
    const spawnTileY = 2;

    const player = this.add
      .sprite(spawnTileX * gridTileSize, spawnTileY * gridTileSize, 'characters', 55)
      .setOrigin(0)
      .setScale(2)
      .setName('player')
      .play('walk_down');

    player.texture.setFilter(Phaser.Textures.FilterMode.NEAREST);

    console.log('player size:', player.width, player.height);
    console.log('player displaySize:', player.displayWidth, player.displayHeight);

    this.cameras.main.setBounds(0, 0, mapWidth, mapHeight);

    this.cameras.main.startFollow(player);
    this.cameras.main.roundPixels = true;

    const playerEventBusComponent = new EventBusComponent();
    
    const keyboardInputComponent = new KeyboardInputComponent(this);

    const touchInputComponent = new TouchJoystickInputComponent(this);

    const combineInputComponent = new MultiInputComponent([
      keyboardInputComponent,
      touchInputComponent,
    ]);

    const gridMovementComponent = new GridMovementComponent({
      inputComponent: combineInputComponent,
      currentDirection: DIRECTION.DOWN,
      phaserGameObject: player,
      gridTileSize,
      eventBusComponent: playerEventBusComponent,
      isPositionValid: (pos) => {
        const spriteWidth = player.displayWidth;
        const spriteHeight = player.displayHeight;
        return (
          pos.x >= 0 &&
          pos.y >= 0 &&
          pos.x + spriteWidth <= mapWidth &&
          pos.y + spriteHeight <= mapHeight
        );
      },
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
