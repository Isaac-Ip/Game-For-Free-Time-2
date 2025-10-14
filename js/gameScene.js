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
    this.archer = null;
    this.sword = null;
    this.swordOrbitRadius = 200;
    this.swordOrbitAngle = 0;
    this.swordOrbitSpeed = 0.04;
    this.swordSize = 0;

    this.playerHp = 100;
    this.healthBar = null;
    this.healthBarBg = null;

    this.swordCount = 0;
    this.swords = [];
    this.swordRespawnTimers = [];

    this.archerGroup = [];
    this.arrowGroup = [];

    // XP/level system
    this.playerXp = 0;
    this.playerXpLimit = 1;
    this.playerLevel = 1;
    this.playerSkillPoints = 0;
    this.xpBar = null;
    this.xpBarBg = null;
    this.xpText = null;
  }

  init(data) {
    this.cameras.main.setBackgroundColor('#494949ff')
  }
      createArcher() {
    const archerXLocation = Math.floor(Math.random() * 1920) + 1;
    let archerXVelocity = Math.floor(Math.random() * 5) + 1;
    archerXVelocity *= Math.round(Math.random()) ? 1 : -1;
    let anArcher = this.matter.add.sprite(archerXLocation, 100, "archer");
    anArcher.setScale(0.5);
    anArcher.setBody({ type: 'rectangle', width: anArcher.width * 0.5, height: anArcher.height * 0.5 });
    anArcher.setVelocity(archerXVelocity, 2);
    anArcher.setIgnoreGravity(true);
    anArcher.isArcher = true;
    anArcher.isArmored = false;
    anArcher.hp = 3;
    anArcher.body.collisionFilter.category = 0x0002;
    anArcher.reloadState = 'idle';
    anArcher.reloadFrame = 0;
    anArcher.reloadTimer = 0;
    anArcher.arrowCooldown = 0;
    this.archerGroup.push(anArcher);
  }

  preload() {
    this.load.image('game-scene-background', './assets/game-scene-background.png')
    this.load.image('player', './assets/starting-player.png')
    this.load.image('archer', './assets/archer.png')
    this.load.image('arrow', './assets/arrow.png')
    this.load.image('sword', './assets/sword.png');
    this.load.image('better-sword', './assets/better-sword.png');
    this.load.image('best-sword', './assets/best-sword.png');
    this.load.image('archer_reload1', './assets/archer-assets/archer-reload-1.png');
    this.load.image('archer_reload2', './assets/archer-assets/archer-reload-2.png');
    this.load.image('archer_reload3', './assets/archer-assets/archer-reload-3.png');
  }

  create(data) {
    this.cameras.main.setBackgroundColor('#494949ff');
    this.background = this.add.sprite(1920 / 2, 1080 / 2, 'game-scene-background');

    // Border walls
    this.leftWall = this.matter.add.rectangle(5, 1080 / 2, 5, 1080, { isStatic: true, label: 'border' });
    this.rightWall = this.matter.add.rectangle(1920 - 5, 1080 / 2, 5, 1080, { isStatic: true, label: 'border' });
    this.topWall = this.matter.add.rectangle(1920 / 2, 5, 1920, 5, { isStatic: true, label: 'border' });
    this.bottomWall = this.matter.add.rectangle(1920 / 2, 1080 - 5, 1920, 5, { isStatic: true, label: 'border' });

    // Player setup
    // Always destroy and recreate player to avoid invisible/duplicate bugs
    if (this.player && this.player.destroy) {
      this.player.destroy();
      this.player = null;
    }
    this.player = this.matter.add.sprite(1920 / 2, 1080 / 2, 'player');
    this.player.setVisible(true); // Ensure player is visible
    this.player.setScale(0.5);
    this.player.setOrigin(0.5);
    this.player.setBody({ type: 'rectangle', width: this.player.width * 0.5, height: this.player.height * 0.5 });
    this.player.setIgnoreGravity(true);
    this.player.body.collisionFilter.category = 0x0001;
    this.player.body.label = 'player';

    // Health bar setup
    if (!this.healthBarBg || !this.healthBarBg.active) {
      this.healthBarBg = this.add.rectangle(50, 50, 204, 24, 0x222222).setOrigin(0, 0).setDepth(10);
    } else {
      this.healthBarBg.setVisible(true);
      this.healthBarBg.active = true;
    }
    if (!this.healthBar || !this.healthBar.active) {
      this.healthBar = this.add.rectangle(52, 52, 200, 20, 0x00ff00).setOrigin(0, 0).setDepth(11);
    } else {
      this.healthBar.setVisible(true);
      this.healthBar.active = true;
    }

    // XP bar setup
    if (!this.xpBarBg || !this.xpBarBg.active) {
      this.xpBarBg = this.add.rectangle(50, 80, 204, 24, 0x222222).setOrigin(0, 0).setDepth(10);
    } else {
      this.xpBarBg.setVisible(true);
      this.xpBarBg.active = true;
    }
    if (!this.xpBar || !this.xpBar.active) {
      this.xpBar = this.add.rectangle(52, 82, 200, 20, 0x00aaff).setOrigin(0, 0).setDepth(11);
    } else {
      this.xpBar.setVisible(true);
      this.xpBar.active = true;
    }
    if (!this.xpText || !this.xpText.active) {
      if (this.xpText && this.xpText.destroy) this.xpText.destroy();
      this.xpText = this.add.text(52, 104, 'Level: 1', { font: '20px Arial', fill: '#fff' }).setOrigin(0, 0).setDepth(12);
    } else {
      this.xpText.setVisible(true);
    }

    // Archer setup
    // Only create archers if not already created
    if (!this.archerGroup) this.archerGroup = [];
    if (!this.arrowGroup) this.arrowGroup = [];
    if (this.archerGroup.length === 0) this.createArcher();

    // Arrow collision event
    this.matter.world.off('collisionstart');
    this.matter.world.on('collisionstart', (event) => {
      event.pairs.forEach((pair) => {
        const { bodyA, bodyB } = pair;
        // Arrow hits player
        if (
          (bodyA.label === 'arrow' && bodyB.label === 'player') ||
          (bodyB.label === 'arrow' && bodyA.label === 'player')
        ) {
          let arrowSprite = null;
          if (bodyA.label === 'arrow') arrowSprite = bodyA.gameObject;
          if (bodyB.label === 'arrow') arrowSprite = bodyB.gameObject;
          if (arrowSprite && !arrowSprite._destroyed) {
            if (this.playerHp > 0) {
              this.playerHp -= 1;
              this.updateHealthBar();
            }
            arrowSprite._destroyed = true;
            arrowSprite.destroy();
            const idx = this.arrowGroup.indexOf(arrowSprite);
            if (idx !== -1) this.arrowGroup.splice(idx, 1);
          }
        }
        // Arrow hits border
        if (
          (bodyA.label === 'arrow' && bodyB.label === 'border') ||
          (bodyB.label === 'arrow' && bodyA.label === 'border')
        ) {
          let arrowSprite = null;
          if (bodyA.label === 'arrow') arrowSprite = bodyA.gameObject;
          if (bodyB.label === 'arrow') arrowSprite = bodyB.gameObject;
          if (arrowSprite && !arrowSprite._destroyed) {
            arrowSprite._destroyed = true;
            arrowSprite.destroy();
            const idx = this.arrowGroup.indexOf(arrowSprite);
            if (idx !== -1) this.arrowGroup.splice(idx, 1);
          }
        }
      });
    });

    // Spawn swords if swordCount > 0
    this.resetOrbitingSwords();
  }

  resetOrbitingSwords() {
    this.swords.forEach(sword => sword && sword.destroy && sword.destroy());
    this.swords = [];
    this.swordRespawnTimers = [];
    if (this.player && this.swordCount > 0) {
      let skin = 'sword';
      if (this.swordCount === 4) skin = 'better-sword';
      if (this.swordCount === 8) skin = 'best-sword';
      for (let i = 0; i < this.swordCount; i++) {
        const sword = this.add.image(this.player.x, this.player.y, skin);
        if (this.swordSize === 2) sword.setScale(0.5);
        else if (this.swordSize === 1) sword.setScale(0.35);
        else if (this.swordSize === 0) sword.setScale(0.2);
        sword.isOrbitingSword = true;
        this.swords.push(sword);
        this.swordRespawnTimers.push(0);
      }
    }
  }

  updateHealthBar() {
    if (!this.healthBar) return;
    const hpPercent = Math.max(this.playerHp, 0) / 100;
    this.healthBar.width = 200 * hpPercent;
    if (hpPercent > 0.5) {
      this.healthBar.fillColor = 0x00ff00;
    } else if (hpPercent > 0.2) {
      this.healthBar.fillColor = 0xffff00;
    } else {
      this.healthBar.fillColor = 0xff0000;
    }
  }

  updateXpBar() {
    if (!this.xpBar) return;
    this.xpBar.width = 200 * Math.min(this.playerXp / this.playerXpLimit, 1);
    if (this.xpText) {
      this.xpText.setText(`Level: ${this.playerLevel} | XP: ${this.playerXp.toFixed(2)} / ${this.playerXpLimit.toFixed(2)} | Skill Points: ${this.playerSkillPoints}`);
      this.xpText.setVisible(true);
    }
  }

  addXp(amount) {
    this.playerXp += amount;
    while (this.playerXp >= this.playerXpLimit) {
      this.playerXp -= this.playerXpLimit;
      this.playerLevel += 1;
      this.playerSkillPoints += 1;
      this.playerXpLimit *= 1.04;
    }
    this.updateXpBar();
  }

  update(time, delta) {
    // Player rotation towards pointer
    const pointer = this.input.activePointer;
    if (this.player && pointer) {
      const dx = pointer.x - this.player.x;
      const dy = pointer.y - this.player.y;
      const angle = Math.atan2(dy, dx);
      this.player.setRotation(angle);
    }

    // Player movement
    // Always set speed to 15, never doubled
    const keyUpObj = this.input.keyboard.addKey('W');
    const keyLeftObj = this.input.keyboard.addKey('A');
    const keyRightObj = this.input.keyboard.addKey('D');
    const keyDownObj = this.input.keyboard.addKey('S');
    const keyUpgradeObj = this.input.keyboard.addKey('P');

    let vx = 0, vy = 0;
    const speed = 15; // Always use 15, never doubled
    if (keyLeftObj.isDown === true) vx -= speed;
    if (keyRightObj.isDown === true) vx += speed;
    if (keyUpObj.isDown === true) vy -= speed;
    if (keyDownObj.isDown === true) vy += speed;
    this.player.setVelocity(vx, vy);

    if (keyUpgradeObj.isDown === true) {
      this.scene.switch('upgradeScene');
    }

    // Archer logic
    if (!Array.isArray(this.archerGroup)) this.archerGroup = [];
    this.archerGroup.forEach((archer) => {
      if (!archer || archer._destroyed) return;
      const dx = this.player.x - archer.x;
      const dy = this.player.y - archer.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const angle = Math.atan2(dy, dx);
      archer.setRotation(angle);

      if (distance > 1000) {
        archer.reloadState = 'idle';
        archer.setTexture('archer');
        archer.setVelocity(Math.cos(angle) * 2, Math.sin(angle) * 2);
      } else {
        archer.setVelocity(0, 0);

        if (archer.reloadState === 'idle') {
          archer.reloadState = 'reloading';
          archer.reloadFrame = 0;
          archer.reloadTimer = 0;
        }

        if (archer.reloadState === 'reloading') {
          archer.reloadTimer += delta;
          if (archer.reloadTimer > 200) {
            archer.reloadFrame++;
            archer.reloadTimer = 0;
            if (archer.reloadFrame === 1) archer.setTexture('archer_reload1');
            if (archer.reloadFrame === 2) archer.setTexture('archer_reload2');
            if (archer.reloadFrame === 3) archer.setTexture('archer_reload3');
          }
          if (archer.reloadFrame > 3) {
            archer.reloadState = 'shooting';
          }
        }

        if (archer.reloadState === 'shooting') {
          const arrowOffset = 60;
          const arrowX = archer.x + Math.cos(angle) * arrowOffset;
          const arrowY = archer.y + Math.sin(angle) * arrowOffset;
          const arrow = this.matter.add.sprite(arrowX, arrowY, 'arrow');
          arrow.setScale(0.5);
          arrow.setBody({ type: 'rectangle', width: arrow.width * 0.5, height: arrow.height * 0.5 });
          arrow.setVelocity(Math.cos(angle) * 50, Math.sin(angle) * 50);
          arrow.setRotation(angle);
          arrow.setIgnoreGravity(true);
          arrow.body.label = 'arrow';
          this.arrowGroup.push(arrow);

          archer.setTexture('archer');
          archer.reloadState = 'idle';
          archer.reloadFrame = 0;
          archer.reloadTimer = 0;
        }
      }
    });

    // Orbiting swords logic
    if (Array.isArray(this.swords) && this.swords.length > 0 && this.player) {
      const radius = this.swordOrbitRadius;
      const baseAngle = this.swordOrbitAngle;
      for (let i = 0; i < this.swords.length; i++) {
        const sword = this.swords[i];
        if (!sword) continue;
        const angle = baseAngle + (2 * Math.PI * i / this.swords.length);
        const swordX = this.player.x + Math.cos(angle) * radius;
        const swordY = this.player.y + Math.sin(angle) * radius;
        sword.x = swordX;
        sword.y = swordY;
        if (this.swordCount === 4 || this.swordCount === 8) {
          sword.setRotation(angle + Math.PI / 4);
        } else {
          sword.setRotation(angle + Math.PI * 2);
        }
      }
      this.swordOrbitAngle += this.swordOrbitSpeed;
    }

    // Sword-archer collision and sword respawn
    for (let i = 0; i < this.swords.length; i++) {
      const sword = this.swords[i];
      if (!sword) continue;
      const swordX = sword.x;
      const swordY = sword.y;
      for (let j = this.archerGroup.length - 1; j >= 0; j--) {
        const archer = this.archerGroup[j];
        if (!archer || archer._destroyed) continue;
        const archerX = archer.x;
        const archerY = archer.y;
        const dx = swordX - archerX;
        const dy = swordY - archerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 50) {
          archer.hp -= 1;
          sword.destroy();
          this.swords[i] = undefined;
          this.swordRespawnTimers[i] = 0.25;
          if (archer.hp <= 0) {
            archer._destroyed = true;
            this.archerGroup.splice(j, 1);
            archer.destroy();
            if (Math.random() < 0.25) {
              this.createArcher();
              this.createArcher();
            } else {
              this.createArcher();
            }
            this.addXp(1);
          }
          break;
        }
      }
    }
    // Sword respawn timer logic
    for (let i = 0; i < this.swordRespawnTimers.length; i++) {
      if (!this.swords[i]) {
        this.swordRespawnTimers[i] -= delta / 1000;
        if (this.swordRespawnTimers[i] <= 0) {
          let skin = 'sword';
          if (this.swordCount === 4) skin = 'better-sword';
          if (this.swordCount === 8) skin = 'best-sword';
          const radius = this.swordOrbitRadius;
          const baseAngle = this.swordOrbitAngle;
          const angle = baseAngle + (2 * Math.PI * i / this.swordCount);
          const swordX = this.player.x + Math.cos(angle) * radius;
          const swordY = this.player.y + Math.sin(angle) * radius;
          const sword = this.add.image(swordX, swordY, skin);
          if (this.swordSize === 2) sword.setScale(0.5);
          else if (this.swordSize === 1) sword.setScale(0.35);
          else if (this.swordSize === 0) sword.setScale(0.2);
          sword.isOrbitingSword = true;
          this.swords[i] = sword;
          this.swordRespawnTimers[i] = 0;
        }
      }
    }

    this.updateXpBar();
  }
}

export default GameScene
