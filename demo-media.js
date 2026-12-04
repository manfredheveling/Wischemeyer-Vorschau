// Fictional demo media only. IndexedDB is not a secure online archive.
function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('wischemeyer-demo-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('media',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function run(mode,action){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction('media',mode);const r=action(t.objectStore('media'));t.oncomplete=()=>resolve(r.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}finally{d.close()}}
export const saveMedia=item=>run('readwrite',s=>s.put(item));
export const listMedia=()=>run('readonly',s=>s.getAll());
export const removeMedia=id=>run('readwrite',s=>s.delete(id));
export const clearMedia=()=>run('readwrite',s=>s.clear());
