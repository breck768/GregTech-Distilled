StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    // Adds example item after redstone
    event.addAfter('kubejs:hot_iron_ingot', [
        global.KITS.reinforced_kit_1(),
        global.KITS.reinforced_kit_2(),
        global.KITS.reinforced_kit_3(),
        global.KITS.sharpening_kit_1(),
        global.KITS.sharpening_kit_2(),
        global.KITS.sharpening_kit_3(),
        global.KITS.sharpening_kit_4(),
        global.KITS.sharpening_kit_5(),
        global.KITS.fortunate_kit_1(),
        global.KITS.fortunate_kit_2(),
        global.KITS.fortunate_kit_3(),
    ])
})
