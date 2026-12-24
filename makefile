# Deletes any existing resource packs, moves the placeholder ones into a fresh folder, exports pack
make:
	rm -rf resourcepacks
	mkdir resourcepacks
	cp -r resourcepacks_CLEAN/C4Music_v4.2.zip resourcepacks
	cp -r resourcepacks_CLEAN/monospace-seven-1.20.zip resourcepacks
	java -jar pakku.jar export