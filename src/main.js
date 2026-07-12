import Phaser from 'phaser';
import { GameScene } from './game-scene.js';

class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  preload() {
  }

  create() {
    this.player = this.add.rectangle(400, 300, 50, 50, 0x00ff00);

    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);

    this.keys = this.input.keyboard.addKeys('W,A,S,D');

    this.moveState = { up: false, down: false, left: false, right: false };

    const createBtn = (x, y, label, direction) => {
      let btn = this.add.rectangle(x, y, 60, 60, 0x888888).setInteractive();
      this.add.text(x, y, label, { color: '#000000', fontSize: '24px', fontStyle: 'bold' }).setOrigin(0.5);

      btn.on('pointerdown', () => this.moveState[direction] = true);
      btn.on('pointerup', () => this.moveState[direction] = false);
      btn.on('pointerout', () => this.moveState[direction] = false);
    };

    createBtn(100, 400, 'W', 'up');
    createBtn(35, 465, 'A', 'left');
    createBtn(100, 465, 'S', 'down');
    createBtn(165, 465, 'D', 'right');
  }

  update() {
    const speed = 250;
    let velocityX = 0;
    let velocityY = 0;

    if (this.keys.A.isDown || this.moveState.left) {
      velocityX = -speed;
    } else if (this.keys.D.isDown || this.moveState.right) {
      velocityX = speed;
    }

    if (this.keys.W.isDown || this.moveState.up) {
      velocityY = -speed;
    } else if (this.keys.S.isDown || this.moveState.down) {
      velocityY = speed;
    }

    this.player.body.setVelocity(velocityX, velocityY);
  }
}

const config = {
  type: Phaser.WEBGL,
  canvas: document.getElementById('gameCanvas'),
  width: 800,
  height: 600,
  pixelArt: true,
  roundPixels: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [GameScene]
};

const game = new Phaser.Game(config);