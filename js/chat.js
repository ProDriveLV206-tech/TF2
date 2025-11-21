
const db = firebase.database();
const auth = firebase.auth();

function createRoom(roomName){
  if(!roomName){ alert("Enter room name"); return; }
  const key = roomName.replace(/\./g,'_');
  db.ref('rooms/'+key).set({
    name: roomName,
    createdBy: auth.currentUser ? auth.currentUser.uid : "unknown",
    ts: Date.now(),
    locked: false,
    slowmode: 0
  }).then(()=>{
    db.ref('messages/'+key).set(null);
    window.location = 'chat.html?room=' + encodeURIComponent(key);
  });
}

function loadRooms(id){
  const box = document.getElementById(id);
  if(!box) return;
  db.ref('rooms').on('value', snap=>{
    box.innerHTML = "";
    const rooms = snap.val() || {};
    Object.keys(rooms).forEach(r=>{
      const btn = document.createElement('button');
      btn.textContent = rooms[r].name;
      btn.onclick = ()=> window.location = 'chat.html?room='+encodeURIComponent(r);
      box.appendChild(btn);
    });
  });
}
