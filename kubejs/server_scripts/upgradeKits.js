// -- ENCHANTING UPGRADE KIT RECIPES -- //

ServerEvents.recipes(event => {
    // -- Reinforcing Kits -- //
    event.shaped(
        Item.of('minecraft:enchanted_book', "{CustomModelData:664011,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}").enchant('minecraft:unbreaking', 1),
        [
            'HWT',
            'DDD',
            'SWS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_bronze_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        Item.of('minecraft:enchanted_book', "{CustomModelData:664012,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}").enchant('minecraft:unbreaking', 2),
        [
            'HWT',
            'DDD',
            'SWS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_steel_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        Item.of('minecraft:enchanted_book', "{CustomModelData:664013,display:{Lore:['{\"translate\":\"kubejs.upgrades.unbreaking\",\"fallback\":\"Reinforced Bracing\",\"color\":\"aqua\",\"italic\":false}'],Name:'{\"translate\":\"kubejs.upgrades.upgradeKit\",\"fallback\":\"Upgrade Kit\",\"italic\":false}'}}").enchant('minecraft:unbreaking', 3),
        [
            'HWT',
            'DDD',
            'SWS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_aluminium_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    )
})
