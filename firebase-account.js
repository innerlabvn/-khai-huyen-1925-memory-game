import { firebaseConfig } from "./firebase-config.js";
import { emptyState, cleanState, cleanEvent, applyEvent } from "./progress-core.mjs";
const cdn = "https://www.gstatic.com/firebasejs/13.5.1/";
export const configured = !!(firebaseConfig?.apiKey && firebaseConfig?.projectId && firebaseConfig?.appId);
let firebase, auth, db, authApi, fs;
let initialization;
async function init(){
  if(!configured)return false;
  if(!initialization)initialization=(async()=>{
    const [app,A,F]=await Promise.all([import(cdn+"firebase-app.js"),import(cdn+"firebase-auth.js"),import(cdn+"firebase-firestore.js")]);
    firebase=app.initializeApp(firebaseConfig);authApi=A;fs=F;auth=A.getAuth(firebase);db=F.getFirestore(firebase);
    await auth.authStateReady();return true;
  })();
  return initialization;
}
const userInfo=u=>u?{id:u.uid,name:u.displayName||u.email||"Tài khoản"}:null;
const documentRef=u=>fs.doc(db,"learning_progress",u.uid);
function decode(doc){if(!doc.exists())return {state:emptyState(),ids:[]};
  let state,ids;try{state=cleanState(JSON.parse(doc.data().state));ids=JSON.parse(doc.data().recentEventIds||"[]")}catch{throw Error("Dữ liệu tài khoản không hợp lệ")}
  return {state,ids:Array.isArray(ids)?ids.filter(x=>typeof x==="string").slice(-2000):[]};
}
export async function loadAccount(){
  if(!await init()||!auth.currentUser)return {user:null};
  const u=auth.currentUser, doc=await fs.getDocFromServer(documentRef(u));return {user:userInfo(u),state:decode(doc).state};
}
export async function saveAccount(events,expectedUser){
  if(!await init()||auth.currentUser?.uid!==expectedUser)throw Error("Phiên đăng nhập đã thay đổi");
  const u=auth.currentUser,ref=documentRef(u);
  const clean=events.map(e=>cleanEvent(e));if(clean.some(e=>!e))throw Error("Hoạt động không hợp lệ");
  return fs.runTransaction(db,async tx=>{
    const doc=await tx.get(ref);let {state,ids}=decode(doc);let idSet=new Set(ids);
    for(const e of clean)if(!idSet.has(e.id)){state=applyEvent(state,e);ids.push(e.id);idSet.add(e.id)}
    tx.set(ref,{state:JSON.stringify(state),recentEventIds:JSON.stringify(ids.slice(-2000)),updatedAt:fs.serverTimestamp()});
    return {user:userInfo(u),ack:clean.map(e=>e.id),state};
  });
}
export async function login(){if(!await init())throw Error("Firebase chưa được kết nối");await authApi.signInWithPopup(auth,new authApi.GoogleAuthProvider())}
export async function logout(){if(await init())await authApi.signOut(auth)}
