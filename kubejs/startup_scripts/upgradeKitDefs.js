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
        "{CustomModelData:664021,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Sharp :p\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}")
        .enchant('minecraft:sharpness', 1),
}