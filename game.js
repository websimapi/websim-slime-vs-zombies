import config from 'config';

// Canvas setup
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
canvas.width = config.canvasWidth;
canvas.height = config.canvasHeight;

// Load images
const slimeImage = new Image();
slimeImage.src = '/goopandshoop2.png';

const slimeSplitImage = new Image();
slimeSplitImage.src = '/goopandshoop1.png';

const catSlimeImage = new Image();
catSlimeImage.src = '/goopandshoop4.png';

const catSlimeSplitImage = new Image();
catSlimeSplitImage.src = '/goopandshoop3.png';

const mikuSlimeImage = new Image();
mikuSlimeImage.src = '/blobmiku1.png';

const mikuSlimeSplitImage = new Image();
mikuSlimeSplitImage.src = '/blobmiku3.png';

const slimeShotgunImage = new Image();
slimeShotgunImage.src = '/gooshotgun.png';

const catSlimeShotgunImage = new Image();
catSlimeShotgunImage.src = '/shoopshotgun.png';

const mikuSlimeShotgunImage = new Image();
mikuSlimeShotgunImage.src = '/blobmiku2.png';

const devSlimeImage = new Image();
devSlimeImage.src = '/shootnewslime1.png';

const devSlimeSplitImage = new Image();
devSlimeSplitImage.src = '/shootnewslime3.png';

const devSlimeShotgunImage = new Image();
devSlimeShotgunImage.src = '/shootnewslime2.png';

const zombieImage1 = new Image();
zombieImage1.src = '/zombiewalk1.png';

const zombieImage2 = new Image();
zombieImage2.src = '/zombiewalk2.png';

// Load additional images for new features
const healthKitImage = new Image();
healthKitImage.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect x="4" y="8" width="24" height="16" rx="2" ry="2" fill="white" stroke="red" stroke-width="2"/><rect x="14" y="10" width="4" height="12" fill="red"/><rect x="10" y="14" width="12" height="4" fill="red"/></svg>';

const woodImage = new Image();
woodImage.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect x="4" y="8" width="24" height="16" rx="0" ry="0" fill="saddlebrown" stroke="sienna" stroke-width="2"/><line x1="4" y1="12" x2="28" y2="12" stroke="sienna" stroke-width="1"/><line x1="4" y1="16" x2="28" y2="16" stroke="sienna" stroke-width="1"/><line x1="4" y1="20" x2="28" y2="20" stroke="sienna" stroke-width="1"/></svg>';

const houseImage = new Image();
houseImage.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><polygon points="100,20 40,80 40,180 160,180 160,80" fill="saddlebrown" stroke="black" stroke-width="4"/><polygon points="100,20 40,80 160,80" fill="sienna" stroke="black" stroke-width="4"/><rect x="80" y="120" width="40" height="60" fill="peru" stroke="black" stroke-width="2"/><rect x="60" y="100" width="20" height="20" fill="lightblue" stroke="black" stroke-width="2"/><rect x="120" y="100" width="20" height="20" fill="lightblue" stroke="black" stroke-width="2"/></svg>';

const bedImage = new Image();
bedImage.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="60" viewBox="0 0 100 60"><rect x="5" y="20" width="90" height="35" rx="2" ry="2" fill="royalblue" stroke="navy" stroke-width="2"/><rect x="5" y="5" width="90" height="20" rx="2" ry="2" fill="white" stroke="navy" stroke-width="2"/><line x1="25" y1="5" x2="25" y2="25" stroke="navy" stroke-width="1"/><line x1="50" y1="5" x2="50" y2="25" stroke="navy" stroke-width="1"/><line x1="75" y1="5" x2="75" y2="25" stroke="navy" stroke-width="1"/></svg>';

// Create rock textures
const rockTextures = [];
for (let i = 0; i < config.obstacleVariations; i++) {
    rockTextures[i] = createRockTexture(i);
}

// Function to create rock textures procedurally
function createRockTexture(index) {
    const rockCanvas = document.createElement('canvas');
    rockCanvas.width = 128;
    rockCanvas.height = 128;
    const rockCtx = rockCanvas.getContext('2d');
    
    // Base rock color - vary by index
    const hue = 30 + (index * 5) % 20; // Brown/gray hue variations
    const sat = 10 + (index * 7) % 20; // Low saturation for rocks
    const light = 40 + (index * 13) % 30; // Various lightness
    
    // Fill background with base color
    rockCtx.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
    
    // Create rock shape
    rockCtx.beginPath();
    const points = 6 + index % 4; // Different number of points for variety
    const radius = 60;
    const centerX = rockCanvas.width / 2;
    const centerY = rockCanvas.height / 2;
    
    // Generate random rock shape
    for (let i = 0; i < points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const jitter = 0.7 + Math.random() * 0.6; // Random radius variation
        const x = centerX + Math.cos(angle) * radius * jitter;
        const y = centerY + Math.sin(angle) * radius * jitter;
        
        if (i === 0) {
            rockCtx.moveTo(x, y);
        } else {
            rockCtx.lineTo(x, y);
        }
    }
    rockCtx.closePath();
    rockCtx.fill();
    
    // Add texture details and highlights
    for (let i = 0; i < 8; i++) {
        const x = 20 + Math.random() * (rockCanvas.width - 40);
        const y = 20 + Math.random() * (rockCanvas.height - 40);
        const size = 5 + Math.random() * 15;
        
        // Lighter spots
        rockCtx.fillStyle = `hsl(${hue}, ${sat}%, ${light + 10 + Math.random() * 20}%)`;
        rockCtx.beginPath();
        rockCtx.arc(x, y, size, 0, Math.PI * 2);
        rockCtx.fill();
        
        // Darker spots
        rockCtx.fillStyle = `hsl(${hue}, ${sat}%, ${light - 10 - Math.random() * 20}%)`;
        const x2 = 20 + Math.random() * (rockCanvas.width - 40);
        const y2 = 20 + Math.random() * (rockCanvas.height - 40);
        const size2 = 3 + Math.random() * 12;
        rockCtx.beginPath();
        rockCtx.arc(x2, y2, size2, 0, Math.PI * 2);
        rockCtx.fill();
    }
    
    // Add edge highlight
    rockCtx.strokeStyle = `hsl(${hue}, ${sat}%, ${light + 15}%)`;
    rockCtx.lineWidth = 3;
    rockCtx.stroke();
    
    return rockCanvas;
}

// Game state
const game = {
    player: null,
    zombies: [],
    bullets: [],
    obstacles: [],
    healthKits: [],
    woodPieces: [],
    score: 0,
    isGameOver: false,
    lastZombieSpawn: 0,
    animationFrame: 0,
    frameCount: 0,
    camera: {
        x: 0,
        y: 0,
        zoom: config.cameraZoomNormal
    },
    dayStart: 0,
    currentDay: 1,
    nextNightTransition: 0,
    nextDayTransition: 0,
    transitionAlpha: 0,
    woodCollected: 0,
    hasBuiltHouse: false,
    housePosition: null,
    isInHouse: false,
    canPlaceHouse: false
};

// Particle system for effects
class ParticleSystem {
    constructor() {
        this.particles = [];
    }
    
    createBreakEffect(x, y, color) {
        for (let i = 0; i < 12; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1 + Math.random() * 3;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - Math.random() * 2, // Add some upward force
                size: 5 + Math.random() * 8,
                color: color,
                life: 30 + Math.random() * 20
            });
        }
    }
    
    createStoneHitEffect(x, y, vx, vy) {
        // Calculate perpendicular vectors for particle spray
        const perpX = -vy;
        const perpY = vx;
        const bulletDirection = Math.atan2(vy, vx);
        
        // Create stone particles
        for (let i = 0; i < 15; i++) {
            // Spray in roughly opposite direction of bullet
            const spreadAngle = bulletDirection + Math.PI + (Math.random() - 0.5) * Math.PI;
            const speed = 2 + Math.random() * 4;
            
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(spreadAngle) * speed,
                vy: Math.sin(spreadAngle) * speed,
                size: 2 + Math.random() * 4,
                color: config.stoneParticleColor,
                life: 10 + Math.random() * 20,
                type: 'stone'
            });
        }
        
        // Create impact flash
        this.particles.push({
            x: x,
            y: y,
            vx: 0,
            vy: 0,
            size: 30,
            color: '#ffffff',
            life: 5,
            type: 'flash'
        });
    }
    
    createExplosionEffect(x, y) {
        // Create explosion particles
        for (let i = 0; i < 30; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 5;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 5 + Math.random() * 10,
                color: Math.random() > 0.6 ? '#ff9900' : '#ffff00',
                life: 15 + Math.random() * 25,
                type: 'explosion'
            });
        }
        
        // Create explosion flash
        this.particles.push({
            x: x,
            y: y,
            vx: 0,
            vy: 0,
            size: 60,
            color: '#ffffff',
            life: 8,
            type: 'flash'
        });
    }
    
    update() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            
            // Apply different physics based on particle type
            if (p.type === 'stone') {
                p.vy += 0.2; // Stronger gravity for stone particles
                p.vx *= 0.95; // Friction
            }
            
            p.life--;
            
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    draw(camX, camY, zoom) {
        for (const p of this.particles) {
            const screenX = (p.x - camX) * zoom + canvas.width / 2;
            const screenY = (p.y - camY) * zoom + canvas.height / 2;
            
            if (p.type === 'flash') {
                // Draw flash with radial gradient
                const gradient = ctx.createRadialGradient(
                    screenX, screenY, 0,
                    screenX, screenY, p.size * zoom
                );
                gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
                gradient.addColorStop(0.5, 'rgba(255, 255, 0, 0.4)');
                gradient.addColorStop(1, 'rgba(255, 255, 0, 0)');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(screenX, screenY, p.size * zoom, 0, Math.PI * 2);
                ctx.fill();
            } else {
                // Draw regular particles
                const size = p.size * zoom;
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life / 50; // Fade out
                ctx.fillRect(screenX - size/2, screenY - size/2, size, size);
            }
        }
        ctx.globalAlpha = 1;
    }
}

