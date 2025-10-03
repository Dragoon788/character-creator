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
## Long Update Finally after a long Time
I've had a bit of a break from the project, as well as long slow down while working on these 3D models - I honestly in hindsight shouldn't have used these files because there were was a lot of tweaking I had to do to make them work. After a long break though, I refocused, learned more blender, and finally finished editing those models to make them work as well as setting up my backend. These moments both helped me learn how to improve my workflow but also allowed me to give a good foundation for my avatar customization portion of the project. 

## Firebase:
I've decided to host the backend as well as the project using Firebase because it offers a free solution and offers lots of useful tools. The Firebase tools that I'll be using in this project are Firebase Firestore, Firebase Hosting, and Firebase Cloud Storage. Ultimately, I'll host my project using Firebase so that I my app can be visible to the public. I'll be using Firestore to control info on my customization assets, customization categories, and model names. I chose Firestore over Data Connect with PostgreSQL or the Realtime DB, because the information that I'll be storing won't be complex, querying, and price. Lastly, I'll be using Firebase Cloud storage for actually storing the 3D model assets as well as the user generated 3D models.

## 3D Models:
This process of cleaning the models ended up taking long than I expected (about 2 full days of work) because I had to modify the models positions, scale, and rotation as well as learn how to use Blender for the first time. Navigating Blender meant learning all of the oddities during export and also while messing with the model configuration, but eventually I got the 3D model in a good state to put onto my project. There are still some minor fixes but those are small enough they can be implemented in a future version. 

## Connecting Firebase and Hiccups:
So actually I've just decided to store the assets and file information in Firestore while I will use the hosting storage to store the models. So after doing some planning, I decided to start actually connecting Firebase to my project. I did this by watching a couple tutorials on YouTube. My config file looked exactly as all the tutorials online yet I was getting an error for a channel listener from Firebase. I spent the next couple hours trying to figure out why my config file was wrong, but ended my work day early. I still ended up getting information from my database, but I received a ton of error warnings from the console.

## Shutting Down:
After spending a while on this error, which I couldn't seem to solve. I lost a lot of motivation right at the point where I was getting to the interesting part of the app. Maybe it was being tired, or maybe it was a lack of motivation, but I ended up not solving this error and taking a long break. I definitely had an existential crisis after losing this motivation, and had to take time to write my thoughts down haha. Definitely lots of room for improvement on my motivational, self-side of things, but still glad to be working on this project and I will pick up steam tomorrow. 

# 9/11/25

## Solving yesterdays bug.
The bug ended up being really silly and I solved the error using ChatGPT in 10 minutes. So the root cause of the bug was that I had changed my database name, so whenever I tried to call the database, I would get warnings. I believe I still eventually got database info, because everything else in my config was correct. So I fixed the bug and moved on with my day.

## Frontend Components and Contexts:
I identified the frontend components that I will need to work on for the time being as I connect it with the Firestore information periodically. The components I will have are an assetButton (which changes the modelCharacter to properly display the asset on the button), an assetList (which displays a list of assetButtons), categoryButton (properly updates the current category and refreshes the displayed assets), categoryList (shows a list of categoryButtons that also defines the style), faceMods (which divides our page into sections as well as stores categoryList, categoryButton, and colorSelector), and lastly the threeScene which handles all the functionality for R3F and displaying the 3D model. The contexts I've currently identified are a current categoryContext (stores the current category selected), colorContext (stores the color of different asset parts), and modelContext (stores the currently selected asset parts).

For these components, I'm basing the design of the code a lot on my previous coursework in CS 396 Web-Dev and CS 396 Full-Stack. 

## ModelContext
My model context is really interesting because it's the first time that I've stored multiple states in one context. On the discretion of chatGPT, it seems like a viable way to keep all the states organized while not forcing a refresh everytime I just want to change one of those features. This context will introduce problems that I'll introduce later, but at the moment it seems like a good idea vs. having lots of different contexts that are essentially the same code.

## assetButton, characterModel.tsx assetCarousel
assetButton right now is just a simple button that I've style using Tailwind. Where things get tricky in assetButton is controlling the different body parts based on what category is currently selected. So like I mentioned earlier the problems with ModelContext finally come together in other components. The problem is needing a different setter function for each different category, and properly updating that category. So instead of having a large if else tree, I created a Record in typescript which properly aligns the category type with the proper setter function from the model context. I feel this might need future fixing (as an improper value passed in the record will produce undefined)

