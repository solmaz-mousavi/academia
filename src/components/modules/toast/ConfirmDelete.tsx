import { toast } from "react-toastify";

export const ConfirmDelete = (onConfirm: () => void) => {
  toast(
    ({ closeToast }) => (
      <div>
        <p className="font-medium mb-3">
          Are you sure you want to delete this item?
        </p>

        <div className="flex justify-end gap-2">
          <button
            onClick={closeToast}
            className="px-3 py-1 rounded bg-gray-200"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              closeToast();
              onConfirm();
            }}
            className="px-3 py-1 rounded bg-red-500 text-white"
          >
            Delete
          </button>
        </div>
      </div>
    ),
    {
      autoClose: false,
      closeOnClick: false,
      closeButton: false,
    }
  );
};