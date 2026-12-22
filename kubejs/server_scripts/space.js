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
    event.remove({ id: 'gcyr:shaped/space_station_packager' })
    event.shaped(
        'gcyr:space_station_packager',
        [
            'FCF', 
            'PHP', 
            'FCF'  
        ], {
            F: 'gtceu:stainless_steel_frame', 
            P: 'gtceu:plascrete',
            C: '#gtceu:circuits/ev',
            H: 'gtceu:ev_machine_hull'
        }
    )
    // temp personal dim
    event.remove({ id: 'modernspace:personal_space_portal'})
    event.shaped(
        'modernspace:personal_space_portal',
        [
            '   ', 
            ' E ', 
            '   '  
        ], {
            E: 'gcyr:space_station_packager'
        }
    )
})