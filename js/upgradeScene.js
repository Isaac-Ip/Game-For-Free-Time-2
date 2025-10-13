/* global Phaser */


// Copyright (c) 2025 Isaac Ip All rights reserved
//
// Created by: Isaac Ip
// Created on: Sep 2025
// This is the Upgrade Scene

class UpgradeScene extends Phaser.Scene {
  constructor() {
    super({ key: 'upgradeScene' });

  }

  preload() {
    this.load.image('upgrade-panel', './assets/upgrade-panel.png')
    this.load.image('physical', './assets/physical.png')
  }

  create(data) {
    this.cameras.main.setBackgroundColor('#494949ff')
    this.background = this.add.sprite(1920 / 2, 1080 / 2, 'upgrade-panel')

    const physicalButton = this.add.image(480, 540, 'physical').setInteractive()
    physicalButton.on('pointerdown', () => {
      this.scene.start('physicalUpgrades')
    })

    this.input.keyboard.on('keydown-ESC', () => {
      this.scene.switch('gameScene');
    });
  }


  update(time, delta) {

  }
}


export default UpgradeScene

