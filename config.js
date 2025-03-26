export default {
    // Game settings
    canvasWidth: 800,
    canvasHeight: 600,
    mapWidth: 2400,        // Larger map width
    mapHeight: 1800,       // Larger map height
    
    // Player settings
    playerSize: 40,
    playerSpeed: 5,
    playerHopHeight: 10,
    playerHopSpeed: 0.2,
    playerHealth: 100,
    playerSplitTime: 500, // ms to stay split after shooting
    playerInvincibilityTime: 1000, // ms of invincibility after being hit
    playerKnockbackForce: 20, // Knockback force when hit
    
    // Bullet settings
    bulletSpeed: 10,
    bulletSize: 5,
    bulletColor: "#ffff00",
    bulletDamage: 25,
    
    // Color settings
    stoneParticleColor: "#aaaaaa",
    slimeColor: "#00ff00",
    slimeSplitColor: "#00dd00",
    zombieColor: "#8b4513",
    backgroundColor: "#1a4108", // Darker green for grass
    obstacleColor: "#777777", // Will be visually overridden with rock textures
    debugCollisionColor: "#ff0000",
    
    // Zombie settings
    zombieSize: 40,
    zombieSpeedMin: 1,
    zombieSpeedMax: 2.8, 
    zombieDamage: 10,
    zombieSpawnRate: 1500, // ms between spawns
    zombieHealth: 50,
    zombieBreakDamage: 25, // Damage to obstacles
    zombieBreakCooldown: 800, // ms between break attacks
    
    // Obstacle settings
    obstacleCount: 15,       // Number of obstacles to generate
    minObstacleSize: 50,     // Minimum obstacle size
    maxObstacleSize: 120,    // Maximum obstacle size
    obstacleHealth: 100,     // Health of obstacles
    obstacleVariations: 5,   // Number of rock variations
    
    // Camera settings
    cameraZoomNormal: 1.0,  // Normal zoom level
    cameraZoomOut: 0.8,     // Zoomed out level for map edges
    cameraLerpSpeed: 0.1,   // Camera smoothing factor
    
    // Scoring
    pointsPerKill: 10,
    
    // Debug settings
    debugMode: false,        // Toggle to show collision boundaries
    
    // Weapon settings
    shotgunDamage: 80,
    shotgunBulletCount: 5,
    shotgunSpread: 0.3,
    shotgunRecoil: 25,
    shotgunMaxAmmo: 10,
    shotgunKnockback: 20,
    
    // Day/Night Cycle
    dayDuration: 180000,     // 3 minutes in milliseconds
    nightDuration: 60000,    // 1 minute in milliseconds
    playerLightRadius: 150,  // Radius of player's light during night
    nightDarknessLevel: 0.98, // How dark the night is (higher = darker)
    zombieNightSpeedBonus: 0.5,  // Bonus speed for zombies at night
    zombieNightBreakBonus: 0.7,  // Break faster at night (lower is faster)
    zombieFlashRate: 2000,   // How often zombies flash at night (ms)
    
    // Game state
    gameState: "menu", // menu, characterSelect, game, gameOver
    selectedCharacter: "slime", // slime, catSlime, mikuSlime, or devSlime
    currentWeapon: "gun", // gun or shotgun
    isNightTime: false,   // Track day/night state
    bloomIntensity: 0.5,   // Bloom effect intensity
    
    // Health kit settings
    healthKitDropRate: 0.4,      // Base drop rate (40%)
    healthKitHealAmount: 40,     // Health restored by health kit
    lowHealthThreshold: 30,      // Below this health is considered "low"
    lowHealthDropBonus: 0.5,     // Additional drop chance when health is low
    criticalHealthThreshold: 10, // Below this health is considered "critical"
    criticalHealthDropRate: 0.9, // Drop rate when health is critical
    
    // Scaling difficulty
    maxZombiesPerDay: [10, 15, 15, 20, 30, 30, 30, 50, 50, 50], // Max zombies by day (0-indexed array)
    
    // Building system
    woodRequiredForHouse: 5,     // Wood pieces needed to build house
    houseSize: 200,              // Size of the house structure
    safeHouseWidth: 800,         // Width of safe house interior
    safeHouseHeight: 600,        // Height of safe house interior
    exitPosition: {x: 400, y: 500}, // Position of exit in safe house
    bedPosition: {x: 150, y: 150}   // Position of bed in safe house
}