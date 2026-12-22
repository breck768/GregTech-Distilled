ServerEvents.recipes(event => {
    event.remove({ id: 'gcyr:shaped/space_chest' })
    event.shaped(
        'gcyr:space_chestplate',
        [
            'FTF', 
            'FCF', 
            'FCF'  
        ], {
            F: 'gcyr:space_fabric', 
            C: '#gtceu:circuits/ev',
            T: 'gtceu:titanium_fluid_cell'
        }
    )
})