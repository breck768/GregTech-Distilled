// -- ENCHANTING UPGRADE KIT RECIPES -- //

ServerEvents.recipes(event => {
    // -- Reinforcing Kits -- //
    event.shaped(
        global.KITS.reinforced_kit_1(),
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
        global.KITS.reinforced_kit_2(),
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
        global.KITS.reinforced_kit_3(),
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

    // -- Sharpening Kits -- //
    event.shaped(
        global.KITS.sharpening_kit_1(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_bronze_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        global.KITS.sharpening_kit_2(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_steel_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        global.KITS.sharpening_kit_3(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_aluminium_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        global.KITS.sharpening_kit_4(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_stainless_steel_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        global.KITS.sharpening_kit_5(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'gtceu:wrought_iron_plate',
            D: 'gtceu:double_titanium_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    )
    // -- Fortunate Kits -- //
    event.shaped(
        global.KITS.fortunate_kit_1(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'minecraft:diamond',
            D: 'gtceu:double_bronze_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        global.KITS.fortunate_kit_2(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'minecraft:diamond',
            D: 'gtceu:double_steel_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    ),
    event.shaped(
        global.KITS.fortunate_kit_3(),
        [
            'WHW',
            'DDD',
            'STS'
        ], {
            W: 'minecraft:diamond',
            D: 'gtceu:double_aluminium_plate',
            S: 'gtceu:wrought_iron_screw',
            H: '#forge:tools/hammers',
            T: '#forge:tools/screwdrivers'
        }
    )
})
