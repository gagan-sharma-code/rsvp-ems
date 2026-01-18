export default function ConfirmCancelModal({
    open, 
    onConfirm,
    onClose, 
    isLoading
}){

    if(!open) return null;

    return (
        <div style={{border: '1px solid #ccc', padding: 16}}>
            <p>Are you sure you want to cancel your RSVP</p>

            <button
                onClick={onConfirm}
                disabled={isLoading}
            >
                Yes, cancel.
            </button>

            <button
                onClick={onClose}
                disabled={isLoading}
            >
                No
            </button>
        </div>
    )
}