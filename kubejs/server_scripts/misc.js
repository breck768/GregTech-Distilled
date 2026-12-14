ServerEvents.recipes(event => {
    // -- Remove vanilla tool recipes -- //
    event.remove({ id: 'minecraft:wooden_pickaxe' })
    event.remove({ id: 'minecraft:wooden_shovel' })
    event.remove({ id: 'minecraft:wooden_sword' })
    event.remove({ id: 'minecraft:wooden_axe' })
    event.remove({ id: 'minecraft:wooden_hoe' })

    event.remove({ id: 'minecraft:stone_pickaxe' })
    event.remove({ id: 'minecraft:stone_shovel' })
    event.remove({ id: 'minecraft:stone_sword' })
    event.remove({ id: 'minecraft:stone_axe' })
    event.remove({ id: 'minecraft:stone_hoe' })

    event.remove({ id: 'minecraft:iron_pickaxe' })
    event.remove({ id: 'minecraft:iron_shovel' })
    event.remove({ id: 'minecraft:iron_sword' })
    event.remove({ id: 'minecraft:iron_axe' })
    event.remove({ id: 'minecraft:iron_hoe' })

    event.remove({ id: 'minecraft:diamond_pickaxe' })
    event.remove({ id: 'minecraft:diamond_shovel' })
    event.remove({ id: 'minecraft:diamond_sword' })
    event.remove({ id: 'minecraft:diamond_axe' })
    event.remove({ id: 'minecraft:diamond_hoe' })

    event.remove({ id: 'minecraft:golden_pickaxe' })
    event.remove({ id: 'minecraft:golden_shovel' })
    event.remove({ id: 'minecraft:golden_sword' })
    event.remove({ id: 'minecraft:golden_axe' })
    event.remove({ id: 'minecraft:golden_hoe' })

    event.remove({ id: 'gtceu:shaped/iron_pickaxe' })
    event.remove({ id: 'gtceu:shaped/iron_shovel' })
    event.remove({ id: 'gtceu:shaped/iron_sword' })
    event.remove({ id: 'gtceu:shaped/iron_axe' })
    event.remove({ id: 'gtceu:shaped/iron_hoe' })

    event.remove({ id: 'gtceu:shaped/diamond_pickaxe' })
    event.remove({ id: 'gtceu:shaped/diamond_shovel' })
    event.remove({ id: 'gtceu:shaped/diamond_sword' })
    event.remove({ id: 'gtceu:shaped/diamond_axe' })
    event.remove({ id: 'gtceu:shaped/diamond_hoe' })

    event.remove({ id: 'gtceu:shaped/golden_pickaxe' })
    event.remove({ id: 'gtceu:shaped/golden_shovel' })
    event.remove({ id: 'gtceu:shaped/golden_sword' })
    event.remove({ id: 'gtceu:shaped/golden_axe' })
    event.remove({ id: 'gtceu:shaped/golden_hoe' })
})

// Disable backpack placing
BlockEvents.rightClicked(event => {
    const { player } = event;
    if (!player.isCrouching()) return;

    const isBackpack = stack => stack.id.startsWith('sophisticatedbackpacks:') && stack.id.endsWith('backpack');

    if (isBackpack(player.mainHandItem) || isBackpack(player.offHandItem)) {
        event.cancel();
    }
});

// Chunkloader recipes
ServerEvents.recipes(event => {
    event.remove({ id: 'chunkloaders:basic_chunk_loader' })
    event.shaped(
        'chunkloaders:basic_chunk_loader',
        [
            'POP', 
            'OWO', 
            'POP'  
        ], {
            P: 'gtceu:iron_plate',
            O: 'minecraft:obsidian',
            W: 'gtceu:lv_world_accelerator'
        }
    )

    event.remove({ id: 'chunkloaders:advanced_chunk_loader' })
    event.shaped(
        'chunkloaders:advanced_chunk_loader',
        [
            'POP', 
            'OWO', 
            'POP'  
        ], {
            P: 'minecraft:blaze_powder',
            O: 'gtceu:rose_gold_plate',
            W: 'chunkloaders:basic_chunk_loader'
        }
    )

    event.remove({ id: 'chunkloaders:ultimate_chunk_loader' })
    event.shaped(
        'chunkloaders:ultimate_chunk_loader',
        [
            'PDP', 
            'OWO', 
            'PDP'  
        ], {
            P: 'minecraft:redstone',
            O: 'minecraft:ender_eye',
            W: 'chunkloaders:advanced_chunk_loader',
            D: 'gtceu:diamond_lens'
        }
    )
})
