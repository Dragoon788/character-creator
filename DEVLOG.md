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
[Eyes](https://www.spriters-resource.com/wii_u/systembios/asset/149203/)
[Mouth](https://www.spriters-resource.com/wii_u/systembios/asset/149208/)
**Also maybe think about fixing the texture errors by just creating a new directory**


# Later update for 9/4/25:
Tried to add the hair model in as easily as I did the body model but I believe I'm facing an issue with the faces of the nodes in hair model. The model is invisible from the front.

# 9/5/25
## Fixing the culling issue with the hair nodes
I think I'll have to install blender to try and modify the node structure and enable double sided? Also I'm not sure whether the model being a mesh vs a skinned mesh is making any difference. The ACTUAL solution to the problem was that the 'normals were flipped'. For now, I just made the model double sided, but will have to install blender to fix as well as design my own custom models in the future.

## Lastly the facial features:
I'll be continuing to work on the eyes and facial features before moving onto the overall design. I added the flat facial features like the mouth and Eyes as textures that I applied as a map to a transparent geometric plane. These facial featuers have some issues where the plane is sometimes visibile and covers over other facial features but from the front it is okay for now. Lastly, I added the nose 3d model as a separate group which doesn't look the best (I think nintendo created a gradient over the nose coloring to make it look nicer), but that's ok.

## Design Plan Moving forward:
### Frontend:
I'll be using Next.js on the frontend to manage components for selecting a model category, a specific model type (specific set of hair, eyes, etc.), displaying the list of models, displaying list of model categories, and designing a confirm button that sends our model data to the backend. The other components will be mutations and queries for GraphQL to handle and retrieve information from the backend.

### Backend:
I'll be using Django and GraphQL to design the backend and connect to the frontend. The backend will be handle, store, and retrievemodel data (all the swappable heads, hair, etc.), model types (categories), and current model info. 

# 9/10/25
## Finally fixed 3D models and ready to start the backend
After a long break, I finally went through the ripped files and cleaned up some of the data in blender. This allows me to better be able to have the model ready and have replaceable parts for the avatar customization part. I've also decided to host the backend as well as the project using Firebase because it offers a free solution and offers lots of tools. I'll be using Firestore to control info on my customization assets and Firebase Cloud storage for actually storing the 3D model assets as well as the user generated 3D models.

## 3D Models:
This process ended up taking long than I expected because I had to modify the models positions, scale, and rotation as well as learn how to use Blender for the first time. Navigating Blender meant learning all of the oddities during export and also while messing with the model configuration, but eventually I got the 3D model in a good state to put onto my project. There are still some minor fixes but that can be implemented later. 