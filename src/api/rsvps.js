import { mockCancelRsvp, mockCreateRsvp, mockFetchRsvps } from "./mockServer";

const USE_MOCK_API = true; // makes standalone FE APIs. No BE needed.

export async function fetchRsvps(eventId, page=0, pageSize = 10){

    if(USE_MOCK_API){
        return mockFetchRsvps({eventId, page, pageSize});
    }

    const res = await fetch(`/api/events/${eventId}/rsvps`);

    if(!res.ok){// non 200 error
        throw new Error("failed to load RSVPs"); // react query will handle this
    }

    return res.join();
}


export async function createRsvp(eventId, payload){

    if(USE_MOCK_API){
        return mockCreateRsvp(eventId, payload);
    }

    const res = await fetch(`/api/events/${eventId}/rsvp`, {
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body: JOSN.stringify(payload)
    })

    if(!res.ok){
        const error = await res.json();
        throw new Error(error.message || 'Failed to create RSVP');
    }

    return res.json();
}

export async function cancelRsvp(ravpId, token){
    
    if(USE_MOCK_API){
        return mockCancelRsvp(ravpId, token);
    }

    const res = await fetch(`/api/rsvps/${rsvpId}/cancel`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if(!res.ok){
        throw new Error("Failed to cancel RSVP");
    }

    return res.json();
}