# C346 CA1 Study Task Manager demo script

**Aim for 9:30 to 9:45, including the screen switches.** Read the quoted paragraphs aloud. The italic text tells you what to show. The line numbers match the photo version of the six-file app. If your copy has shifted, use **Ctrl+F** in WebStorm to find the code named beside the line number.

Have the emulator on **Home** and open `App.js`, `Navigation.js`, `Data.js`, `Home.js`, `Add.js`, and `Edit.js` in WebStorm. The demo numbers below assume you start with the three sample tasks, two unfinished and one completed. If you already changed the list, read the counts and percentage your app shows.

## 0:00–0:35 · Introduce the app

*Show the emulator on Home. Show the study desk banner and the task photos, then point to Unfinished, Completed, Add Task, and Show Summary.*

> Hi, I’m Ryan. For my C346 CA1, I chose the Task List Manager option. My app is called Study Task Manager. It helps me keep track of coursework and revision. On Home, I can see what I still need to do under Unfinished and what I’ve already done under Completed. I can open any task to make changes, and the summary gives me a quick view of my progress.

## 0:35–1:30 · Add a task

*Tap Add Task. Tap the form’s Add Task button with an empty description once. Enter `Practise the CA1 demo`, leave it Unfinished, and save. Point to the new row and tap Show Summary.*

> I’ll start by adding a study task. The form asks for a description and a status. If I try to save it empty, the app asks me to enter a description. I’ll type “Practise the CA1 demo” and leave the status as Unfinished. When I save, the app goes back to Home and the new task appears under Unfinished. I’ll tap Show Summary. I now have three unfinished tasks and one completed task. That’s one completed task out of four, so the app shows twenty-five percent.

## 1:30–2:25 · Edit a task

*Go back and tap the new task. Change its description to `Practise the CA1 demo narration`. Select Completed, tap Save Changes, and open Show Summary.*

> To edit the task, I tap its row. The screen opens with the description and status already filled in. I’ll change the description to “Practise the CA1 demo narration” and select Completed in the picker. After I save, the new description appears in the Completed section. When I open the summary again, the total is still four because I edited an existing task. Now there are two unfinished tasks and two completed tasks, so the completion percentage is fifty percent.

## 2:25–3:20 · Reload and delete

*Go back to Home and reload the app. Point to the edited task under Completed. Open it, tap Delete Task, and tap Cancel once. Open the dialog again, confirm Delete, and show the summary.*

> I’ll reload the app to show that the change was saved. The updated task still appears under Completed. Now I’ll open it and tap Delete Task. The app asks me to confirm, so I can cancel if I tapped the button by accident. I’ll cancel once, then open the dialog again and confirm Delete. Home now shows the shorter list. When I tap Show Summary, I have two unfinished tasks, one completed task, and thirty-three percent completion.

## 3:20–4:15 · Screen navigation

*Open `App.js` at line **10** (`<Navigation />`). Switch to `Navigation.js` at line **85** (the four `Stack.Screen` registrations). In `Home.js`, show line **84** (open Add) and line **57** (open Edit with `taskId`). Finish at `Edit.js` line **7** (`route.params` and `find` just below it).* 

> App dot J S starts the Navigation component. In Navigation dot J S, I use React Navigation’s native stack to register Home, Add, Edit, and Summary. The Add Task button on Home opens the Add screen. When I tap an existing task, the row opens Edit and sends the task’s ID along with it. Edit reads that ID from the route parameters and uses find to get the task with the same ID. That’s how it knows which task to show in the form.

## 4:15–5:05 · Show the task list code

*Show `Data.js` line **3** (`initialTasks`). In `Home.js`, show line **30** (the two filters), line **32**, then line **98** (`SectionList`). Point to lines **102**, **103**, and **105** for the row key, row layout, and section heading.*

> The sample data shows the three values each task has. There’s an ID, a description, and a status. The ID identifies the task even if two descriptions are the same. In Home dot J S, I use filter to put each task in either the Unfinished or Completed group. I pass both groups into SectionList through the sections prop. Key extractor uses the task’s ID, render item shows the task as a tappable row, and render section header shows the group’s name and how many tasks it has.

## 5:05–5:55 · Explain Add and the form

*In `Add.js`, start at line **31** (form state), then show line **37** (`trim`, with the blank check on line **39**), line **49** (`onSave`), and line **18** (`addTask`). The TextInput starts at line **67** and the Picker at line **80**.*

> I keep the description and status in state. The text input updates the description, and the picker updates the status. Before saving, the submit function removes spaces from the start and end of the description. If it’s empty, the form shows the message we saw in the demo. If it’s valid, the form passes the description and status to the save function. In addTask, I give the task an ID one higher than the largest current ID. Then I add it to a copy of the list. After a successful save, the form goes back to Home.

## 5:55–6:50 · Explain Edit and Delete

*In `Edit.js`, show line **55** (pass the selected task to the form). Jump to line **14** (`map`), then line **62** (open the deletion dialog), line **94** (confirm Delete), and line **26** (`filter`).*

> Edit uses the same form and passes in the selected task so its values are already filled in. When I save, map goes through the list. It updates the task whose ID matches the one I opened. Home then groups the updated list again, which is why changing the status moves the task to the other section. For Delete, the first tap opens a confirmation dialog. The Delete button in the dialog calls deleteTask. That function uses filter to keep every task with a different ID, then saves the shorter list.

## 6:50–7:40 · Explain Show Summary

*In `Home.js`, show line **37** (`showSummary`). Point to line **41** for the formula and line **43** for passing the results. Jump to line **119** (`Summary`) to show how the values go on screen.*

> Show Summary calls this function on Home. I use the length of each group to get the unfinished and completed counts, then add them for the total. To get the percentage, I divide completed tasks by the total, multiply by one hundred, and round to a whole number. For example, two completed tasks out of four gives fifty percent. When there are zero tasks, I use zero percent to avoid dividing by zero. I pass the four values to the Summary screen, which displays the percentage, the total, and the two counts.

## 7:40–8:35 · Explain local saving

*In `Navigation.js`, show line **47** (`AsyncStorage.setItem`), then line **22** (`getItem`) and line **35** (`useEffect`). Line **23** shows the sample-task fallback and `JSON.parse`.*

> Local saving is an extra feature I used to keep changes after reloading. Add, Edit, and Delete call saveTasks with the updated list. Inside saveTasks, JSON stringify turns the list into text, and AsyncStorage saves that text under a key for the app. After the write finishes, I update the task list on screen. When the app starts, useEffect calls loadTasks. GetItem reads the saved text, and JSON parse turns it back into a list. If there’s no saved list yet, the app starts with the three sample tasks.

## 8:35–9:40 · Explain the photos and styling

*In `Home.js`, show line **6** (photos bundled in `images/`), line **13** (pick a photo from the description), line **60** (show the row photo), and line **74** (desk banner). Jump to line **268** for the Flexbox row and line **287** for `flex: 1`. Return to Home to close.*

> For the visuals, I load the study photos from the app’s images folder. ImageBackground places the desk photo behind the title. For each row, getTaskPhoto checks the task description and chooses a coding, worksheet, or notes photo. If the description doesn't match, I use the desk photo. I use StyleSheet and a Flexbox row to place the photo, description, and arrow side by side. The description takes up the remaining space, so longer names can wrap. The blue and green headers mark the two task groups. That’s my Study Task Manager. Thanks for watching.
