import { toast } from "react-toastify";

/* ✅ Toast succès */
export const notifySuccess = (message) => {
  toast.success(message, {
    position: "top-right",
    autoClose: 3000,
    pauseOnHover: true,
    closeOnClick: true,
  });
};

/* ❌ Toast erreur */
export const notifyError = (message) => {
  toast.error(message, {
    position: "top-right",
    autoClose: 4000,
    pauseOnHover: true,
    closeOnClick: true,
  });
};

/* ⚠️ Toast warning */
export const notifyWarning = (message) => {
  toast.warning(message, {
    position: "top-right",
    autoClose: 3500,
    pauseOnHover: true,
    closeOnClick: true,
  });
};
