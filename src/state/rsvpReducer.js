export const initialState = {
    form: {
        name: '',
        email: '',
        status: 'idle',
        error: null
    },
    ownership: {
        rsvpId: null,
        token: null,
        status: 'none' // none | active | cancelled
    },
    ui: {
        page: 0,
        confirmCancelOpen: false,
        toast: null
    }
}

/* //NOTE: incomplete comments
    State transition:
    FORM_SUBMIT --> user intent,
    FORM_ERROR --> submission failed,
    RSVP_CREATED --> ownership established

    Update:
    FORM_FIELD_UPDATE --> update success
*/
export function rsvpReducer(state, action){
    switch (action.type){
        case 'FORM_FIELD_UPDATE':
            return {
                ...state, 
                form: {
                    ...state.form,
                    ...action.payload
                }
            }
        case 'FORM_SUBMIT':
            return {
                ...state, 
                form: {
                    ...state.form,
                    status: 'submitting',
                    error: null
                }
            }
        case 'FORM_ERROR':
            return {
                ...state, 
                form: {
                    ...state.form,
                    status: 'error',
                    error: action.error
                }
            }
        case 'RSVP_CREATED':
            return {
                ...state, 
                form: {
                    ...state.form,
                    status: 'idle'
                },
                ownership: {
                    status: 'active',
                    rsvpId: action.payload.rsvpId,
                    token: action.payload.token,
                },
                ui:{
                    ...state.ui,
                    page: 0
                }
            }
        case 'PAGE_SET':
            return {
                ...state,
                ui: {
                    ...state.ui,
                    page: action.page
                }
            }
        
        // cancel rsvp state actions
        case 'CANCEL_OPEN':
            return {
                ...state,
                ui: {
                    ...state.ui,
                    confirmCancelOpen: true
                }
            }
        case 'CANCEL_CLOSE':
            return {
                ...state,
                ui: {
                    ...state.ui,
                    confirmCancelOpen: false
                }
            }
        case 'RSVP_CANCELLED':
            return {
                ...state,
                ownership:{
                    rsvpId: null,
                    token: null,
                    status: 'cancelled'
                },
                ui: {
                    ...state.ui,
                    confirmCancelOpen: false,
                    page: 0
                }
            }
        case 'RSVP_RESTORED':
            return {
                ...state,
                ownership: {
                    status: 'active',
                    rsvpId: action.payload.rsvpId,
                    token: action.payload.token
                }
            }
        default:
            return state;
    }
}


/*
react-query owns server data.
reducer owns UI + ownership data.

rsvp list comes from react query.
after rsvp creation --> invalidate list query.
ownership state updated locally.
*/