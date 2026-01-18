import { useQuery } from "@tanstack/react-query";
import { fetchRsvps } from "../api/rsvps";

// why custom hooks: using  custom hooks to keep page component clean,
// easy to test, and abstraction(ie hide query details);
export function useRsvpList(eventId, page){
    return useQuery({
        queryKey: ['rsvps', eventId, page],
        queryFn: ()=>fetchRsvps(eventId, page, 10),
        keepPreviousData: true
    })
}


//query is to read.
// mutation is to change server state(POST/DELETE)
// mutation idempotency: an event once === an event multiple times.
// eg: disable the button on submit RSVP.