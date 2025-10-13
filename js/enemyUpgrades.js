/* global Phaser */

// Copyright (c) 2025 Isaac Ip All rights reserved
//
// Created by: Isaac Ip
// Created on: Sep 2025
// This is the Enemy Upgrades Scene

class EnemyUpgrades extends Phaser.Scene {
  constructor() {
    super({ key: 'enemyUpgrades' });

    this.background = null;
  }

  preload() {
    this.load.image('enemy-tree-map', './assets/enemy-tree-map.png')
  }

  create(data) {
    this.cameras.main.setBackgroundColor('#494949ff')
    this.background = this.add.sprite(1920 / 2, 1080 / 2, 'enemy-tree-map')

    this.input.keyboard.on('keydown-ESC', () => {
      this.scene.switch('gameScene');
    });
  }

  update(time, delta) {

  }
}

export default EnemyUpgrades

