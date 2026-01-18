import { useEffect, useReducer } from "react"
import { rsvpReducer, initialState } from "../state/rsvpReducer"
import { useRsvpList } from "../hooks/useRsvpList";
import RsvpList from "../components/RsvpList";
import { useCreateRsvp } from "../hooks/useCreateRsvp";
import RsvpForm from "../components/RsvpForm";
import { sanitizeEmail, sanitizeName } from "../utils/sanitize";
import PaginationControls from "../components/PaginationControls";
import useCancelRsvp from "../hooks/useCancelRsvp";
import MyRsvpActions from "../components/MyRsvpActions";
import { clearRsvpSession, loadRsvpSession, saveRsvpSession } from "../utils/rsvpSession";

/*
this component:
    1. owns useReducer
    2. owns eventId
    3. wires react query hooks
    4. coordinates child components
*/

const EVENT_ID = 'event-id-asdf';
const PAGE_SIZE = 10;

function EventRsvpPage() {

    const [state, dispatch] = useReducer(rsvpReducer, initialState);
    const {status, error} = state.form;
    const {rsvpId, token} = state.ownership;
    const {page} = state.ui;

    const {data, isLoading, isError} = useRsvpList(EVENT_ID, page);
    const createRsvpMutation = useCreateRsvp(EVENT_ID, dispatch); 
    const cancelRsvpMutation = useCancelRsvp(EVENT_ID, dispatch);

    const hasActiveRsvp = state.ownership.status === 'active';

    useEffect(()=>{
        const session = loadRsvpSession();
        if(session){
            dispatch({
                type: 'RSVP_RESTORED',
                payload: session
            })
        }
    }, []);

    function handleSubmit({name, email}){
        createRsvpMutation.mutate({
                name: name,
                email: email
            },
            {
                onSuccess: (d)=>{
                    saveRsvpSession({
                        rsvpId: d.rsvpId,
                        token: d.token
                    });
                    dispatch({
                        type: 'RSVP_CREATED',
                        payload: d
                    })
                }
            }
        )
    }

    function handleCancel(){        
        // if(!state.ownership.rsvpId) return;
        cancelRsvpMutation.mutate({
                rsvpId: rsvpId,
                token: token
            },
            {
                onSuccess: ()=>{
                    clearRsvpSession();
                    dispatch({
                        type: 'RSVP_CANCELLED'
                    })
                }
            }
        )
    }

    return (
        <div style={{padding: 24}}>
            <h1>Event : Basketball Finals</h1>
            {!hasActiveRsvp && <RsvpForm 
                dispatch={dispatch}
                status={status}
                error={error}
                onSubmit={handleSubmit}
            />}
            {hasActiveRsvp && (<p>🙂 You already RSVPed</p>)}
            {hasActiveRsvp && (
                <MyRsvpActions
                    hasActiveRsvp={hasActiveRsvp}
                    onCancel={handleCancel}
                    isCancelling={cancelRsvpMutation.isLoading}
                />)}
            <RsvpList 
                data={data}
                isLoading={isLoading}
                isError={isError}
            />
            {
                data &&
                <PaginationControls 
                    page={page}
                    pageSize={PAGE_SIZE}
                    totalCount={data.count}
                    isLoading={isLoading}
                    onPageChange={(k) => dispatch({type: 'PAGE_SET', page: k})}
                />
            }
            {/* for testing reducer state */}
            {/* <pre>{JSON.stringify(state, null, 2)}</pre>  */}
        </div>
    )
}

export default EventRsvpPage