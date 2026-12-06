{: .warning}
>**WARNING**
>
> Do not make official Reports for bugs if you have made ANY changes to the list, you're welcome to ask for help in the chats though.

## WHAT SHOULD I RERUN?

When customizing a list it can be difficult to know what Outputs need rerunning. <ins>The following list is not a replacement for doing your own reading and research</ins>, as every mod is different and may require certain things, but as a general rule of thumb:

- If your mod adds *ONLY* new weapons/armors you shouldn't need to rerun any Outputs! Always double check though
- If your mod adds *ONLY* new animations, you just need to rerun Pandora
- If your mod adds *ONLY* an NPC(s) and nothing else you may only need to run the HPH Racemenu Synthesis Patch (but do your research)
- If your mod adds new *MODELS*, *MESHES*, or *TEXTURES* to replace existing items you will need to rerun Synthesis, VRAMr (if applicable and ONLY if changing en masse), ParallaxGen, TexGen, and DynDOLOD
- If your mod changes *LANDSCAPE TEXTURES* and/or *LANDSCAPE MESHES* you will need to rerun Synthesis, VRAMr (if applicable), ParallaxGen, xLODGen, TexGen, and DynDOLOD
- If your mod makes *LANDSCAPE EDITS* and/or *WORLDSPACE ADDITIONS* you will need to rerun the full Gamut including redoing the Grass Cache

<sup>Remember that these are your final steps, so if you are adding 10 mods you will do any/all of this AFTER ALL TEN ARE INSTALLED not after each mod</sup>

## MAKING CHANGES TO THE LIST

When you rerun the full gamut of Outputs, the following is the correct order:

1. VRAMr (if applicable) - *Textures*
2. ParallaxGen           - *Meshes*
3. xLODGen               - *Terrain LODs*
4. TexGen                - *Billboards*
5. DynDOLOD              - *Dynamic & Object LODs*

**<ins>NOTE:</ins>** As of CSVP 2.9+, your VRAMr Output must now be disabled before running ParallaxGen. You may re-enable it afterwards. If you are planning to precache grass or rerun ACMOS, do them after xLODGen.

### You will also need to open the Outputs Separator and disable the following mods (see image). I highly recommend noting where their plugins were placed in the right pane of MO2 so you can replicate it with the Outputs you're creating. Furthermore, ensure you temporarily disable 'Terrain Inspector - Seam Patch.esp' in the right pane as well.

![Image](assets/csvp/disableref.webp)

## Synthesis

<ins>RUN SYNTHESIS FIRST</ins>. These are your final steps, so if you are adding 10 mods you will do all of this AFTER ALL TEN ARE INSTALLED not after each mod, as it essentially patches plugins to make mods 'talk' to each other correctly. The image below is what CSVP uses and they will be there when you open the program. If you get a "too many masters" error, you can split the patches up into multiple groups. Each Skyrim plugin can only have 254 plugins as its master. Synthesis has a lot of good patches and most have descriptions but these are typically on an as-needed basis when it comes to adding them. Please note that you ***are*** able to run individual patches, instead of the entire group, if you just need something specific!

As of CSVP 2.9+, newer versions of Synthesis may sometimes ask you to 'Build outside MO2'. Navigate to Synthesis.exe outside of MO2 (CSVP/Tools/Synthesis), open it and do nothing. Eventually a message at the bottom will say the build is complete, from there you can close Synthesis, reopen inside MO2 and run as normal. When you finish and close the program MO2 will likely have a pop-up warning about changes made to your Load Order, ALWAYS HIT NO or it will mess your whole list up irredeemably. Place your Synthesis.esp in the Outputs section above 'Terrain Inspector - Seam Patch.esp' if it isn't already, and activate both.

**When updating Synthesis, ensure in the Settings that it points to the Data folder for the modlist (e.g CSVP\Stock Game\Data)**

![Image](assets/csvp/synordernew.webp)

**If you are encountering Blocking Errors when trying to run Synthesis it will often tell you the exact issue and how to solve it, otherwise as a general rule of thumb:**
- Ensure you have the correct path to the correct Data folder in the settings
- Ensure your .NET sdk is up to date

## VRAMr

VRAMr is a tool meant to optimise all of your texture mods including PBR, Parallax and Complex Material. No scripts, no ESP and no need to start a new game!

