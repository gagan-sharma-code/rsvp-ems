import { useState } from "react";
import { useDebouncedEffect } from "../hooks/useDebouncedEffect"

function RsvpForm({
    status,
    error,
    onSubmit,
    dispatch
}) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    useDebouncedEffect(
        ()=>{ dispatch({
            type: 'FORM_FIELD_UPDATE',
            payload: {name, email}
        })},
        [name, email], 
        500
    );

    return (
        <form 
            style={{borderTop: '1px solid black', padding: '16px'}} 
            onSubmit={(e)=>{
                    e.preventDefault();
                    onSubmit({name, email});
                }
            }
        >
            <h2>RSVP </h2>
            <input 
                placeholder='name'
                value={name}
                onChange={e => setName(e.target.value)}
                required
                style={{margin: '10px'}}
            />

            <input 
                placeholder='email'
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={{margin: '10px'}}
            />
            
            <button type='submit' disabled={status === 'submitting'}>
                { status === 'submitting' ? 'Submitting...': 'Submit'}
            </button>

            {error && <div style={{color: red}}>{error}</div>}
        </form>
    )
}

export default RsvpForm