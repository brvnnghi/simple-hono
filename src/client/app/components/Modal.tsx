interface ModalProps {
  open: boolean
  onClose: () => void
  children: any
}

const Modal = (props: ModalProps) => {

  // if the modal is not open, return null to render nothing
  if (!props.open) {
    return null
  }

  // else, render the modal with an overlay and a dialog box
  return (
    // overlay with onClose handler
    // that checks if the click is on the overlay itself (not the dialog)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(event) => {
        if (event.currentTarget === event.target) {
          props.onClose()
        }
      }}
    >
      {/* modal dialog */}
      <div role="dialog" aria-modal="true" className="w-full max-w-lg rounded-2xl border-2 border-black bg-white p-5 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
        <div className="mb-4 flex items-center justify-between gap-3">
          {/* modal title */}
          <h2 className="text-xl font-bold">New Post</h2>
          {/* close button with onClose handler */}
          <button type="button"
            className="rounded-full border-2 border-black px-3 py-1 text-sm font-semibold hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            onClick={props.onClose}
          >
            Close
          </button>
        </div>
        {/* render the children passed to the modal */}
        {props.children}
      </div>
    </div>
  )
}

export default Modal