**Performance Users NOTE:** VRAMr is not included in CSVP, I created the Output then removed it. If you are redoing your Outputs you will need to visit the VRAMr page and download the program.

- To begin, install VRAMr as a regular mod and activate it (Load Order is irrelevant)
- From the dropdown menu in the top right of MO2, select <Edit...> to bring up the Modify Executables Menu
- Select the **+** symbol in the top left, navigate to 'Add from File'
- Add the VRAMr.exe file as an Executable, this should be located at CSVP\mods\VRAMr\VRAMr
- Ensure you check 'Force Load Libraries', hit Apply and OK, then run VRAMr through MO2
- Follow the prompts and steps the Program walks you through, select the level of Optimization you desire (Performance uses Optimum)
- Select where the Output will Generate for now (I recommend just selecting the drive with the most space [e.g D:\VRAMr])
- Select the Profile you wish VRAMr to target (e.g CSVP\Profiles\CSVP - Main) and it will begin
- When it has finished, you can create an Empty Mod in MO2 and place the Output files inside OR fully delete the contents of the current VRAMR Output and replace with yours

The VRAMr Nexus Page includes many wonderful video guides including [one from the Dev himself](https://www.youtube.com/watch?v=Se6oAvmtaBE)! Please refer to these if stuck

## Installing New Outputs

When generating your Outputs it is not as simple as running the program, closing it, and then moving on to the next (except for Synthesis). These Outputs need to be installed upon completion as they often build on top of each other, and there are two ways to do this;

- If the Output is loose files, you will create an empty mod by right clicking at the bottom of the left pane, selecting 'Create Empty Mod', and then dragging the files into this empty mod
- If the Output is a zipped archive, you will click the icon in the top left of MO2 (hovering over it should say 'Install a new mod from an Archive') and select the zip file.

**Zipping and Installing is often the best way and should be done whenever prompted unless specifically instructed otherwise**

## ParallaxGen

This program is the easiest and fastest of the Modification Steps. The correct settings will auto-populate but refer to the image in the Discord FAQ if you want to double check. When the program is finished the output will already be zipped and ready to install!

As of CSVP 3.0+ you must disable 'Rally's Barrels' in the Clutter Separator before running this program or your barrels will be messed up. Place the PGPatcher.esp plugin under FlyingCrowsSSE.esp in the Mod Resources section, and PG_1.esp at the bottom of the Outputs section. Remember to re-enable Rally's Barrels.
![Image](public/assets/csvp/pgpatchernew.webp)

## xLODGen

Before beginning, enable 'xLODGen Resource - SSE Tamriel' in the Mod Tools & Resources Separator. Place the plugin in the Mod Resources Group under 'Bittercup - Tweaks and Enhancements.esp'. You may now launch xLODGen through MO2.

When you launch xLODGen the settings I use will auto-populate on the right side, but you will need to select all the worldspaces on the left side (see images below).

**NOTE - There are 4 LODs (levels of detail), hence the 4 images, but you will only have to run the program once. To double check your settings navigate to the 'Settings For' dropdown menu and click between the LOD Levels!**

When you're finished and have added your new Output, remember to disable 'xLODGen Resource - SSE Tamriel'

See [the video guide from Biggie_Boss](https://www.youtube.com/watch?v=Xjzef1TT4Gk&t=1s) if anything isn't clear enough, or if you prefer visual learning.
![Image](assets/csvp/lod4_32.webp)

## Grass Cache

This will only ever need to be done if you have edited or added a Worldspace, or changed the grass mod. This can fix floating/clipping grass, improve performance, and allow Grass LODs.
### Recalculating your Grass Bounds requires the use of Creation Kit which is not included in CSVP. To add the Creation Kit:

- On Steam, install 'Skyrim Special Edition Creation Kit' to the same drive you downloaded Vanilla Skyrim and run it once, selecting yes if prompted to unzip files
- Downgrade SkyrimSE and the SE CK via the steam console.  Don't use downgrade tools.  Learn how to use the steam console by watching [this video](<https://www.youtube.com/watch?v=UOXU_ALE9MM>).  Use the following depots:
**SkyrimSE**
`download_depot 489830 489831 8442952117333549665
download_depot 489830 489832 8042843504692938467
download_depot 489830 489833 1914580699073641964`
**SkyrimSE CK**
`download_depot 1946180 1946183 9161772268289920525
download_depot 1946180 1946182 7716046898922594451`
- Find your Steam Skyrim Install Directory (e.g SteamLibrary/steamapps/common/Skyrim Special Edition) and copy everything except the Data folder into your CSVP Stock Game folder
- Download [Creation Kit Platform Extended](https://www.nexusmods.com/skyrimspecialedition/mods/71371?tab=files&file_id=678997) and extract its contents into the CSVP Stock Game Folder
- Open MO2 and from the dropdown menu in the top right, select <Edit...> to bring up the Modify Executables Menu
- Select the **+** symbol in the top left, navigate to 'Add from File'
- Add the ckpe_loader.exe file as an Executable, this should be located at CSVP/Stock Game
- In the Arguments section add -D:"C:\CSVP\Stock Game\Data" (obviously swap C: for whatever your drive is)
- Ensure you check 'Force Load Libraries', hit Apply and OK. __You are now ready to use Creation Kit__

**You are STRONGLY urged to make a new profile for this process and name it 'Grass Cache'. In this Grass Cache profile you will want to disable SkyrimSouls RE in the Gameplay & Systems Changes Separator, as well as EVERYTHING in the CS and Effect 11 Separators, and EVERYTHING IN ALL 3 UI SEPARATORS. When finished Precaching you can simply swap back to your Default Profile and everything you had disabled will be back to normal!**

Please [follow Biggie's Guide](https://www.youtube.com/watch?v=jH7co25_JIo&t=12s), it's how I learned and he will explain things far better than I can!

## PERFORMANCE - ADDING GRASS LODS

If you are a Performance User that hasn't modified the list but would like to squeeze out extra fidelity, you could try adding Grass LODs! I've already Precached the Grass for you so the process is simpler than doing it from scratch. First, disable the TexGen and DynDOLOD Outputs that are currently in your Outputs Separator (always note where plugins were in the right pane before doing this). Rerun TexGen, following the images below to select the Grass LOD option (ensure 'Direct' and 'Ambient' settings are both 120), and install it's zipped Output. Repeat this for DynDOLOD (Grass LOD will not be greyed [Image 2] if you do the TexGen step correctly, lower the density setting to 40%). If you decide in the future that you want don't Grass LODs after all, simply redownload the Performance Outputs from the Nexus Page and replace the ones you have created!

![Image](assets/csvp/1perftexgen.webp)

![Image](assets/csvp/2perfdyndo.webp)

## ACMOS Road Generator

CSVP uses a mod called 'A Clear Map of Skyrim and Other Worlds' which uses your LODGen Output to generate a high fidelity, 3D Map of Skyrim that is explorable at angles you've never seen! The Road Generator program paints the paths & roads of Skyrim back onto these maps. You should not need to rerun this even when redoing the full gamut, and it can simply be reenabled after you generate your new xLODGen Output as it paints overtop rather than overwriting anything.

## TexGen

This program is one of the easier ones, settings auto-populate so you will be good to go (see the image for the settings I use if you want to double check).

<sup>Performance Users that want to double check their TexGen AND DynDOLOD settings scroll back up to **PERFORMANCE - ADDING GRASS LODS** and reference those images</sup>

![Image](assets/csvp/maintexgen.webp)

## DynDOLOD

The correct settings will auto-populate for the most part except for the rule changes I make to 'man_azura\shrineofazura01.nif', 'tree', and 'mountain' (see the image). You can find the first two and edit them by double clicking them, for 'mountain' you must add the rule by right clicking and selecting 'Insert'. There are also settings in the DynDOLOD_SSE.ini that have been customized (found in **CSVP\tools\DynDOLOD\Edit Scripts\DynDOLOD**) and are as follows:

```
; Billboard template to use for grass LOD billboards created from "normal" grass without normal map textures
; 1 -> Billboard1, 2 -> Billboard2, 3 -> Billboard3 etc.
GrassBillboard=1

; Billboard template to use for grass LOD billboards created from "complex" grass with normal map textures
; 1 -> Billboard1, 2 -> Billboard2, 3 -> Billboard3 etc.
ComplexGrassBillboard=5

; grass LOD brightness multipliers - applied to grass LOD billboards created from "normal" grass without normal map textures
GrassBrightnessTopR=0.610
GrassBrightnessTopG=0.600
GrassBrightnessTopB=0.580
; make bottom darker to fake shadowing
GrassBrightnessBottomR=0.610
GrassBrightnessBottomG=0.500
GrassBrightnessBottomB=0.280

; complex grass LOD brightness multipliers - applied to grass LOD billboards created from "complex" grass with normal map textures
ComplexGrassBrightnessTopR=0.610
ComplexGrassBrightnessTopG=0.600
ComplexGrassBrightnessTopB=0.580
; make bottom darker to fake shadowing
ComplexGrassBrightnessBottomR=0.510
ComplexGrassBrightnessBottomG=0.500
ComplexGrassBrightnessBottomB=0.480

; glowmap and backlighting mask textures replacements if corresponding texture slot is set by used grass billboard NIF
; 0 = keep texture defined in billboard NIF
; 100 = textures\white.dds
; other values generate and use a 4x4 pixel grayscale texture with RGB = 255 * value / 100
GrassGlowMap=0
GrassBacklightMask=0
ComplexGrassGlowMap=0
ComplexGrassBacklightMask=50
```

NOTE: [Biggie's Guide](https://www.youtube.com/watch?v=nLVNXkxhJxI&t=923s) covers TexGen and DynDOLOD together, I highly recommend watching it!
![Image](assets/csvp/maindyndo.webp)

## EFFECT 11 - HOW TO ADD NEW ENBs

**With Root Builder an ENB can be setup like a Mod! Let's setup Rudy ENB to show the process:**

**Step 1:** Reading - When you choose the ENB you'd like ,in this case Rudy, you have to go over it's requirements and ensure you have everything it needs to work properly (Note that Effect 11 can not handle presets that rely on DALC or Silent Horizons 2). You can lookup mods in your Organizer with the Search Bar in the bottom right of the respective Pane to check that you have what's required, in Rudys case we only need what's on the Nexus Page!

**Step 2:** Preparing - Create an Empty Mod and name it 'Rudy Effect 11 Preset', within this new Mod make a folder named 'Root'. Place this empty 'Rudy Effect 11 Preset' mod in your Effect 11 Separator above 'Shader Cache' and Enable it. Take this time to Disable any other Effect 11 Presets, as well as opening the Shader Cache mod and deleting the ShaderCache folder.

**Step 3:** Installing - Start with any files you can select 'Mod Manager Download' as they often contain FOMOD Installer Menus with options for you to choose. Match the name of the file you're installing to your created Empty Mod so you can opt to Merge them. If any plugins appear in the right pane, try and place them as high as possible without them conflicting with anything (in Rudys case we place the plugin in the Weather Separator under the other NAT Plugins so it wins). For Manual files you will open your created mod with Explorer and place the main files in the 'Root' folder you made earlier (for Rudy ENB these main files are the enbseries folder, enbseries ini, and enblocal ini).

**That's it!** You can now have multiple Presets and swap between them on the fly (as simple as checking one, unchecking the other, and clearing your Shader Cache), but beware that __some ENBs (like Rudy) have esp plugins that enter the load order and removing them by switching Presets will trigger warnings in-game!__ You may ignore these warnings, but are nonetheless encouraged to find a look that suits you best before jumping in.

## PANDORA

The Pandora Behaviour Engine handles all the newly added animations and it is the easiest of the tools! Upon launch simply confirm everything except 'Payload Interpreter' is checked, hit the big button, and close it when it says it's done!

## OPTIONS FOR INCREASING FPS

**Easiest:**
- Adjust upscaling settings in the Community Shaders Menu
- Reinstall 'SSE FPS Stabilizer' in the Optional Separator and choose a more aggressive Optimization option
- Enable NVIDIA SmoothMotion/AMD FluidMotion OR Enable FrameGen in the Community Shaders Menu (This will also require reinstalling SSE FPS Stabilizer)
- Disable Grass LODs (Main users)
- Optimize your computer (make sure no other games are running in the background, check task manager for resource intensive apps, etc.)

**Hardest:**
- Change the Tree setup (I recommend the NOTWL Vanilla Tree Replacer if you want to keep the models but lower density, otherwise HLT is a good alternative too), this would require rerunning the full Output Gamut
- Change the Grass Setup (For Main users I recommend swapping from Freaks Fields to Freaks Meadows), this would also require rerunning the full Output Gamut including Grass Cache

