/* global Phaser */

// Copyright (c) 2025 Isaac Ip All rights reserved
//
// Created by: Isaac Ip
// Created on: Apr 2025
// This is the Game Scene

/**
 * This class is the Game Scene.
 */
class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'gameScene' })

    this.player = null;

    this.playerHp = 100;
  }

  init(data) {
    this.cameras.main.setBackgroundColor('#494949ff')
  }

  preload() {
   
  }

  create(data) {
    this.cameras.main.setBackgroundColor('#494949ff');
    this.background = this.add.sprite(1920 / 2, 1080 / 2, 'game-scene-background');
  }
  update(time, delta) { 
    // Player movement
    // Always set speed to 15, never doubled
    const keyUpObj = this.input.keyboard.addKey('W');
    const keyLeftObj = this.input.keyboard.addKey('A');
    const keyRightObj = this.input.keyboard.addKey('D');
    const keyDownObj = this.input.keyboard.addKey('S');

    let vx = 0, vy = 0;
    const speed = 15; // Always use 15, never doubled
    if (keyLeftObj.isDown === true) vx -= speed;
    if (keyRightObj.isDown === true) vx += speed;
    if (keyUpObj.isDown === true) vy -= speed;
    if (keyDownObj.isDown === true) vy += speed;
    this.player.setVelocity(vx, vy);
  
}
export default GameScene
