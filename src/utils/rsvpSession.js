export function saveRsvpSession(data){
    sessionStorage.setItem('rsvpAuth', JSON.stringify(data));
}

export function loadRsvpSession(){
    const rsvpAuth = sessionStorage.getItem('rsvpAuth');
    return rsvpAuth? JSON.parse(rsvpAuth): null;
}

export function clearRsvpSession(){
    sessionStorage.removeItem('rsvpAuth');
}