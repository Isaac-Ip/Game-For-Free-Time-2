/* global Phaser */

// Copyright (c) 2025 Isaac Ip All rights reserved
//
// Created by: Isaac Ip
// Created on: Oct 2025
// This is the Phaser 3 game configuration file.

// scene import statements
import SplashScene from './splashScene.js'
import TitleScene from './titleScene.js'
import GameScene from './gameScene.js'
import UpgradeScene from './upgradeScene.js'
import PhysicalUpgrades from './physicalUpgrades.js'
import EnemyUpgrades from './enemyUpgrades.js'

// create the new scenes
const splashScene = new SplashScene()
const titleScene = new TitleScene()
const gameScene = new GameScene()
const upgradeScene = new UpgradeScene();
const physicalUpgrades = new PhysicalUpgrades()
const enemyUpgrades = new EnemyUpgrades()

/**
 * Start Phaser Game.
 */
const config = {
  type: Phaser.AUTO,
  width: 1920,
  height: 1080,
  physics: {
    default: 'matter',
    matter: {
      debug: true,
      gravity: { y: 0 }
    }
  },
  backgroundColor: 0x5f6e7a,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

const game = new Phaser.Game(config);

game.scene.add('splashScene', splashScene);
game.scene.add('titleScene', titleScene);
game.scene.add('gameScene', gameScene);
game.scene.add('upgradeScene', upgradeScene);
game.scene.add('physicalUpgrades', physicalUpgrades);
game.scene.add('enemyUpgrades', enemyUpgrades);

game.scene.start('splashScene');
