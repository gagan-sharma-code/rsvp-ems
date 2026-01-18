const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// let rsvpsList = [
//   {name: 'bakugo', email: 'bakugo@gmail.com'},
//   {name: 'izuku', email: 'izuku@gmail.com'},
//   {name: 'todoroki', email: 'todoroki@gmail.com'},
//   {name: 'iida', email: 'iida@gmail.com'}
// ];


let rsvpsList = [
  {name: 'bakugo', email: 'bakugo@gmail.com'},
  {name: 'izuku', email: 'izuku@gmail.com'},
  {name: 'ochaco', email: 'ochaco@gmail.com'},
  {name: 'todoroki', email: 'todoroki@gmail.com'},
  {name: 'iida', email: 'iida@gmail.com'},
  {name: 'tsuyu', email: 'tsuyu@gmail.com'},
  {name: 'kirishima', email: 'kirishima@gmail.com'},
  {name: 'mina', email: 'mina@gmail.com'},
  {name: 'kaminari', email: 'kaminari@gmail.com'},
  {name: 'jirou', email: 'jirou@gmail.com'},
  {name: 'momo', email: 'momo@gmail.com'},
  {name: 'tokoyami', email: 'tokoyami@gmail.com'},
  {name: 'aoyama', email: 'aoyama@gmail.com'},
  {name: 'ojiro', email: 'ojiro@gmail.com'},
  {name: 'sato', email: 'sato@gmail.com'},
  {name: 'sero', email: 'sero@gmail.com'},
  {name: 'shoji', email: 'shoji@gmail.com'},
  {name: 'hagakure', email: 'hagakure@gmail.com'},
  {name: 'mineta', email: 'mineta@gmail.com'},
  {name: 'eri', email: 'eri@gmail.com'},
  {name: 'endeavor', email: 'endeavor@gmail.com'},
  {name: 'allmight', email: 'allmight@gmail.com'},
  {name: 'aizawa', email: 'aizawa@gmail.com'},
  {name: 'presentmic', email: 'presentmic@gmail.com'},
  {name: 'midnight', email: 'midnight@gmail.com'},
  {name: 'mirio', email: 'mirio@gmail.com'},
  {name: 'tamaki', email: 'tamaki@gmail.com'},
  {name: 'nejire', email: 'nejire@gmail.com'},
  {name: 'hawks', email: 'hawks@gmail.com'},
  {name: 'dabi', email: 'dabi@gmail.com'},
  {name: 'toga', email: 'toga@gmail.com'},
  {name: 'shigaraki', email: 'shigaraki@gmail.com'},
  {name: 'twice', email: 'twice@gmail.com'},
  {name: 'stain', email: 'stain@gmail.com'},
  {name: 'overhaul', email: 'overhaul@gmail.com'}
];

let idCounter = 1;

export async function mockFetchRsvps({eventId, page, pageSize}){

    await delay(300);
    const start = page*pageSize;
    const end = start + pageSize;
    
    return {
        count: rsvpsList.length,
        attendees: rsvpsList.slice(start, end).map(r => ({name: r.name, email: r.email}))
    }
}


export async function mockCreateRsvp(eventId, payload){

    await delay(300);
    const isDuplicate = rsvpsList.some(
        r => r.email === payload.email && r.eventId === eventId
    )
    if(isDuplicate){
        throw new Error("RSVP already exists for this email");
    }
    const rsvp = {
        id: String(idCounter++),
        eventId,
        name: payload.name,
        email: payload.email
    }
    rsvpsList.unshift(rsvp);

    return {
        rsvpId: rsvp.id,
        token: crypto.randomUUID()
    }
}

export async function mockCancelRsvp(rsvpId, token){
    await delay(300);
    //no token validation in mock api
    const rsvp = rsvpsList.find(r => r.id === rsvpId);
    if(!rsvp){
        return {status: 'cancelled'} //already cancelled
    }
    rsvpsList = rsvpsList.filter(r => r.id !== rsvpId);
    return {status: 'cancelled'}
}