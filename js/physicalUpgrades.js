/* global Phaser */

// Copyright (c) 2025 Isaac Ip All rights reserved
//
// Created by: Isaac Ip
// Created on: Sep 2025
// This is the Physical Upgrades Scene

class PhysicalUpgrades extends Phaser.Scene {
  constructor() {
    super({ key: 'physicalUpgrades' });

    this.background = null;
  }

  preload() {
    this.load.image('skill-tree-map', './assets/skill-tree-map.png')
    this.load.image('physical', './assets/physical.png')
    this.load.image('ordinary-swordsman', './assets/physical-assets/ordinary-swordsman.png' )
    this.load.image('great-swordsman', './assets/physical-assets/great-swordsman.png' )
    this.load.image('master-swordsman', './assets/physical-assets/master-swordsman.png' )
    this.load.image('sword-saint', './assets/physical-assets/sword-saint.png' )
    this.load.image('sword-boost', './assets/physical-assets/sword-boost.png' )
    this.load.image('sword-orbitspeed', './assets/physical-assets/sword-orbitspeed.png' )
    this.load.image('sword-size', './assets/physical-assets/sword-size.png' )
  }

  create(data) {
    const gameScene = this.scene.get('gameScene');

    this.cameras.main.setBackgroundColor('#494949ff')
    this.background = this.add.sprite(1920 / 2, 1080 / 2, 'skill-tree-map')

    this.physicalButton = this.add.image(960, 84, 'physical')

    const ordinarySwordsmanButton = this.add.image(960, 312, 'ordinary-swordsman').setInteractive()
    ordinarySwordsmanButton.on('pointerdown', () => {
      if (gameScene) {
        gameScene.swordCount = 1;
        gameScene.resetOrbitingSwords();
      }
    })

    ordinarySwordsmanButton.on('pointerover', () => {
      this.level1SwordsmanText = this.add.text(960, 312 + 150, 'Ordinary Swordsman:\nLike the others: weak.\n\nClick to Upgrade\n1 XP Point', {
        font: '32px Arial', 
        fill: '#fff', 
        align: 'center', 
        backgroundColor: '#909090ff', 
        stroke: '#000000', 
        strokeThickness: 4
      }).setOrigin(0.5);
    })
    ordinarySwordsmanButton.on('pointerout', () => { 
      if (this.level1SwordsmanText && this.level1SwordsmanText.destroy) this.level1SwordsmanText.destroy();
    })

    const greatSwordsmanButton = this.add.image(468, 540, 'great-swordsman').setInteractive()
    greatSwordsmanButton.on('pointerdown', () => {
      if (gameScene) {
        gameScene.swordCount = 2;
        gameScene.resetOrbitingSwords();
      }
    })

    greatSwordsmanButton.on('pointerover', () => {
      this.level2SwordsmanText = this.add.text(468, 540 + 150, 'Great Swordsman:\nFamous ≠ Strong\n\nClick to Upgrade\n5 XP Points', {
        font: '32px Arial',
        fill: '#fff',
        align: 'center',
        backgroundColor: '#909090ff',
        stroke: '#000000',
        strokeThickness: 4
      }).setOrigin(0.5);
    })
    greatSwordsmanButton.on('pointerout', () => {
      if (this.level2SwordsmanText && this.level2SwordsmanText.destroy) this.level2SwordsmanText.destroy();
    })

    const masterSwordsmanButton = this.add.image(348, 768, 'master-swordsman').setInteractive()
    masterSwordsmanButton.on('pointerdown', () => {
      if (gameScene) {
        gameScene.swordCount = 4;
        gameScene.resetOrbitingSwords();
      }
    })

    masterSwordsmanButton.on('pointerover', () => {
      this.level3SwordsmanText = this.add.text(348, 768 + 150, 'Master Swordsman:\nFirst Taste of Power\n\nClick to Upgrade\n25 XP Points', {
        font: '32px Arial',
        fill: '#fff',
        align: 'center',
        backgroundColor: '#909090ff',
        stroke: '#000000',
        strokeThickness: 4
      }).setOrigin(0.5);
    })
    masterSwordsmanButton.on('pointerout', () => {
      if (this.level3SwordsmanText && this.level3SwordsmanText.destroy) this.level3SwordsmanText.destroy();
    })

    const swordSaintButton = this.add.image(216, 996, 'sword-saint').setInteractive()
    swordSaintButton.on('pointerdown', () => {
      if (gameScene) {
        gameScene.swordCount = 8;
        gameScene.resetOrbitingSwords();
      }
    })

    swordSaintButton.on('pointerover', () => {
      this.level4SwordsmanText = this.add.text(216, 996 - 150, 'Sword Saint:\nStrongest Mortal\n\nClick to Upgrade\n125 XP Points', {
        font: '32px Arial',
        fill: '#fff',
        align: 'center',
        backgroundColor: '#909090ff',
        stroke: '#000000',
        strokeThickness: 4
      }).setOrigin(0.5);
    })
    swordSaintButton.on('pointerout', () => {
      if (this.level4SwordsmanText && this.level4SwordsmanText.destroy) this.level4SwordsmanText.destroy();
    })

    const swordBoostButton = this.add.image(588, 768, 'sword-boost').setInteractive()
    swordBoostButton.on('pointerdown', () => {
      if (gameScene) {
        gameScene.swordOrbitSpeed = 0.06;
        gameScene.swordSize = 1;
        gameScene.resetOrbitingSwords();
      }
    })

    const swordOrbitButton = this.add.image(468, 996, 'sword-orbitspeed').setInteractive()
    swordOrbitButton.on('pointerdown', () => {
      if (gameScene) {
        gameScene.swordOrbitSpeed = 0.1;
        gameScene.resetOrbitingSwords();
      }
    })

    const swordSizeButton = this.add.image(708, 996, 'sword-size').setInteractive()
    swordSizeButton.on('pointerdown', () => {
      if (gameScene) {
        gameScene.swordSize = 2;
        gameScene.resetOrbitingSwords();
      }
    })

    this.input.keyboard.on('keydown-ESC', () => {
      // Fix: Only switch if gameScene exists and is running
      if (gameScene && gameScene.scene && gameScene.scene.isActive()) {
        gameScene.resetOrbitingSwords();
        this.scene.switch('gameScene');
      } else {
        // If gameScene is not active, use start instead of switch
        this.scene.start('gameScene');
      }
    });
  }

  update(time, delta) {

  }
}

export default PhysicalUpgrades