const particleSystem = new ParticleSystem();

// UI references
const scoreDisplay = document.getElementById('score');
const healthDisplay = document.getElementById('health');
const dayCounterDisplay = document.getElementById('day-counter');
const timeIndicator = document.getElementById('time-indicator');
const menuElement = document.getElementById('menu');
const characterSelectElement = document.getElementById('character-select');
const woodCounterDisplay = document.getElementById('wood-counter');
const buildHouseButton = document.getElementById('build-house-btn');

// Game entities
class Player {
    constructor() {
        this.x = config.mapWidth / 2;
        this.y = config.mapHeight / 2;
        this.size = config.playerSize;
        this.speed = config.playerSpeed;
        this.health = config.playerHealth;
        this.isHopping = false;
        this.hopHeight = 0;
        this.isSplit = false;
        this.splitUntil = 0;
        this.movingDirection = { x: 0, y: 0 };
        this.spriteSize = 64; // Size of sprite to draw
        this.character = config.selectedCharacter;
        this.weapon = config.currentWeapon;
        this.shotgunAmmo = config.shotgunMaxAmmo;
        this.recoil = 0;
        this.muzzleFlash = false;
        this.muzzleFlashDuration = 0;
        this.lastShotAngle = 0;
        this.invincibleUntil = 0;
        this.isInvincible = false;
        this.knockbackVelocity = { x: 0, y: 0 };
        this.lastInteractionTime = 0;
    }

    update() {
        // Apply knockback if it exists
        if (Math.abs(this.knockbackVelocity.x) > 0.1 || Math.abs(this.knockbackVelocity.y) > 0.1) {
            this.x += this.knockbackVelocity.x;
            this.y += this.knockbackVelocity.y;
            
            // Dampen knockback
            this.knockbackVelocity.x *= 0.8;
            this.knockbackVelocity.y *= 0.8;
        }
        
        // Apply movement
        const newX = this.x + this.movingDirection.x * this.speed;
        const newY = this.y + this.movingDirection.y * this.speed;
        
        // Check collision with obstacles
        let canMoveX = true;
        let canMoveY = true;
        
        for (const obstacle of game.obstacles) {
            if (obstacle.health <= 0) continue;
            
            // Check X collision with stone obstacle as a box
            if (circleRectCollision(newX, this.y, this.size/2,
                    obstacle.x, obstacle.y, obstacle.size/2, obstacle.size/2)) {
                canMoveX = false;
            }
            
            // Check Y collision with stone obstacle as a box
            if (circleRectCollision(this.x, newY, this.size/2,
                    obstacle.x, obstacle.y, obstacle.size/2, obstacle.size/2)) {
                canMoveY = false;
            }
        }
        
        // Apply movement with collision detection
        if (canMoveX) this.x = newX;
        if (canMoveY) this.y = newY;
        
        // Keep player within map bounds
        this.x = Math.max(this.size / 2, Math.min(config.mapWidth - this.size / 2, this.x));
        this.y = Math.max(this.size / 2, Math.min(config.mapHeight - this.size / 2, this.y));
        
        // Handle hopping animation
        if (this.isHopping) {
            this.hopHeight += config.playerHopSpeed;
            if (this.hopHeight >= config.playerHopHeight) {
                this.isHopping = false;
            }
        } else if (this.hopHeight > 0) {
            this.hopHeight -= config.playerHopSpeed;
            if (this.hopHeight <= 0) {
                this.hopHeight = 0;
                this.isHopping = true;
            }
        }
        
        // Check split state
        if (this.isSplit && Date.now() > this.splitUntil) {
            this.isSplit = false;
        }
        
        // Handle muzzle flash timer
        if (this.muzzleFlashDuration > 0) {
            this.muzzleFlashDuration--;
            if (this.muzzleFlashDuration <= 0) {
                this.muzzleFlash = false;
            }
        }
        
        // Handle recoil recovery
        if (this.recoil > 0) {
            this.recoil -= this.weapon === 'shotgun' ? 2 : 1;
        }
        
        // Update invincibility state
        if (this.isInvincible && Date.now() > this.invincibleUntil) {
            this.isInvincible = false;
        }
        
        // Check for collisions with health kits
        for (let i = game.healthKits.length - 1; i >= 0; i--) {
            const healthKit = game.healthKits[i];
            if (checkCollision(this.x, this.y, this.size/2, healthKit.x, healthKit.y, healthKit.size/2)) {
                // Collect health kit
                this.health = Math.min(config.playerHealth, this.health + config.healthKitHealAmount);
                game.healthKits.splice(i, 1);
                updateUI();
            }
        }
        
        // Check for collisions with wood pieces
        for (let i = game.woodPieces.length - 1; i >= 0; i--) {
            const wood = game.woodPieces[i];
            if (checkCollision(this.x, this.y, this.size/2, wood.x, wood.y, wood.size/2)) {
                // Collect wood
                game.woodCollected++;
                game.woodPieces.splice(i, 1);
                updateUI();
                
                // Check if player has collected enough wood to build a house
                if (game.woodCollected >= config.woodRequiredForHouse && !game.hasBuiltHouse) {
                    game.canPlaceHouse = true;
                    if (buildHouseButton) {
                        buildHouseButton.style.display = 'block';
                    }
                }
            }
        }
        
        // Check for house interaction (enter/exit)
        if (game.hasBuiltHouse && !game.isInHouse) {
            const house = game.housePosition;
            const interactDistance = config.houseSize / 2 + this.size/2;
            
            if (Math.abs(this.x - house.x) < interactDistance && 
                Math.abs(this.y - house.y) < interactDistance) {
                
                // Show 'Press E to enter' message
                ctx.fillStyle = '#ffffff';
                ctx.font = '16px "Press Start 2P", monospace';
                ctx.textAlign = 'center';
                ctx.fillText('Press E to enter', this.x, this.y - 60);
                
                // Check for 'E' key press to enter house
                if (keys.e && (!this.lastInteractionTime || Date.now() - this.lastInteractionTime > 500)) {
                    enterHouse();
                    this.lastInteractionTime = Date.now();
                }
            }
        }
    }

