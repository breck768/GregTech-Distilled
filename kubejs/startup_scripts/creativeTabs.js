StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    // Adds example item after redstone
    event.addAfter('kubejs:hot_iron_ingot', [
        Item.of('minecraft:enchanted_book', "{CustomModelData:664011,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}").enchant('minecraft:unbreaking', 1),
        Item.of('minecraft:enchanted_book', "{CustomModelData:664012,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}").enchant('minecraft:unbreaking', 2),
        Item.of('minecraft:enchanted_book', "{CustomModelData:664013,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}").enchant('minecraft:unbreaking', 3)
    ])
})
