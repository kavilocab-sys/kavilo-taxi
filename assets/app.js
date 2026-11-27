
const $=s=>document.querySelector(s), store=(k,v)=>sessionStorage.setItem('k_'+k,v), read=k=>sessionStorage.getItem('k_'+k)||'';
function go(url){location.href=url}
async function loadRates(){return fetch('assets/rates.json').then(r=>r.json())}
async function farePreview(){
 const trip=$('#trip')?.value, area=$('#area')?.value, service=$('#service')?.value, vehicle=$('#vehicle')?.value;
 const rates=await loadRates(), found=rates.find(x=>x.area===area);
 if(!found){$('#fare').textContent='Admin fare approval required';return}
 const key=trip==='airport-city'?'airport_city':'city_airport';
 const fare=found[key][service==='shared'?'shared':vehicle];
 $('#fare').textContent='₹'+fare.toLocaleString('en-IN');
 $('#fareValue').value=fare;
}
function saveBooking(e){
 e.preventDefault();const fd=new FormData(e.target);const b=Object.fromEntries(fd.entries());
 b.id='KAV-'+Date.now().toString().slice(-8);b.createdAt=new Date().toISOString();
 const dist=Number(b.nearestDistance||0);
 b.status=(b.zoneType==='unlisted'&&dist>5)?'Pending Admin Fare Approval':'Confirmed';
 b.commission=Math.round(Number(b.fare||0)*.10);
 const list=JSON.parse(localStorage.getItem('kavilo_demo_bookings')||'[]');list.push(b);localStorage.setItem('kavilo_demo_bookings',JSON.stringify(list));
 sessionStorage.setItem('k_last_booking',JSON.stringify(b));location.href='confirmation.html';
}
function showBookings(){const list=JSON.parse(localStorage.getItem('kavilo_demo_bookings')||'[]');const el=$('#bookingList');if(!el)return;el.innerHTML=list.length?list.map(b=>`<div class="card"><b>${b.id}</b><div class="row"><span>Status</span><b>${b.status}</b></div><div class="row"><span>Fare</span><b>${b.fare?'₹'+b.fare:'Awaiting admin'}</b></div><div>${b.trip||''} · ${b.area||''} · ${b.service||''}</div></div>`).join(''):'<p>No demo bookings found.</p>'}
function showConfirmation(){let b=JSON.parse(sessionStorage.getItem('k_last_booking')||'null');if(!b)return;$('#bookingId').textContent=b.id;$('#bookingStatus').textContent=b.status;$('#bookingFare').textContent=b.fare?'₹'+b.fare:'Awaiting admin approval'}