## faceMods and assetCarousel
faceMods handles all the fetching from the db and we prop handle all the asset information through assetCarousel and eventually assetButton. So we are simply passing down the list of assets for currently selected category to assetCarousel. faceMods will handle the spacing and style of all the different components. assetCarousel simply maps the list of assets to an assetButton.

## assetButton bug
I'm currently running into a bug where my 

# 9/12/25

# 9/15/25:
## Why I haven't devlogged in a bit.
Wow it's actually been like 4 days since I've made an entry. I think I stopped writing entries was because I was very focused on wanting to get the project done. I think I have a bad habit of wholey locking in and losing sight of everything else. Since my last update, I've actually completed most of the skeleton of my project all the functionality. Where I think this hurt me, is that I could've devoted more time to my web portfolio instead of spending hours trying to properly display my Model. Furthermore, I think when I stopped devlogging, I stopped producing my best work. When I got very locked in on getting the project done, I stopped giving myself a chance to think about the whole project from a designer and developer perspective, and only focused on getting the functionality done. This attenion is definitely beneficial at times, but I feel I lost my organization and started just creating for the sake of getting closer to being finished. I will try my best to recall the problems that I encountered, my approach, and how I solved them.

## _9/12/25_
This Friday I worked on my categoryButton, assetButton, and starting to get my page organized into components. I ended up creating a categoryContext so that I can hold what my current category across components. For now I also designed the category button to be the same size as the asset button, with just it's name showing what category it toggles. Later in the night, even though I didn't commit my code, I also worked on controlling positioning of the facial textures like eyes, mouth, and nose. This file feels a bit held together with sticks and, since I think the method I got it to work is a bit finnicky and it's a bit disorganized. Because I wanted the button to work for all the facial features, I had to design functions for each and again use a record. I think this could be cleaned up with using different props and orienting my function differently. Lastly, I worked on my colorButton and colorContext. This button set the current color in the context where our characterModel would read the state and update the colors correctly. 

## _9/13/25_
This Saturday I completed the functionality of my project. I finished the currAsset, currCategory, and currColor highlighter for my buttons, finished my colorSelector component to house the colorButtons, and I also cleaned up my hair meshes because some were messed up. This day was mostly filled with finishing up my final functionality (not cleaning up as I've said they're still messy). I started with the currAsset highlighter, where I store the current a separate state called 'currAssets' full of strings of the displayName. I think maybe this should be improved because I store the model states as either the nodeName or the offset of the eye, while I'm storing the current assets all as strings (but that's what I did for now). I'm thinking in the future it might be better to use the documentID for the assets rather than the string itself. currCategory was a little easier, because when I had been working on categoryButton I just stored the category as a string. So I reused that same category context for the currCategory highlighting. Lastly, currColor, I reused the same color type stored in my context (that I had previously used for the characterModel) that I'm now using for checks in the colorButton. I also designed a colorSelector component to manage the different colorButtons. 

### Organization
I cleaned up my project a bit this day, as I finally decided to tackle the layout of my app. This led me to a few issues with prop handling as I had moved around components (colorList in colorButton was originally a prop stored in the faceMods). My colorList was originally passed down and fetched from faceMods, but now that I wanted the color selector to be positioned on the left hand side, I had to create a new container called modelContainer, that now handled displaying my model and holding my colorSelector component. This meant that I still fetched the data in faceMods, but now stored it in a context called colorList.

### Cleanup
By the end of this day, I had a fully functioning skeleton even if parts were held up by sticks. I think because I wanted to get closer to finishing here, I neglected the cleanup that was sorely needed in my project and just had fun trying to make it look aesthetic and displaying the models that I saved. This last portion, in my opinion, was a waste in time that I should've spent cleaning up my codebase and working on my submit button.

## _9/14/25_
This day I didn't do much work beyond finishing my submit button. This should've been quick, but I ended up spending a while trying to figure out how to save my models. Still not certain if it's best to save my models as a GLB in firebase storage or if I should just save all the attributes that I have saved and reconstruct the models later. For my submit button, I took all the html from a generated code from chatGPT since I felt I couldn't probably design a better one. Maybe it would've best to continue working on my CSS skills, but at this point I was kind of drained from pulling late nights on the last couple days.

## Back to today
I kind of realized this morning that the time spent cleaning my code up today is necessary and important. Instead of my head forward approach that I had these last couple days, I'll instead stick my head down and do the dirty work of clean up. I had strayed a bit towards making disorganized and ugly code these last couple days, and I want to work on fixing that up and get my code in a polished state before I start improving the aesthetics of my app. So that's what I'll be doing today.

