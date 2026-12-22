ServerEvents.recipes(event => {
    // Backpack Upgrade Base
    event.remove({ id: 'sophisticatedbackpacks:upgrade_base' })
    event.shaped(
        'sophisticatedbackpacks:upgrade_base',
        [
            'SIS', 
            'ILI', 
            'SIS'  
        ], {
            S: 'minecraft:string', 
            L: 'minecraft:leather',
            I: 'gtceu:steel_plate'
        }
    )

    // Magnet Upgrade
    event.remove({ id: 'sophisticatedbackpacks:magnet_upgrade' })
    event.shaped(
        'sophisticatedbackpacks:magnet_upgrade',
        [
            'PIP', 
            'IUI', 
            'RML'  
        ], {
            P: 'minecraft:ender_pearl', 
            U: 'sophisticatedbackpacks:pickup_upgrade',
            I: 'minecraft:iron_ingot',
            R: 'minecraft:redstone',
            M: 'gtceu:lv_item_magnet',
            L: 'minecraft:lapis_lazuli'
        }
    )

    // Advanced Magnet Upgrade
    event.remove({ id: 'sophisticatedbackpacks:advanced_magnet_upgrade' })
    event.shaped(
        'sophisticatedbackpacks:advanced_magnet_upgrade',
        [
            'PIP', 
            'IUI', 
            'RML'  
        ], {
            P: 'minecraft:ender_pearl', 
            U: 'sophisticatedbackpacks:advanced_pickup_upgrade',
            I: 'minecraft:iron_ingot',
            R: 'minecraft:redstone',
            M: 'gtceu:lv_item_magnet',
            L: 'minecraft:lapis_lazuli'
        }
    )

    // Feeding Upgrade
    event.remove({ id: 'sophisticatedbackpacks:feeding_upgrade' })
    event.recipes.gtceu.assembler('sophisticatedbackpacks:assembler/feeding_upgrade')
        .itemInputs(
            '20x pamhc2foodextended:rainbowcurryitem',
            '20x pamhc2foodextended:supremepizzaitem',
            '20x pamhc2foodextended:beefwellingtonitem',
            '20x pamhc2foodextended:delightedmealitem',
            '1x sophisticatedbackpacks:upgrade_base',
            '20x pamhc2foodextended:heartybreakfastitem',
            '20x pamhc2foodextended:sausageinbreaditem',
            '20x pamhc2foodextended:gourmetbeefburgeritem',
            '20x pamhc2foodextended:honeysoyribsitem'
            )
        .itemOutputs('sophisticatedbackpacks:feeding_upgrade')
        .duration(100) 
        .EUt(30)  

    // Adapted from Monifactory at https://github.com/Omicron-Industries/Monifactory/blob/main/kubejs/server_scripts/mods/Sophisticated_Storage.js
    const sophBackpacksMaterials = [
        ["", null, null],
        ["copper_", "bronze", "red_alloy"],
        ["iron_", "steel", "invar"],
        ["gold_", "aluminium", "cupronickel"],
        ["diamond_", "stainless_steel", "kanthal"],
        ["netherite_", "titanium", "chromium"]
    ]
    sophBackpacksMaterials.forEach((material, index) => {
        if (index == 0) return;

        // Works for upgrades as the recipe type implies, but doesn't work for making new backpacks from scratch
        let outputBackpack = `sophisticatedbackpacks:${material[0]}backpack`
        let inputBackpack = `sophisticatedbackpacks:${sophBackpacksMaterials[index - 1][0]}backpack`
        event.remove({ mod: "sophisticatedbackpacks", output: outputBackpack })
        event.custom({
            "type": "sophisticatedbackpacks:backpack_upgrade",
            "conditions": [
                {
                    "type": "sophisticatedcore:item_enabled",
                    "itemRegistryName": outputBackpack
                }
            ],
            "pattern": [
                "INI",
                "NCN",
                "INI"
            ],
            "key": {
                "N": {
                    "tag": (`forge:plates/${material[1]}`)
                },
                "I": {
                    "tag": (`forge:plates/${material[2]}`),
                },
                "C": {
                    "item": inputBackpack
                }
            },
            "result": {
                "item": outputBackpack
            }
        });
    })
})