import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelRsvp } from "../api/rsvps";

export default function useCancelRsvp(eventId, dispatch){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({rsvpId, token}) => cancelRsvp(rsvpId, token),
        onSuccess: ()=> {
            dispatch({type: 'RSVP_CANCELLED'});
            queryClient.invalidateQueries(['rsvps', eventId]);
        }
    })
}