## Cleaning up controlButton
Today I just spent time cleaning up the controlButton code and making it cleaner. This ended up taking longer than I wanted because I also had to update all my firebase assetNames.

# 9/16/25:
Today, I'll continue cleaning up my codebase as well as the database and improving flow between components.

## cleaning up CustomizationColors
Right now, I'm currently storing each of the colors individaully attached to the group like I did with the assets. Instead of storing them separately and iterating through the list, I will store the list of colors for each group as a string of arrays (color Names). I had to fix the different type declaration in weeMaker and also the way we indexed through our list from firebase. Further, I also removed the currColor state from our color Context and now just track it through our color State.

## Fixing how our assets and category are referenced
Throughout the process so far, I've been using the string to reference the current category and assets. This is a bit finnicky since if I make a change to my database, it may not be the proper type and can't be read. So instead of using the displayName string, I will instead be using the documentID.

# 9/17/25:
I wanted today to start with fixing how I'll be using my 3D models, but working with the skinnedMeshes and not having a lot of experience is making this process go slow. I've decided to instead finally work on the visuals of the frontend and make everything look nice!

## Design
Using my design notes from the start, I want to go with an mii make aesthetic (2000s vibes with a gradient background). I also want this app to feel like it's from the 2000s, so I'd like to implement sound effects and music that is reminiscent of that period.

### Must Implement:
* Fixing button design and making it dynamic
* Improving color selector and control designs
* Using icons for category picker
* Adding images to all my assets

### Cool Ideas I could implement:
* Mii font Nintendo has used in their games
* A mouse that looks like the wii curosr
* A Mii channel room where the saved models talk to each other

# 9/18/25:
What's left on the chopping block? Well I have to set breakpoints for the mobile, and tablet view. I have to update the assets, categories, colors, and controls with an image that can be used to display their icon/style. And the big one is properly displaying the model and all the user created models on the page. 

## Model Stuff
So I've been stuck for a couple days on how to properly display the model. My current method right now is to export all the heads, hair, and stuff as separate skinnedMeshes, and load them individually. This first ignores facial textures and how that would properly follow the model (idk if that comes if I just export the model as .glb)

I've also heard that I could instead export the model as a JSON and store that in Firestore Database.

Or lastly, I could store the whole .glb file using the exporter into Firestore storage and fetch.

The main issues that I have to tackle with each of these is:

* Loading and displaying the models later (multiple user created models in a scene)
* Properly displaying the textures and facial features if the models move around
* Fixing the model normals and having the user still be able to change the model.

# 9/19/25:
Found out someone is doing the exact thing and his shit looks so polished ;-;

# 9/20/25:
Man these models are fucking killing me. Idk what I want to do with it and it's slowing me down so much (f*** blender). Can I make my page feel more like a nintendo wii product too? I also don't know what I'm going to do with displaying the models. Maybe I should just take a snapshot from the front and save that as a list of all the people who've visited. That would be easier!!!

Fuck it, I'm gonna work on improving the design and my shitty code rn. I'll fix models later (i need to feel like I'm doing something). Maybe add eyebrows later. Fuck!

# 9/22/25:
Mostly took a break this weekend and did some reading that I've been enjoying. Yukio Mishima is a very interesting guy.

## I'm gonna make my app look like the mii with the cursor and shit
It mostly says it in the title but yeah.

# 9/23/25:
I spent most of the morning cleaning up the models and the armature. Now all the heads, hair, and nose are properly aligned. The only problem left is that the body normals seem to have flipped on my female and male bodies. Will Fix later. Another problem is that the body materials and surface texture cause it to be very dark when it should be bright. I was able to implement color swapping for all the current head models but I'll need to add all the head and hair models to my code once I've finalized the models.

In the process of currently trying to have the assets change like they used to.

# 9/26/25:
I think I have the updated model in a spot where it looks ok, but I don't think it look as nice as the original. Although this will overall make it easier to make the 'created miis' page, it currently doesn't look satisfying. 

# 9/27/25:
What if I used the Asset and Avatar method when I'm loading all the created models for a wii Plaza type. I wouldn't have to run into the issue where it loads individual files since they'll all have to be loaded in before displaying anyways (a little less interactive). I still wanna make it look as close as possible to the mii maker portion, but some minor differences would be ok.