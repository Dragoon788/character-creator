# 7/3/25:
Started working on project and setting up project documents in Milanote. After doing some research, to achieve the 3D model for my MVP I will use Three.js and React Three Fiber.
This is also building off my already knowledge about building a frontend app in Next.js and React. Maybe I can save later the 3D models and use them around the webpage.

# 9/4/25:
2pm-5pm - Basically went from simply displaying a cube to displaying a colored body and having differnet head shapes.
Devlog way into the future, but I'm just starting to take a look at stuff again and seeing what I can do right away. 
I've got my models up and running. They definitely seem a bit messy because I've never messed with blender files before. GPT says that .glb is best for things that need to articulate
so if I want to use animations in the future .glb might be best. I've also just been plugging all these different model types into converters for glb which seems so super messy.
Seems a bit messy too in the code because I have to manually overide the materials to color because I don't want to install blender? Anyways, the heads work just by displaying the different
nodes (Node0-Node8) each representing a different model type. And the male and female body are two separate models (Maybe I should try combining them the same way that the heads model is for the purpose of making it easier when we swap them?)

Sourced the models and textures from these rips on the internet (Nintendo please don't sue me)
[Body](https://models.spriters-resource.com/wii/miichannel/asset/348210/)
[Heads](https://models.spriters-resource.com/wii/miichannel/asset/354342/)
[Hair](https://models.spriters-resource.com/wii/miichannel/asset/354343/)
[Beard](https://models.spriters-resource.com/wii/miichannel/asset/354344/)
[Nose](https://models.spriters-resource.com/wii/miichannel/asset/354345/)
[BodyParts](https://www.spriters-resource.com/wii/miichannel/asset/64626/)
**Also maybe think about fixing the texture errors by just creating a new directory**


# Later update for 9/4/25:
Tried to add the hair model in as easily as I did the body model but I believe I'm facing an issue with the faces of the nodes in hair model. The model is invisible from the front.

# 9/5/25
## Fixing the culling issue with the hair nodes
I think I'll have to install blender to try and modify the node structure and enable double sided? Also I'm not sure whether the model being a mesh vs a skinned mesh is making any difference. The ACTUAL solution to the problem was that the 'normals were flipped'. For now, I just made the model double sided, but will have to install blender to fix as well as design my own custom models in the future.