    draw(camX, camY, zoom) {
        // Calculate screen position
        const screenX = (this.x - camX) * zoom + canvas.width / 2;
        const screenY = (this.y - camY) * zoom + canvas.height / 2;
        const drawSize = this.spriteSize * zoom;
        
        // Draw shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(screenX, screenY + this.size/2 * zoom, this.size/2 * zoom, this.size/6 * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        
        let currentImage;
        
        if (this.weapon === 'gun') {
            if (this.character === 'slime') {
                currentImage = this.isSplit ? slimeSplitImage : slimeImage;
            } else if (this.character === 'catSlime') {
                currentImage = this.isSplit ? catSlimeSplitImage : catSlimeImage;
            } else if (this.character === 'mikuSlime') { 
                currentImage = this.isSplit ? mikuSlimeSplitImage : mikuSlimeImage;
            } else { // devSlime
                currentImage = this.isSplit ? devSlimeSplitImage : devSlimeImage;
            }
        } else { // shotgun
            if (this.character === 'slime') {
                currentImage = slimeShotgunImage;
            } else if (this.character === 'catSlime') {
                currentImage = catSlimeShotgunImage;
            } else if (this.character === 'mikuSlime') {
                currentImage = mikuSlimeShotgunImage;
            } else { // devSlime
                currentImage = devSlimeShotgunImage;
            }
        }
        
        // Flash effect when invincible
        if (this.isInvincible && Date.now() % 200 < 100) {
            ctx.globalAlpha = 0.5;
        }
        
        ctx.drawImage(
            currentImage, 
            screenX - drawSize/2, 
            screenY - (this.hopHeight * zoom) - drawSize/2,
            drawSize,
            drawSize
        );
        
        ctx.globalAlpha = 1.0; // Reset alpha
        
        // Draw muzzle flash if active
        if (this.muzzleFlash) {
            const flashSize = this.weapon === 'shotgun' ? 50 * zoom : 30 * zoom;
            const flashOffsetMultiplier = this.weapon === 'shotgun' ? 1.5 : 1;
            const flashX = screenX + (this.recoil * -Math.cos(this.lastShotAngle) * zoom * flashOffsetMultiplier);
            const flashY = screenY - (this.hopHeight * zoom) + (this.recoil * -Math.sin(this.lastShotAngle) * zoom * flashOffsetMultiplier);
            
            ctx.fillStyle = '#ffff00';
            ctx.beginPath();
            ctx.arc(flashX, flashY, flashSize / 2, 0, Math.PI * 2);
            ctx.fill();
            
            // Inner flash
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(flashX, flashY, flashSize / 4, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Display shotgun ammo if using shotgun
        if (this.weapon === 'shotgun') {
            ctx.fillStyle = '#ffffff';
            ctx.font = '16px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText(`Ammo: ${this.shotgunAmmo}`, screenX, screenY - 40 * zoom);
        }
        
        // Draw debug collision circle if debug mode is enabled
        if (config.debugMode) {
            ctx.strokeStyle = config.debugCollisionColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(screenX, screenY, this.size/2 * zoom, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    shoot(targetScreenX, targetScreenY) {
        // Convert screen coordinates to world coordinates
        const targetWorldX = (targetScreenX - canvas.width / 2) / game.camera.zoom + game.camera.x;
        const targetWorldY = (targetScreenY - canvas.height / 2) / game.camera.zoom + game.camera.y;
        
        // Calculate direction
        const angle = Math.atan2(targetWorldY - this.y, targetWorldX - this.x);
        this.lastShotAngle = angle;
        
        if (this.weapon === 'gun') {
            // Create new bullet for normal gun
            game.bullets.push(new Bullet(
                this.x, 
                this.y - this.hopHeight, 
                Math.cos(angle) * config.bulletSpeed, 
                Math.sin(angle) * config.bulletSpeed,
                config.bulletDamage,
                'normal'
            ));
            
            // Set recoil and muzzle flash
            this.recoil = 10;
            this.muzzleFlash = true;
            this.muzzleFlashDuration = 5;
        } else if (this.weapon === 'shotgun' && this.shotgunAmmo > 0) {
            // Fire shotgun - multiple bullets in a spread
            for (let i = 0; i < config.shotgunBulletCount; i++) {
                const spreadAngle = angle + (Math.random() - 0.5) * config.shotgunSpread;
                game.bullets.push(new Bullet(
                    this.x, 
                    this.y - this.hopHeight, 
                    Math.cos(spreadAngle) * config.bulletSpeed * 1.2, 
                    Math.sin(spreadAngle) * config.bulletSpeed * 1.2,
                    config.shotgunDamage / config.shotgunBulletCount,
                    'shotgun'
                ));
            }
            
            // Create explosion effect
            particleSystem.createExplosionEffect(
                this.x + Math.cos(angle) * 30, 
                this.y + Math.sin(angle) * 30 - this.hopHeight
            );
            
            // Set recoil and muzzle flash
            this.recoil = config.shotgunRecoil;
            this.muzzleFlash = true;
            this.muzzleFlashDuration = 8;
            
            // Reduce ammo
            this.shotgunAmmo--;
        }
        
        // Set split state
        this.isSplit = true;
        this.splitUntil = Date.now() + config.playerSplitTime;
    }

    switchWeapon() {
        this.weapon = this.weapon === 'gun' ? 'shotgun' : 'gun';
        config.currentWeapon = this.weapon;
    }

    takeDamage(amount, attackerX, attackerY) {
        // Check if player is currently invincible
        if (this.isInvincible) return;
        
        // Apply damage
        this.health -= amount;
        if (this.health <= 0) {
            this.health = 0;
            game.isGameOver = true;
        }
        
        // Calculate knockback direction
        const dx = this.x - attackerX;
        const dy = this.y - attackerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 0) {
            // Set knockback velocity
            this.knockbackVelocity.x = (dx / dist) * config.playerKnockbackForce;
            this.knockbackVelocity.y = (dy / dist) * config.playerKnockbackForce;
        }
        
        // Set invincibility
        this.isInvincible = true;
        this.invincibleUntil = Date.now() + config.playerInvincibilityTime;
        
        updateUI();
    }
}

class Zombie {
    constructor() {
        this.size = config.zombieSize;
        // Randomize zombie attributes
        this.speedFactor = 0.7 + Math.random() * 0.6; // 0.7 to 1.3
        this.speed = config.zombieSpeedMin + (config.zombieSpeedMax - config.zombieSpeedMin) * this.speedFactor;
        this.health = config.zombieHealth + Math.floor(Math.random() * 3) * 25; // Random extra health 0, 25, or 50
        this.breakEfficiency = 0.7 + Math.random() * 0.6; // 0.7 to 1.3 - affects break cooldown
        this.lastBreakAttempt = 0;
        this.isBreaking = false;
        this.breakingTarget = null;
        this.breakingProgress = 0;
        this.animationSpeed = Math.floor(5 + (10 * this.speedFactor)); // Animation speed based on movement speed
        this.animCounter = 0;
        
        // Apply night time bonuses if applicable
        if (config.isNightTime) {
            this.speed += config.zombieNightSpeedBonus;
            this.breakEfficiency *= config.zombieNightBreakBonus;
        }
        
        // Spawn from map edges
        const edge = Math.floor(Math.random() * 4);
        if (edge === 0) { // Top
            this.x = Math.random() * config.mapWidth;
            this.y = -this.size;
        } else if (edge === 1) { // Right
            this.x = config.mapWidth + this.size;
            this.y = Math.random() * config.mapHeight;
        } else if (edge === 2) { // Bottom
            this.x = Math.random() * config.mapWidth;
            this.y = config.mapHeight + this.size;
        } else { // Left
            this.x = -this.size;
            this.y = Math.random() * config.mapHeight;
        }
        this.spriteSize = 64; // Size of sprite to draw
    }

    update() {
        if (this.isBreaking) {
            // Check if target obstacle still exists
            let targetStillExists = false;
            for (const obstacle of game.obstacles) {
                if (obstacle === this.breakingTarget && obstacle.health > 0) {
                    targetStillExists = true;
                    break;
                }
            }
            
            if (!targetStillExists) {
                this.isBreaking = false;
                this.breakingTarget = null;
                this.breakingProgress = 0;
            } else {
                // Continue breaking animation
                if (Date.now() - this.lastBreakAttempt >= config.zombieBreakCooldown * this.breakEfficiency) {
                    this.breakingTarget.takeDamage(config.zombieBreakDamage);
                    this.breakingProgress++;
                    this.lastBreakAttempt = Date.now();
                    
                    // Check if obstacle is destroyed
                    if (this.breakingTarget.health <= 0) {
                        particleSystem.createBreakEffect(
                            this.breakingTarget.x, 
                            this.breakingTarget.y, 
                            config.obstacleColor
                        );
                        this.isBreaking = false;
                        this.breakingTarget = null;
                        this.breakingProgress = 0;
                    }
                }
                return;
            }
        }
        
        // Update animation counter based on speed
        this.animCounter++;
        if (this.animCounter >= this.animationSpeed) {
            this.animCounter = 0;
            // Toggle animation frame based on speed
            game.animationFrame = game.animationFrame === 0 ? 1 : 0;
        }
        
        // Find path to player
        const dx = game.player.x - this.x;
        const dy = game.player.y - this.y;
        const distanceToPlayer = Math.sqrt(dx * dx + dy * dy);
        
        // Check for obstacles in the path
        let obstacleInPath = null;
        for (const obstacle of game.obstacles) {
            if (obstacle.health <= 0) continue;
            
            // Check if obstacle is between zombie and player
            if (isObstacleInPath(this.x, this.y, game.player.x, game.player.y, obstacle)) {
                const distToObstacle = Math.sqrt(
                    Math.pow(obstacle.x - this.x, 2) + 
                    Math.pow(obstacle.y - this.y, 2)
                );
                
                // If we're close enough to the obstacle, start breaking it
                if (distToObstacle < this.size + obstacle.size/2 + 5) {
                    this.isBreaking = true;
                    this.breakingTarget = obstacle;
                    this.lastBreakAttempt = Date.now() - config.zombieBreakCooldown; // Allow immediate first hit
                    return;
                }
                
                // Otherwise, set it as our navigation target
                obstacleInPath = obstacle;
                break;
            }
        }
        
        // Calculate movement direction
        let moveX, moveY;
        
        if (obstacleInPath) {
            // Navigate around obstacle
            const obstacleAngle = Math.atan2(obstacleInPath.y - this.y, obstacleInPath.x - this.x);
            const playerAngle = Math.atan2(dy, dx);
            const angleDiff = normalizeAngle(playerAngle - obstacleAngle);
            
            // Decide which way to go around the obstacle
            const navigateAngle = obstacleAngle + (angleDiff > 0 ? -Math.PI/2 : Math.PI/2);
            
            moveX = Math.cos(navigateAngle);
            moveY = Math.sin(navigateAngle);
        } else {
            // Direct path to player
            if (distanceToPlayer > 0) {
                moveX = dx / distanceToPlayer;
                moveY = dy / distanceToPlayer;
            } else {
                moveX = 0;
                moveY = 0;
            }
        }
        
        // Apply movement
        const newX = this.x + moveX * this.speed;
        const newY = this.y + moveY * this.speed;
        
        // Check collision with obstacles
        let canMoveX = true;
        let canMoveY = true;
        
        for (const obstacle of game.obstacles) {
            if (obstacle.health <= 0) continue;
            
            if (circleRectCollision(newX, this.y, this.size/2,
                    obstacle.x, obstacle.y, obstacle.size/2, obstacle.size/2)) {
                canMoveX = false;
            }
            
            if (circleRectCollision(this.x, newY, this.size/2,
                    obstacle.x, obstacle.y, obstacle.size/2, obstacle.size/2)) {
                canMoveY = false;
            }
        }
        
        // Apply movement with collision detection
        if (canMoveX) this.x = newX;
        if (canMoveY) this.y = newY;
        
        // Check collision with player
        if (checkCollision(this.x, this.y, this.size/2, game.player.x, game.player.y, game.player.size/2)) {
            game.player.takeDamage(config.zombieDamage, this.x, this.y);
            this.health = 0; // Remove zombie after hit
        }
    }

    draw(camX, camY, zoom) {
        // Calculate screen position
        const screenX = (this.x - camX) * zoom + canvas.width / 2;
        const screenY = (this.y - camY) * zoom + canvas.height / 2;
        const drawSize = this.spriteSize * zoom;
        
        // Use animation frame based on zombie speed
        const zombieImage = this.isBreaking ? zombieImage1 : 
            (this.speedFactor > 1.1 ? (Date.now() % 400 < 200 ? zombieImage1 : zombieImage2) : 
            (game.animationFrame === 0 ? zombieImage1 : zombieImage2));
        
        ctx.drawImage(
            zombieImage,
            screenX - drawSize/2,
            screenY - drawSize/2,
            drawSize,
            drawSize
        );
        
        // Draw debug collision circle if debug mode is enabled
        if (config.debugMode) {
            ctx.strokeStyle = config.debugCollisionColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(screenX, screenY, this.size/2 * zoom, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        // Draw breaking animation if applicable
        if (this.isBreaking) {
            // Draw "hit" effect lines
            ctx.strokeStyle = '#ff0000';
            ctx.lineWidth = 2 * zoom;
            ctx.beginPath();
            
            const effectSize = 15 * zoom;
            const angleOffset = Date.now() % 1000 / 1000 * Math.PI * 2;
            
            for (let i = 0; i < 3; i++) {
                const angle = angleOffset + i * (Math.PI * 2 / 3);
                ctx.moveTo(screenX, screenY);
                ctx.lineTo(
                    screenX + Math.cos(angle) * effectSize,
                    screenY + Math.sin(angle) * effectSize
                );
            }
            
            ctx.stroke();
        }
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            game.score += config.pointsPerKill;
            
            // Chance to drop a health kit
            let dropChance = config.healthKitDropRate;
            
            // Increase drop chance based on player's health
            if (game.player.health <= config.criticalHealthThreshold) {
                dropChance = config.criticalHealthDropRate;
            } else if (game.player.health <= config.lowHealthThreshold) {
                dropChance += config.lowHealthDropBonus;
            }
            
            if (Math.random() < dropChance) {
                game.healthKits.push(new HealthKit(this.x, this.y));
            }
            
            // Drop wood on specific days
            const dayIndex = game.currentDay - 1;
            if (game.currentDay >= 3 && game.currentDay <= 8 && Math.random() < 0.1) {
                game.woodPieces.push(new WoodPiece(this.x, this.y));
            }
            
            updateUI();
            return true; // Zombie died
        }
        return false;
    }
}

// New class for health kits
class HealthKit {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 30;
        this.bobTimer = 0;
    }
    
    update() {
        this.bobTimer += 0.05;
    }
    
    draw(camX, camY, zoom) {
        const screenX = (this.x - camX) * zoom + canvas.width / 2;
        const screenY = (this.y - camY) * zoom + canvas.height / 2;
        const drawSize = this.size * zoom;
        
        // Add a slight bobbing effect
        const bobOffset = Math.sin(this.bobTimer) * 5;
        
        // Draw shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(screenX, screenY + 10 * zoom, this.size/2 * zoom, this.size/6 * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw health kit
        ctx.drawImage(
            healthKitImage,
            screenX - drawSize/2,
            screenY - drawSize/2 + bobOffset,
            drawSize,
            drawSize
        );
        
        // Add glow effect
        const pulseSize = (1 + Math.sin(this.bobTimer * 2) * 0.2) * drawSize * 1.2;
        ctx.fillStyle = 'rgba(255, 0, 0, 0.2)';
        ctx.beginPath();
        ctx.arc(screenX, screenY + bobOffset, pulseSize / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

// New class for wood pieces
class WoodPiece {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 30;
        this.rotationTimer = 0;
        this.rotationSpeed = 0.02 + Math.random() * 0.02;
        this.rotation = Math.random() * Math.PI * 2;
    }
    
    update() {
        this.rotationTimer += this.rotationSpeed;
        this.rotation = Math.sin(this.rotationTimer) * 0.2;
    }
    
    draw(camX, camY, zoom) {
        const screenX = (this.x - camX) * zoom + canvas.width / 2;
        const screenY = (this.y - camY) * zoom + canvas.height / 2;
        const drawSize = this.size * zoom;
        
        // Draw shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(screenX, screenY + 10 * zoom, this.size/2 * zoom, this.size/6 * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw wood piece with rotation
        ctx.save();
        ctx.translate(screenX, screenY);
        ctx.rotate(this.rotation);
        ctx.drawImage(
            woodImage,
            -drawSize/2,
            -drawSize/2,
            drawSize,
            drawSize
        );
        ctx.restore();
    }
}

// New class for house
class House {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = config.houseSize;
    }
    
    draw(camX, camY, zoom) {
        const screenX = (this.x - camX) * zoom + canvas.width / 2;
        const screenY = (this.y - camY) * zoom + canvas.height / 2;
        const drawSize = this.size * zoom;
        
        // Draw shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(screenX, screenY + this.size/2 * zoom, this.size/2 * zoom, this.size/6 * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw house
        ctx.drawImage(
            houseImage,
            screenX - drawSize/2,
            screenY - drawSize/2,
            drawSize,
            drawSize
        );
    }
}

class SafeHouse {
    constructor() {
        // Properties for the interior of the house
        this.width = config.safeHouseWidth;
        this.height = config.safeHouseHeight;
        this.exitPos = config.exitPosition;
        this.bedPos = config.bedPosition;
    }
    
    draw() {
        // Draw the interior background
        ctx.fillStyle = '#a77c56'; // Wooden floor
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw wooden planks for the floor
        ctx.strokeStyle = '#8b5a2b';
        ctx.lineWidth = 2;
        for (let i = 0; i < 20; i++) {
            const y = i * 30;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
        
        // Draw walls
        ctx.fillStyle = '#d2b48c'; // Tan color for walls
        
        // Top wall
        ctx.fillRect(0, 0, canvas.width, 40);
        
        // Left wall
        ctx.fillRect(0, 0, 40, canvas.height);
        
        // Right wall
        ctx.fillRect(canvas.width - 40, 0, 40, canvas.height);
        
        // Bottom wall with doorway
        ctx.fillRect(0, canvas.height - 40, this.exitPos.x - 50, 40);
        ctx.fillRect(this.exitPos.x + 50, canvas.height - 40, canvas.width - this.exitPos.x - 50, 40);
        
        // Draw doorway
        ctx.fillStyle = '#000000';
        ctx.fillRect(this.exitPos.x - 50, canvas.height - 40, 100, 40);
        
        // Draw doorway text
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Press E to exit', this.exitPos.x, canvas.height - 15);
        
        // Draw bed
        ctx.drawImage(
            bedImage,
            this.bedPos.x - 50,
            this.bedPos.y - 30,
            100,
            60
        );
        
        // Draw bed text if it's night time
        if (config.isNightTime) {
            ctx.fillStyle = '#ffffff';
            ctx.font = '16px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('Press E to sleep', this.bedPos.x, this.bedPos.y - 40);
        }
        
        // Draw some furniture
        ctx.fillStyle = '#8b4513'; // Brown for wooden furniture
        
        // Table
        ctx.fillRect(600, 150, 100, 60);
        
        // Chairs
        ctx.fillRect(580, 170, 30, 30);
        ctx.fillRect(690, 170, 30, 30);
        
        // Bookshelf
        ctx.fillRect(700, 50, 60, 100);
        
        // Window
        ctx.fillStyle = '#87ceeb'; // Sky blue
        ctx.fillRect(400, 50, 80, 60);
        
        // Window frame
        ctx.strokeStyle = '#8b4513';
        ctx.lineWidth = 4;
        ctx.strokeRect(400, 50, 80, 60);
        ctx.beginPath();
        ctx.moveTo(440, 50);
        ctx.lineTo(440, 110);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(400, 80);
        ctx.lineTo(480, 80);
        ctx.stroke();
    }
    
    checkInteractions(player) {
        // Check if player is near the exit
        const exitDistance = Math.sqrt(
            Math.pow(player.x - this.exitPos.x, 2) +
            Math.pow(player.y - this.exitPos.y, 2)
        );
        
        if (exitDistance < 60) {
            // Show exit prompt and handle interaction
            if (keys.e && (!player.lastInteractionTime || Date.now() - player.lastInteractionTime > 500)) {
                exitHouse();
                player.lastInteractionTime = Date.now();
            }
        }
        
        // Check if player is near the bed
        const bedDistance = Math.sqrt(
            Math.pow(player.x - this.bedPos.x, 2) +
            Math.pow(player.y - this.bedPos.y, 2)
        );
        
        if (bedDistance < 60 && config.isNightTime) {
            // Show sleep prompt and handle interaction
            if (keys.e && (!player.lastInteractionTime || Date.now() - player.lastInteractionTime > 500)) {
                skipNight();
                player.lastInteractionTime = Date.now();
            }
        }
    }
}

// Create a safe house instance
const safeHouse = new SafeHouse();

// Day/Night system
class DayNightSystem {
    constructor() {
        this.bloomShader = null;
        this.initBloomShader();
        this._skipFrames = 0;
    }
    
    initBloomShader() {
        // Create off-screen canvas for bloom effect
        this.bloomCanvas = document.createElement('canvas');
        this.bloomCanvas.width = canvas.width;
        this.bloomCanvas.height = canvas.height;
        this.bloomCtx = this.bloomCanvas.getContext('2d');
    }
    
    updateDayNightCycle() {
        const now = Date.now();
        
        // Initialize cycle if it's the first update
        if (game.dayStart === 0) {
            game.dayStart = now;
            game.nextNightTransition = now + config.dayDuration;
        }
        
        // Check for day/night transitions
        if (!config.isNightTime && now >= game.nextNightTransition) {
            // Transition to night
            config.isNightTime = true;
            game.nextDayTransition = now + config.nightDuration;
            timeIndicator.textContent = "Night Time";
            timeIndicator.style.backgroundColor = "rgba(0, 0, 100, 0.7)";
            
            // Enhance zombies at night
            for (const zombie of game.zombies) {
                zombie.speed += config.zombieNightSpeedBonus;
                zombie.breakEfficiency *= config.zombieNightBreakBonus;
            }
            
        } else if (config.isNightTime && now >= game.nextDayTransition) {
            // Transition to day
            config.isNightTime = false;
            game.nextNightTransition = now + config.dayDuration;
            game.currentDay++;
            updateUI();
            timeIndicator.textContent = "Day Time";
            timeIndicator.style.backgroundColor = "rgba(0, 100, 0, 0.7)";
            
            // Reset zombie stats
            for (const zombie of game.zombies) {
                zombie.speed -= config.zombieNightSpeedBonus;
                zombie.breakEfficiency /= config.zombieNightBreakBonus;
            }
        }
    }
    
    applyBloomEffect(ctx, sourceCanvas, intensity) {
        // Clear bloom context
        this.bloomCtx.clearRect(0, 0, this.bloomCanvas.width, this.bloomCanvas.height);
        
        // Draw the source with a blur for bloom
        this.bloomCtx.filter = `blur(8px)`;
        this.bloomCtx.globalAlpha = intensity;
        this.bloomCtx.drawImage(sourceCanvas, 0, 0);
        this.bloomCtx.filter = 'none';
        
        // Draw original content
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(sourceCanvas, 0, 0);
        
        // Overlay bloom effect
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(this.bloomCanvas, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
    }
    
    renderNightEffect(ctx) {
        if (!config.isNightTime) return;
        
        // Create a temporary canvas for light effect
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d');
        
        // Fill with extremely dark overlay (almost pitch black)
        tempCtx.fillStyle = `rgba(0, 5, 20, ${config.nightDarknessLevel})`;
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        
        // Draw player light
        if (game.player) {
            const screenX = (game.player.x - game.camera.x) * game.camera.zoom + canvas.width / 2;
            const screenY = (game.player.y - game.camera.y) * game.camera.zoom + canvas.height / 2;
            const radius = config.playerLightRadius * game.camera.zoom;
            
            // Create radial gradient for player light
            const gradient = tempCtx.createRadialGradient(
                screenX, screenY, 0,
                screenX, screenY, radius
            );
            gradient.addColorStop(0, 'rgba(0, 5, 20, 0)');
            gradient.addColorStop(0.5, `rgba(0, 5, 20, ${config.nightDarknessLevel * 0.3})`);
            gradient.addColorStop(1, `rgba(0, 5, 20, ${config.nightDarknessLevel})`);
            
            tempCtx.globalCompositeOperation = 'destination-out';
            tempCtx.fillStyle = gradient;
            tempCtx.beginPath();
            tempCtx.arc(screenX, screenY, radius, 0, Math.PI * 2);
            tempCtx.fill();
            tempCtx.globalCompositeOperation = 'source-over';
            
            // Draw additional small lights for zombies (random flashing)
            for (const zombie of game.zombies) {
                // Occasionally flash zombies at night
                if (Math.random() < 0.004 || Date.now() % config.zombieFlashRate < 100) {
                    const zombieScreenX = (zombie.x - game.camera.x) * game.camera.zoom + canvas.width / 2;
                    const zombieScreenY = (zombie.y - game.camera.y) * game.camera.zoom + canvas.height / 2;
                    
                    // Create zombie eye glow
                    const zombieGlow = tempCtx.createRadialGradient(
                        zombieScreenX, zombieScreenY, 0,
                        zombieScreenX, zombieScreenY, 30 * game.camera.zoom
                    );
                    zombieGlow.addColorStop(0, 'rgba(255, 0, 0, 0.8)');
                    zombieGlow.addColorStop(0.5, 'rgba(255, 0, 0, 0.3)');
                    zombieGlow.addColorStop(1, 'rgba(0, 10, 30, 0.95)');
                    
                    tempCtx.globalCompositeOperation = 'lighter';
                    tempCtx.fillStyle = zombieGlow;
                    tempCtx.beginPath();
                    tempCtx.arc(zombieScreenX, zombieScreenY, 30 * game.camera.zoom, 0, Math.PI * 2);
                    tempCtx.fill();
                    tempCtx.globalCompositeOperation = 'source-over';
                }
            }
        }
        
        // Apply darkness layer
        ctx.drawImage(tempCanvas, 0, 0);
        
        // Add bloom effect during night with performance optimization
        if (!this._skipFrames) {
            this.applyBloomEffect(ctx, canvas, config.bloomIntensity);
            this._skipFrames = 1; // Skip next frame for performance
        } else {
            this._skipFrames--;
        }
    }
}

const dayNightSystem = new DayNightSystem();

// Helper functions
function checkCollision(x1, y1, r1, x2, y2, r2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < r1 + r2;
}

function circleRectCollision(cx, cy, r, rx, ry, halfWidth, halfHeight) {
    const closestX = Math.max(rx - halfWidth, Math.min(cx, rx + halfWidth));
    const closestY = Math.max(ry - halfHeight, Math.min(cy, ry + halfHeight));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return (dx * dx + dy * dy) <= (r * r);
}

function isObstacleInPath(x1, y1, x2, y2, obstacle) {
    // Vector from start to end point
    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.sqrt(dx * dx + dy * dy);
    
    // Normalized direction vector
    const nx = dx / length;
    const ny = dy / length;
    
    // Vector from start point to obstacle center
    const ox = obstacle.x - x1;
    const oy = obstacle.y - y1;
    
    // Project obstacle vector onto the path vector
    const projection = ox * nx + oy * ny;
    
    // Closest point on line
    const closestX = x1 + nx * Math.max(0, Math.min(length, projection));
    const closestY = y1 + ny * Math.max(0, Math.min(length, projection));
    
    // Distance from closest point to obstacle center
    const cdx = obstacle.x - closestX;
    const cdy = obstacle.y - closestY;
    const closestDistance = Math.sqrt(cdx * cdx + cdy * cdy);
    
    // Check if obstacle is in path and the projection is within the line segment
    return closestDistance < obstacle.size/2 + 10 && projection > 0 && projection < length;
}

function normalizeAngle(angle) {
    while (angle > Math.PI) angle -= Math.PI * 2;
    while (angle < -Math.PI) angle += Math.PI * 2;
    return angle;
}

function generateObstacles() {
    const obstacles = [];
    const margin = 150; // Margin from map edges
    const playerSafeRadius = 200; // Safe area around player spawn
    
    for (let i = 0; i < config.obstacleCount; i++) {
        // Generate random position
        let x, y, size;
        let validPosition = false;
        
        // Try to find a valid position that doesn't overlap with existing obstacles
        let attempts = 0;
        while (!validPosition && attempts < 100) {
            x = margin + Math.random() * (config.mapWidth - margin * 2);
            y = margin + Math.random() * (config.mapHeight - margin * 2);
            size = config.minObstacleSize + Math.random() * (config.maxObstacleSize - config.minObstacleSize);
            
            // Check distance from player spawn
            const distFromCenter = Math.sqrt(
                Math.pow(x - config.mapWidth/2, 2) + 
                Math.pow(y - config.mapHeight/2, 2)
            );
            
            if (distFromCenter < playerSafeRadius) {
                attempts++;
                continue;
            }
            
            // Check overlap with existing obstacles
            validPosition = true;
            for (const obstacle of obstacles) {
                const minDistance = obstacle.size/2 + size/2 + 50; // Add some spacing
                const distance = Math.sqrt(
                    Math.pow(x - obstacle.x, 2) + 
                    Math.pow(y - obstacle.y, 2)
                );
                
                if (distance < minDistance) {
                    validPosition = false;
                    break;
                }
            }
            
            attempts++;
        }
        
        if (validPosition) {
            obstacles.push(new Obstacle(x, y, size));
        }
    }
    
    return obstacles;
}

// Input handling 
const keys = {
    w: false,
    a: false,
    s: false,
    d: false,
    q: false,
    e: false
};

document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() in keys) {
        keys[e.key.toLowerCase()] = true;
    }
    
    // Toggle debug mode with 'b' key
    if (e.key.toLowerCase() === 'b') {
        config.debugMode = !config.debugMode;
        console.log("Debug mode:", config.debugMode ? "ON" : "OFF");
    }
    
    // Switch weapon with 'q' key
    if (e.key.toLowerCase() === 'q' && game.player && config.gameState === "game" && !game.isGameOver) {
        game.player.switchWeapon();
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key.toLowerCase() in keys) {
        keys[e.key.toLowerCase()] = false;
    }
});

// UI functions
function updateUI() {
    if (scoreDisplay && healthDisplay && dayCounterDisplay && game.player) {
        scoreDisplay.textContent = `Score: ${game.score}`;
        healthDisplay.textContent = `Health: ${game.player.health}`;
        dayCounterDisplay.textContent = `Day: ${game.currentDay}`;
        
        // Update wood counter if it exists
        if (woodCounterDisplay) {
            woodCounterDisplay.textContent = `Wood: ${game.woodCollected}/${config.woodRequiredForHouse}`;
            woodCounterDisplay.style.display = game.woodCollected > 0 ? 'block' : 'none';
        }
    }
}

// Menu functions
function showMainMenu() {
    config.gameState = "menu";
    game.isGameOver = false;
    
    if (menuElement) menuElement.style.display = 'flex';
    if (characterSelectElement) characterSelectElement.style.display = 'none';
}

function showCharacterSelect() {
    config.gameState = "characterSelect";
    
    if (menuElement) menuElement.style.display = 'none';
    if (characterSelectElement) characterSelectElement.style.display = 'flex';
    
    // Highlight the currently selected character
    const slimeOption = document.getElementById('slime-option');
    const catSlimeOption = document.getElementById('catslime-option');
    const mikuSlimeOption = document.getElementById('mikuslime-option');
    const devSlimeOption = document.getElementById('devslime-option');
    
    if (slimeOption && catSlimeOption && mikuSlimeOption && devSlimeOption) {
        slimeOption.classList.toggle('selected', config.selectedCharacter === 'slime');
        catSlimeOption.classList.toggle('selected', config.selectedCharacter === 'catSlime');
        mikuSlimeOption.classList.toggle('selected', config.selectedCharacter === 'mikuSlime');
        devSlimeOption.classList.toggle('selected', config.selectedCharacter === 'devSlime');
    }
}

function selectCharacter(characterType) {
    config.selectedCharacter = characterType;
    
    // Update selection UI
    const slimeOption = document.getElementById('slime-option');
    const catSlimeOption = document.getElementById('catslime-option');
    const mikuSlimeOption = document.getElementById('mikuslime-option');
    const devSlimeOption = document.getElementById('devslime-option');
    
    if (slimeOption && catSlimeOption && mikuSlimeOption && devSlimeOption) {
        slimeOption.classList.toggle('selected', characterType === 'slime');
        catSlimeOption.classList.toggle('selected', characterType === 'catSlime');
        mikuSlimeOption.classList.toggle('selected', characterType === 'mikuSlime');
        devSlimeOption.classList.toggle('selected', characterType === 'devSlime');
    }
}

function startGame() {
    config.gameState = "game";
    game.isGameOver = false;
    
    // Hide menu screens
    if (menuElement) menuElement.style.display = 'none';
    if (characterSelectElement) characterSelectElement.style.display = 'none';
    
    // Initialize game
    retryGame();
}

// Game functions
function spawnZombie() {
    const now = Date.now();
    
    // Get maximum zombies based on current day
    const dayIndex = Math.min(game.currentDay - 1, config.maxZombiesPerDay.length - 1);
    const maxZombies = config.maxZombiesPerDay[dayIndex];
    
    if (now - game.lastZombieSpawn > config.zombieSpawnRate && game.zombies.length < maxZombies) {
        game.zombies.push(new Zombie());
        game.lastZombieSpawn = now;
    }
}

// Bullet class
class Bullet {
    constructor(x, y, vx, vy, damage, type = 'normal') {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.size = type === 'shotgun' ? config.bulletSize * 1.5 : config.bulletSize;
        this.damage = damage;
        this.type = type;
        this.trail = [];
        for (let i = 0; i < 5; i++) {
            this.trail.push({x: x, y: y});
        }
    }

    update() {
        // Update trail
        this.trail.pop();
        this.trail.unshift({x: this.x, y: this.y});
        
        this.x += this.vx;
        this.y += this.vy;
        
        // Remove bullet if out of map bounds
        if (this.x < 0 || this.x > config.mapWidth || this.y < 0 || this.y > config.mapHeight) {
            return true;
        }
        
        // Check collision with stone obstacles using box collision
        for (const obstacle of game.obstacles) {
            if (obstacle.health <= 0) continue;
            
            if (circleRectCollision(this.x, this.y, this.size,
                    obstacle.x, obstacle.y, obstacle.size/2, obstacle.size/2)) {
                // Create stone hit particles
                particleSystem.createStoneHitEffect(this.x, this.y, this.vx, this.vy);
                
                // Apply knockback to stone if it's a shotgun bullet
                if (this.type === 'shotgun') {
                    const knockbackX = this.vx * config.shotgunKnockback / 100;
                    const knockbackY = this.vy * config.shotgunKnockback / 100;
                    
                    // Check if new position would be valid (not outside map)
                    const newX = obstacle.x + knockbackX;
                    const newY = obstacle.y + knockbackY;
                    
                    if (newX - obstacle.size/2 > 0 && 
                        newX + obstacle.size/2 < config.mapWidth &&
                        newY - obstacle.size/2 > 0 && 
                        newY + obstacle.size/2 < config.mapHeight) {
                        
                        // Check collision with other obstacles before moving
                        let canMove = true;
                        for (const otherObstacle of game.obstacles) {
                            if (otherObstacle === obstacle || otherObstacle.health <= 0) continue;
                            
                            const minDist = obstacle.size/2 + otherObstacle.size/2;
                            const futureDist = Math.sqrt(
                                Math.pow(newX - otherObstacle.x, 2) + 
                                Math.pow(newY - otherObstacle.y, 2)
                            );
                            
                            if (futureDist < minDist) {
                                canMove = false;
                                break;
                            }
                        }
                        
                        if (canMove) {
                            obstacle.x = newX;
                            obstacle.y = newY;
                        }
                    }
                }
                
                return true; // Remove bullet after hitting obstacle
            }
        }
        
        // Check collision with zombies (circle vs. circle)
        for (let i = 0; i < game.zombies.length; i++) {
            const zombie = game.zombies[i];
            if (checkCollision(this.x, this.y, this.size, zombie.x, zombie.y, zombie.size/2)) {
                if (zombie.takeDamage(this.damage)) {
                    game.zombies.splice(i, 1);
                }
                return true;
            }
        }
        
        return false;
    }

    draw(camX, camY, zoom) {
        // Draw bullet trail
        for (let i = 0; i < this.trail.length; i++) {
            const point = this.trail[i];
            const screenX = (point.x - camX) * zoom + canvas.width / 2;
            const screenY = (point.y - camY) * zoom + canvas.height / 2;
            
            const alpha = 0.2 + (0.8 * i / this.trail.length);
            const size = this.size * zoom * (0.4 + (0.6 * i / this.trail.length));
            
            ctx.fillStyle = `rgba(255, 255, 0, ${alpha})`;
            ctx.beginPath();
            ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Calculate screen position for bullet
        const screenX = (this.x - camX) * zoom + canvas.width / 2;
        const screenY = (this.y - camY) * zoom + canvas.height / 2;
        
        // Draw glowing bullet
        const glowSize = this.size * (this.type === 'shotgun' ? 3 : 2) * zoom;
        const gradient = ctx.createRadialGradient(
            screenX, screenY, 0,
            screenX, screenY, glowSize
        );
        
        if (this.type === 'shotgun') {
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.3, 'rgba(255, 200, 0, 0.8)');
            gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
        } else {
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.5, 'rgba(255, 255, 0, 0.8)');
            gradient.addColorStop(1, 'rgba(255, 255, 0, 0)');
        }
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(screenX, screenY, glowSize, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw bullet core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(screenX, screenY, this.size * zoom, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Obstacle class
class Obstacle {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.health = config.obstacleHealth;
        this.maxHealth = config.obstacleHealth;
        // Assign a random rock texture variant
        this.textureIndex = Math.floor(Math.random() * config.obstacleVariations);
        // Random rotation for variety
        this.rotation = Math.random() * Math.PI * 2;
        // Slightly adjust size for natural variation
        this.displaySize = this.size * (0.9 + Math.random() * 0.2);
    }
    
    takeDamage(amount) {
        this.health -= amount;
        this.health = Math.max(0, this.health);
    }
    
    draw(camX, camY, zoom) {
        if (this.health <= 0) return; // Don't draw destroyed obstacles
        
        // Calculate screen position
        const screenX = (this.x - camX) * zoom + canvas.width / 2;
        const screenY = (this.y - camY) * zoom + canvas.height / 2;
        const drawSize = this.displaySize * zoom;
        
        // Draw rock using texture
        ctx.save();
        ctx.translate(screenX, screenY);
        ctx.rotate(this.rotation);
        ctx.drawImage(
            rockTextures[this.textureIndex], 
            -drawSize/2, -drawSize/2, 
            drawSize, drawSize
        );
        ctx.restore();
        
        // Draw debug collision box if debug mode is enabled
        if (config.debugMode) {
            ctx.strokeStyle = config.debugCollisionColor;
            ctx.lineWidth = 2;
            ctx.strokeRect(screenX - this.size/2 * zoom, screenY - this.size/2 * zoom, 
                          this.size * zoom, this.size * zoom);
        }
        
        // Draw cracks based on health
        if (this.health < this.maxHealth) {
            const crackLevel = 1 - (this.health / this.maxHealth);
            
            ctx.save();
            ctx.translate(screenX, screenY);
            ctx.rotate(this.rotation);
            
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1 * zoom;
            ctx.beginPath();
            
            // Draw more crack lines as health decreases
            const crackCount = Math.floor(crackLevel * 5) + 1;
            for (let i = 0; i < crackCount; i++) {
                const startX = -drawSize/2 + Math.random() * drawSize;
                const startY = -drawSize/2 + Math.random() * drawSize;
                
                ctx.moveTo(startX, startY);
                
                let currentX = startX;
                let currentY = startY;
                
                const segments = 3 + Math.floor(Math.random() * 3);
                for (let j = 0; j < segments; j++) {
                    currentX += (Math.random() - 0.5) * 20 * zoom;
                    currentY += (Math.random() - 0.5) * 20 * zoom;
                    
                    // Keep within bounds of the block
                    currentX = Math.max(-drawSize/2, Math.min(drawSize/2, currentX));
                    currentY = Math.max(-drawSize/2, Math.min(drawSize/2, currentY));
                    
                    ctx.lineTo(currentX, currentY);
                }
            }
            
            ctx.stroke();
            ctx.restore();
        }
    }
}

// New functions for house system
function enableHousePlacement() {
    game.canPlaceHouse = true;
    
    // Show placement instructions
    const placementInstructions = document.createElement('div');
    placementInstructions.id = 'placement-instructions';
    placementInstructions.textContent = 'Click on map to place your house';
    placementInstructions.style.position = 'absolute';
    placementInstructions.style.top = '100px';
    placementInstructions.style.left = '50%';
    placementInstructions.style.transform = 'translateX(-50%)';
    placementInstructions.style.color = '#00ff00';
    placementInstructions.style.fontFamily = '"Press Start 2P", monospace';
    placementInstructions.style.fontSize = '18px';
    placementInstructions.style.textAlign = 'center';
    placementInstructions.style.padding = '10px';
    placementInstructions.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    placementInstructions.style.border = '2px solid #00ff00';
    placementInstructions.style.zIndex = '1000';
    
    document.getElementById('game-container').appendChild(placementInstructions);
    
    // Change cursor to indicate placement mode
    canvas.style.cursor = 'crosshair';
    
    // Add event listener for house placement
    canvas.addEventListener('click', placeHouse);
}

function placeHouse(e) {
    if (!game.canPlaceHouse) return;
    
    // Convert screen coordinates to world coordinates
    const rect = canvas.getBoundingClientRect();
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;
    
    const worldX = (screenX - canvas.width / 2) / game.camera.zoom + game.camera.x;
    const worldY = (screenY - canvas.height / 2) / game.camera.zoom + game.camera.y;
    
    // Check if position is valid (not too close to map edge or obstacles)
    const margin = config.houseSize / 2 + 50;
    
    if (worldX < margin || worldX > config.mapWidth - margin ||
        worldY < margin || worldY > config.mapHeight - margin) {
        // Too close to map edge
        return;
    }
    
    // Check collision with obstacles
    for (const obstacle of game.obstacles) {
        if (obstacle.health <= 0) continue;
        
        const distance = Math.sqrt(
            Math.pow(worldX - obstacle.x, 2) + 
            Math.pow(worldY - obstacle.y, 2)
        );
        
        if (distance < config.houseSize / 2 + obstacle.size / 2 + 50) {
            // Too close to obstacle
            return;
        }
    }
    
    // Place the house
    game.housePosition = {x: worldX, y: worldY};
    game.hasBuiltHouse = true;
    game.canPlaceHouse = false;
    
    // Remove placement mode UI elements
    canvas.removeEventListener('click', placeHouse);
    canvas.style.cursor = 'default';
    
    const instructions = document.getElementById('placement-instructions');
    if (instructions) {
        instructions.remove();
    }
    
    // Hide build house button
    if (buildHouseButton) {
        buildHouseButton.style.display = 'none';
    }
}

function enterHouse() {
    game.isInHouse = true;
    
    // Position player in the house interior
    game.player.x = config.exitPosition.x;
    game.player.y = config.exitPosition.y - 50;
}

function exitHouse() {
    game.isInHouse = false;
    
    // Position player just outside the house
    game.player.x = game.housePosition.x;
    game.player.y = game.housePosition.y + config.houseSize / 2 + 20;
}

function skipNight() {
    if (!config.isNightTime) return;
    
    // Set time to daylight
    config.isNightTime = false;
    
    // Calculate new day transition time
    const now = Date.now();
    game.nextNightTransition = now + config.dayDuration;
    
    // Update UI
    timeIndicator.textContent = "Day Time";
    timeIndicator.style.backgroundColor = "rgba(0, 100, 0, 0.7)";
}

// Update functions
function processInput() {
    game.player.movingDirection = { x: 0, y: 0 };
    
    if (keys.w) game.player.movingDirection.y = -1;
    if (keys.s) game.player.movingDirection.y = 1;
    if (keys.a) game.player.movingDirection.x = -1;
    if (keys.d) game.player.movingDirection.x = 1;
    
    // Normalize diagonal movement
    if (game.player.movingDirection.x !== 0 && game.player.movingDirection.y !== 0) {
        const length = Math.sqrt(
            game.player.movingDirection.x * game.player.movingDirection.x + 
            game.player.movingDirection.y * game.player.movingDirection.y
        );
        game.player.movingDirection.x /= length;
        game.player.movingDirection.y /= length;
    }
    
    // Ensure hopping animation while moving
    if ((game.player.movingDirection.x !== 0 || game.player.movingDirection.y !== 0) && !game.player.isHopping && game.player.hopHeight === 0) {
        game.player.isHopping = true;
    }
}

function updateCamera() {
    if (!game.player) return;
    
    // Smoothly follow player
    game.camera.x += (game.player.x - game.camera.x) * config.cameraLerpSpeed;
    game.camera.y += (game.player.y - game.camera.y) * config.cameraLerpSpeed;
    
    // Calculate distance from map edges
    const distToLeftEdge = game.camera.x;
    const distToRightEdge = config.mapWidth - game.camera.x;
    const distToTopEdge = game.camera.y;
    const distToBottomEdge = config.mapHeight - game.camera.y;
    
    const edgeThreshold = 300; // Distance to start zooming out
    
    // Adjust zoom based on proximity to edges
    let targetZoom = config.cameraZoomNormal;
    
    if (distToLeftEdge < edgeThreshold || 
        distToRightEdge < edgeThreshold ||
        distToTopEdge < edgeThreshold ||
        distToBottomEdge < edgeThreshold) {
        targetZoom = config.cameraZoomOut;
    }
    
    // Smoothly adjust zoom
    game.camera.zoom += (targetZoom - game.camera.zoom) * config.cameraLerpSpeed;
}

function update() {
    if (config.gameState !== "game") return;
    if (game.isGameOver) return;
    
    // Update animation frame every 15 frames
    game.frameCount++;
    if (game.frameCount >= 15) {
        game.animationFrame = game.animationFrame === 0 ? 1 : 0;
        game.frameCount = 0;
    }
    
    processInput();
    
    // Update player
    game.player.update();
    
    // Update camera
    updateCamera();
    
    // Update particles
    particleSystem.update();
    
    // Update bullets and remove those that are marked for deletion
    for (let i = game.bullets.length - 1; i >= 0; i--) {
        if (game.bullets[i].update()) {
            game.bullets.splice(i, 1);
        }
    }
    
    // Update zombies
    for (let i = game.zombies.length - 1; i >= 0; i--) {
        game.zombies[i].update();
    }
    
    // Spawn new zombies
    spawnZombie();
    
    // Update day/night cycle
    dayNightSystem.updateDayNightCycle();
    
    // Update health kits
    for (const kit of game.healthKits) {
        kit.update();
    }
    
    // Update wood pieces
    for (const wood of game.woodPieces) {
        wood.update();
    }
    
    // Process input differently if inside house
    if (game.isInHouse) {
        // In house logic
        game.player.update();
        safeHouse.checkInteractions(game.player);
        return; // Skip regular game updates
    }
    
    // Regular game update logic
}

// Render functions
function render() {
    // Clear canvas
    ctx.fillStyle = config.backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    if (config.gameState === "game") {
        // If in house, draw house interior
        if (game.isInHouse) {
            safeHouse.draw();
            
            // Draw player in house
            if (game.player) {
                game.player.draw(0, 0, 1.0); // No camera offset in house
            }
            return;
        }
        
        // Outside world rendering
        // Draw obstacles
        for (const obstacle of game.obstacles) {
            obstacle.draw(game.camera.x, game.camera.y, game.camera.zoom);
        }
        
        // Draw bullets
        for (const bullet of game.bullets) {
            bullet.draw(game.camera.x, game.camera.y, game.camera.zoom);
        }
        
        // Draw player
        if (game.player) {
            game.player.draw(game.camera.x, game.camera.y, game.camera.zoom);
        }
        
        // Draw zombies
        for (const zombie of game.zombies) {
            zombie.draw(game.camera.x, game.camera.y, game.camera.zoom);
        }
        
        // Draw particles
        particleSystem.draw(game.camera.x, game.camera.y, game.camera.zoom);
        
        // Draw house if built
        if (game.hasBuiltHouse) {
            new House(game.housePosition.x, game.housePosition.y)
                .draw(game.camera.x, game.camera.y, game.camera.zoom);
        }
        
        // Draw health kits
        for (const kit of game.healthKits) {
            kit.draw(game.camera.x, game.camera.y, game.camera.zoom);
        }
        
        // Draw wood pieces
        for (const wood of game.woodPieces) {
            wood.draw(game.camera.x, game.camera.y, game.camera.zoom);
        }
        
        // Draw map bounds for reference
        const mapLeft = (0 - game.camera.x) * game.camera.zoom + canvas.width/2;
        const mapTop = (0 - game.camera.y) * game.camera.zoom + canvas.height/2;
        const mapWidth = config.mapWidth * game.camera.zoom;
        const mapHeight = config.mapHeight * game.camera.zoom;
        
        ctx.strokeStyle = '#555555';
        ctx.lineWidth = 2;
        ctx.strokeRect(mapLeft, mapTop, mapWidth, mapHeight);
        
        // Apply night time effect
        dayNightSystem.renderNightEffect(ctx);
        
        // Draw game over screen
        if (game.isGameOver) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Game Over Text
            ctx.fillStyle = '#ff0000';
            ctx.font = '48px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 50);
            
            ctx.fillStyle = '#00ff00';
            ctx.font = '24px "Press Start 2P", monospace';
            ctx.fillText(`Final Score: ${game.score}`, canvas.width / 2, canvas.height / 2 + 10);
            
            // Draw retry button - updated style
            const buttonWidth = 240;
            const buttonHeight = 60;
            const buttonX = canvas.width / 2 - buttonWidth / 2;
            const buttonY = canvas.height / 2 + 50;
            
            // Button glow effect
            const buttonGradient = ctx.createLinearGradient(buttonX, buttonY, buttonX, buttonY + buttonHeight);
            buttonGradient.addColorStop(0, '#003300');
            buttonGradient.addColorStop(0.5, '#006600');
            buttonGradient.addColorStop(1, '#003300');
            
            ctx.fillStyle = buttonGradient;
            ctx.fillRect(buttonX, buttonY, buttonWidth, buttonHeight);
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 3;
            ctx.strokeRect(buttonX, buttonY, buttonWidth, buttonHeight);
            
            ctx.fillStyle = '#00ff00';
            ctx.font = '24px "Press Start 2P", monospace';
            ctx.fillText('RETRY', canvas.width / 2, buttonY + buttonHeight / 2 + 8);
            
            // Add main menu button - updated style
            const menuButtonX = canvas.width / 2 - buttonWidth / 2;
            const menuButtonY = buttonY + buttonHeight + 20;
            
            const menuButtonGradient = ctx.createLinearGradient(menuButtonX, menuButtonY, menuButtonX, menuButtonY + buttonHeight);
            menuButtonGradient.addColorStop(0, '#003300');
            menuButtonGradient.addColorStop(0.5, '#006600');
            menuButtonGradient.addColorStop(1, '#003300');
            
            ctx.fillStyle = menuButtonGradient;
            ctx.fillRect(menuButtonX, menuButtonY, buttonWidth, buttonHeight);
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 3;
            ctx.strokeRect(menuButtonX, menuButtonY, buttonWidth, buttonHeight);
            
            ctx.fillStyle = '#00ff00';
            ctx.font = '24px "Press Start 2P", monospace';
            ctx.fillText('MAIN MENU', canvas.width / 2, menuButtonY + buttonHeight / 2 + 8);
        }
        
        // Draw weapon info
        if (game.player && !game.isGameOver) {
            const weaponText = game.player.weapon === 'gun' ? 'WEAPON: GUN' : 
                               `WEAPON: SHOTGUN (${game.player.shotgunAmmo} AMMO)`;
            const switchText = 'PRESS Q TO SWITCH';
            
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(canvas.width - 250, canvas.height - 70, 240, 60);
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 2;
            ctx.strokeRect(canvas.width - 250, canvas.height - 70, 240, 60);
            
            ctx.fillStyle = '#00ff00';
            ctx.font = '16px "Press Start 2P", monospace';
            ctx.textAlign = 'right';
            ctx.fillText(weaponText, canvas.width - 20, canvas.height - 45);
            ctx.font = '12px "Press Start 2P", monospace';
            ctx.fillText(switchText, canvas.width - 20, canvas.height - 20);
        }
    }
}

// Game loop
function gameLoop() {
    update();
    render();
    requestAnimationFrame(gameLoop);
}

// Initialize game
function initGame() {
    // Setup event listeners for menu buttons
    document.getElementById('start-game-btn').addEventListener('click', startGame);
    document.getElementById('character-select-btn').addEventListener('click', showCharacterSelect);
    
    document.getElementById('slime-option').addEventListener('click', () => selectCharacter('slime'));
    document.getElementById('catslime-option').addEventListener('click', () => selectCharacter('catSlime'));
    document.getElementById('mikuslime-option').addEventListener('click', () => selectCharacter('mikuSlime'));
    document.getElementById('devslime-option').addEventListener('click', () => selectCharacter('devSlime'));
    
    document.getElementById('back-to-menu-btn').addEventListener('click', showMainMenu);
    document.getElementById('start-from-select-btn').addEventListener('click', startGame);
    
    // Handle canvas clicks for game interactions and UI
    canvas.addEventListener('click', (e) => {
        if (config.gameState === "game") {
            if (game.isGameOver) {
                const rect = canvas.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const clickY = e.clientY - rect.top;
                
                // Retry button dimensions
                const buttonWidth = 240;
                const buttonHeight = 60;
                const buttonX = canvas.width / 2 - buttonWidth / 2;
                const buttonY = canvas.height / 2 + 50;
                
                // Main menu button dimensions
                const menuButtonX = canvas.width / 2 - buttonWidth / 2;
                const menuButtonY = buttonY + buttonHeight + 20;
                
                if (clickX >= buttonX && clickX <= buttonX + buttonWidth &&
                    clickY >= buttonY && clickY <= buttonY + buttonHeight) {
                    retryGame();
                } else if (clickX >= menuButtonX && clickX <= menuButtonX + buttonWidth &&
                          clickY >= menuButtonY && clickY <= menuButtonY + buttonHeight) {
                    showMainMenu();
                }
            } else {
                // Shooting
                const rect = canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                if (game.player) {
                    game.player.shoot(x, y);
                }
            }
        }
    });
    
    // Show main menu initially
    showMainMenu();
    
    // Start game loop
    gameLoop();
}

// Start the game
window.addEventListener('load', initGame);

function retryGame() {
    config.gameState = "game";
    game.player = new Player();
    game.zombies = [];
    game.bullets = [];
    game.obstacles = generateObstacles();
    game.score = 0;
    game.isGameOver = false;
    game.lastZombieSpawn = 0;
    game.camera = {
        x: game.player.x,
        y: game.player.y,
        zoom: config.cameraZoomNormal
    };
    // Reset day/night cycle
    config.isNightTime = false;
    game.dayStart = Date.now();
    game.nextNightTransition = game.dayStart + config.dayDuration;
    game.currentDay = 1;
    timeIndicator.textContent = "Day Time";
    timeIndicator.style.backgroundColor = "rgba(0, 100, 0, 0.7)";
    updateUI();
    
    // Hide UI screens
    if (menuElement) menuElement.style.display = 'none';
    if (characterSelectElement) characterSelectElement.style.display = 'none';
    
    // Reset house-related variables
    game.woodCollected = 0;
    game.hasBuiltHouse = false;
    game.housePosition = null;
    game.isInHouse = false;
    game.canPlaceHouse = false;
    game.healthKits = [];
    game.woodPieces = [];
    
    // Hide build house button
    if (buildHouseButton) {
        buildHouseButton.style.display = 'none';
    }
}