import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRsvp } from "../api/rsvps";


export function useCreateRsvp(eventId, dispatch){
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: (payload)=> createRsvp(eventId, payload),
        onMutate: ()=>{
            dispatch({type: 'FORM_SUBMIT'})
        },
        onSuccess: (data)=>{
            dispatch({
                type: 'RSVP_CREATED',
                payload: {
                    rsvpId: data.rsvpId,
                    token: data.token
                }
            });
            // invalidate query and fetch data again as new data is inserted
            queryClient.invalidateQueries(['rsvps', eventId]);
        },
        onError: (err)=>{
            dispatch({
                type: 'FORM_ERROR',
                error: err.message
            })
        }
    })
}