// priority: 100

global.KITS = {
    reinforced_kit_1: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664011,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:unbreaking', 1),

    reinforced_kit_2: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664012,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:unbreaking', 2),

    reinforced_kit_3: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664013,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:unbreaking', 3),

    sharpening_kit_1: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664021,display:{Lore:['{\"translate\":\"kubejs.upgrades.sharpness\",\"fallback\":\"Sharpening Whetstone\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:sharpness', 1)
        .enchant('minecraft:efficiency', 1),

    sharpening_kit_2: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664022,display:{Lore:['{\"translate\":\"kubejs.upgrades.sharpness\",\"fallback\":\"Sharpening Whetstone\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:sharpness', 2)
        .enchant('minecraft:efficiency', 2),

    sharpening_kit_3: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664023,display:{Lore:['{\"translate\":\"kubejs.upgrades.sharpness\",\"fallback\":\"Sharpening Whetstone\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:sharpness', 3)
        .enchant('minecraft:efficiency', 3),

    sharpening_kit_4: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664024,display:{Lore:['{\"translate\":\"kubejs.upgrades.sharpness\",\"fallback\":\"Sharpening Whetstone\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:sharpness', 4)
        .enchant('minecraft:efficiency', 4),

    sharpening_kit_5: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664025,display:{Lore:['{\"translate\":\"kubejs.upgrades.sharpness\",\"fallback\":\"Sharpening Whetstone\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:sharpness', 5)
        .enchant('minecraft:efficiency', 5),

    fortunate_kit_1: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664031,display:{Lore:['{\"translate\":\"kubejs.upgrades.fortune\",\"fallback\":\"Fortunate Charm\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:fortune', 1),

    fortunate_kit_2: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664032,display:{Lore:['{\"translate\":\"kubejs.upgrades.fortune\",\"fallback\":\"Fortunate Charm\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:fortune', 2),

    fortunate_kit_3: () => Item.of(
        'minecraft:enchanted_book', 
        "{CustomModelData:664033,display:{Lore:['{\"translate\":\"kubejs.upgrades.fortune\",\"fallback\":\"Fortunate Charm\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:fortune', 3),
}