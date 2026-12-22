LootJS.modifiers((event) => {
  event
    .addLootTableModifier('minecraft:chests/spawn_bonus_chest')
    .removeLoot(['minecraft:wooden_axe', 'minecraft:wooden_pickaxe'])
    // Replace an existing item
    .replaceLoot('minecraft:stone_pickaxe', 'gtceu:flint_pickaxe')
    .replaceLoot('minecraft:stone_axe', 'gtceu:flint_axe')
    // Add guaranteed items
    // Add weighted random items (rolls, item entries)
    .addWeightedLoot([1, 2], [
      Item.of('gtceu:rubber_sapling', 2).withChance(50),
      Item.of('gtceu:rubber_log', 4).withChance(50)
    ]);
});
