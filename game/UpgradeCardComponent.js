class UpgradeCardComponent extends Component {
    // Establish a default value for every possible upgrade
    defaultUpgradeStrengths = {"Health": 1, "Speed": 100, "Regeneration": 0.05, "Lifespan": 0.5, "Cooldown": -0.05, "Magazine": 1, "Range": 50, "Damage": 1}

    // Separate upgrades into PLAYER and PLAYERWEAPON upgrades
    playerUpgrades = ["Health", "Speed", "Regeneration"]
    playerWeaponUpgradesProjectile = ["Damage", "Speed", "Lifespan", "Cooldown"]
    playerWeaponUpgradesBeam = ["Damage", "Range", "Cooldown", "Magazine"]

    upgradeList
    upgradeType
    rarityStrengths = {"Common": 1, "Uncommon": 1.5, "Rare": 2.5, "Epic": 4, "Legendary": 8}
    rarityWeightsInverse = {"Common": 1, "Uncommon": 3, "Rare": 9, "Epic": 25, "Legendary": 100}
    rarityColors = {"Common": "white", "Uncommon": "green", "Rare": "blue", "Epic": "purple", "Legendary": "orange"}

    determinedUpgrade
    start() {
        // Determine Upgrade Type
        if(this.upgradeType == "player") {
            this.upgradeList = this.playerUpgrades
        }
        else if(this.upgradeType == "weaponProjectile") {
            this.upgradeList = this.playerWeaponUpgradesProjectile
        }
        else if(this.upgradeType == "weaponBeam") {
            this.upgradeList = this.playerWeaponUpgradesBeam
        }
        
        // Throw warning if no upgradeType found
        if (!this.upgradeList) {
            console.error("Warning: No upgradeType '" + this.upgradeType + "' found in UpgradeCardComponent")
        }

        // Roll for random stat value increases
        let upgrade = ""
        let random = Math.random()*this.upgradeList.length
        for(let i = 0; i < this.upgradeList.length; i++) {
            if (i >= random) {
                upgrade = this.upgradeList[i]
                break
            }
        }

        // Determine the rarity of the upgrade being pulled
        let cardRarity = ""
        random = Math.random()
        const rarityWeights = Object.keys(this.rarityWeightsInverse).reverse()
        for (const rarity in rarityWeights) {
            if (this.rarityWeightsInverse[rarity] > random) {
                cardRarity = rarity
            }
        }

        console.log(cardRarity)

        // Fill the determinedUpgrade with the upgrade and a default strength * modifier based on its rarity
        let determinedUpgrade = {}
        for (const key in this.defaultUpgradeStrengths) {
            if (upgrade == key) {
                determinedUpgrade[key] = this.defaultUpgradeStrengths[key] * this.rarityStrengths[cardRarity]
                break
            }
        }

        console.log(determinedUpgrade)
    }
}