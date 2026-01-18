import { useState } from "react";
import ConfirmCancelModal from "./ConfirmCancelModal";

function MyRsvpActions({hasActiveRsvp, onCancel, isCancelling}) {
  const [isModalOpen, setModalOpen] = useState(false);

  if(!hasActiveRsvp) return null;

  function handleClickCancel(){
    setModalOpen(true);
  }
  function handleConfirm(){
    setModalOpen(false);
    onCancel();
  }
  return (
    <div>
        <button 
          onClick={handleClickCancel}
          disabled={isCancelling}
        >
          {'Cancel My RSVP'}
        </button>
        <ConfirmCancelModal 
          open={isModalOpen}
          onConfirm={handleConfirm}
          onClose={()=> setModalOpen(false)}
          isLoading={isCancelling}
        />
    </div>
  )
}

export default MyRsvpActions;