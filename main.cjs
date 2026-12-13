const {app,BrowserWindow,globalShortcut}=require("electron");
const path=require("node:path");
let win;
function createWindow(){
  win=new BrowserWindow({width:430,height:620,minWidth:360,minHeight:420,
    title:"CareerPilot Companion",alwaysOnTop:true,frame:true,autoHideMenuBar:true,
    webPreferences:{contextIsolation:true,nodeIntegration:false}});
  win.loadFile(path.join(__dirname,"companion.html"));
  win.on("closed",()=>win=null);
}
app.whenReady().then(()=>{createWindow();globalShortcut.register("CommandOrControl+Shift+Space",()=>{if(!win)createWindow();else win.isVisible()?win.hide():win.show()})});
app.on("window-all-closed",()=>{globalShortcut.unregisterAll();if(process.platform!=="darwin")app.quit()});
