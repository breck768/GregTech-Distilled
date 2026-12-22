GTCEuServerEvents.oreVeins(event => {
     event.remove("gtceu:certus_quartz") // Removes existing nether certus ore vein
     event.add("gtceu:certus_quartz", vein => {
        vein.weight(40)
        vein.clusterSize(40)
        vein.density(0.25)
        vein.discardChanceOnAirExposure(0)

        vein.layer("moon")
        vein.dimensions("gcyr:luna")
        vein.biomes("#gcyr:is_moon")

        vein.heightRangeUniform(10, 80)

        vein.layeredVeinGenerator(generator => generator
            .buildLayerPattern(pattern => pattern
                .layer(l => l.weight(3).mat(GTMaterials.Quartzite).size(2, 4))
                .layer(l => l.weight(2).mat(GTMaterials.CertusQuartz).size(1, 3))
                .layer(l => l.weight(1).mat(GTMaterials.Barite).size(1, 2))
            )
        )

        vein.surfaceIndicatorGenerator(indicator => indicator
            .surfaceRock(GTMaterials.CertusQuartz)
            .placement("above")
            .density(0.4)
            .radius(5)
        )
        vein.surfaceIndicatorGenerator(indicator => indicator
            .surfaceRock(GTMaterials.Barite)
            .placement("above")
            .density(0.4)
            .radius(5)
        )
    })
})